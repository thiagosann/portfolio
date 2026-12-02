// Sala de máquinas: um mini-sistema de Pix rodando no navegador.
// - Banco relacional: SQLite real (sql.js / WebAssembly)
// - Banco de documentos: consultas na linguagem do MongoDB (mingo)
// - Broker: simulação fiel ao modelo do RabbitMQ (exchange topic, bindings, prefetch, ack/nack, retry, DLQ)
// - Cache-aside com TTL e invalidação por evento
// - Segurança: idempotência, HMAC-SHA256 (WebCrypto), rate limit (token bucket), SQL injection vs. query parametrizada
import './engine.css';
import initSqlJs, { type Database, type SqlValue } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { find, aggregate } from 'mingo';
import 'mingo/init/system';
import gsap from 'gsap';
import type { Lang } from './content';

type L = { pt: string; en: string };
const tx = {
  from: { pt: 'De', en: 'From' }, to: { pt: 'Para', en: 'To' }, amount: { pt: 'Valor (R$)', en: 'Amount (R$)' },
  send: { pt: 'Enviar Pix', en: 'Send Pix' }, dup: { pt: 'Reenviar (mesma chave)', en: 'Resend (same key)' },
  burst: { pt: 'Rajada ×40', en: 'Burst ×40' }, tamper: { pt: 'Adulterar em trânsito', en: 'Tamper in transit' },
  consumerOn: { pt: 'Consumidor ligado', en: 'Consumer on' }, flaky: { pt: 'Instabilidade no SPI (60% de falha)', en: 'SPI instability (60% failure)' },
  reprocess: { pt: 'Reprocessar DLQ', en: 'Replay DLQ' }, consumers: { pt: 'consumidores', en: 'consumers' },
  ready: { pt: 'prontas', en: 'ready' }, unacked: { pt: 'em processo', en: 'unacked' }, acked: { pt: 'ack', en: 'acked' },
  sent: { pt: 'Pix enviados', en: 'Pix sent' }, settled: { pt: 'liquidados', en: 'settled' }, rejected: { pt: 'rejeitados', en: 'rejected' },
  dupBlocked: { pt: 'duplicados barrados', en: 'duplicates blocked' }, limited: { pt: 'barrados (429)', en: 'throttled (429)' }, dlq: { pt: 'na DLQ', en: 'in DLQ' },
  run: { pt: 'Executar', en: 'Run' }, rows: { pt: 'linhas', en: 'rows' }, docs: { pt: 'documentos', en: 'documents' },
  sqlTab: { pt: 'SQL · relacional', en: 'SQL · relational' }, nosqlTab: { pt: 'NoSQL · documentos', en: 'NoSQL · documents' },
  cacheTab: { pt: 'Cache', en: 'Cache' }, secTab: { pt: 'Segurança', en: 'Security' },
  sqlHint: { pt: 'SQLite de verdade, compilado para WebAssembly. Escreva qualquer SQL: o banco é seu, nesta aba.', en: 'Real SQLite compiled to WebAssembly. Write any SQL: the database is yours, in this tab.' },
  nosqlHint: { pt: 'Coleção de eventos com a linguagem de consulta do MongoDB. Um objeto é um find(); um array é um aggregate().', en: 'An event collection queried with MongoDB’s query language. An object runs find(); an array runs aggregate().' },
  cacheHint: { pt: 'Cache-aside com TTL de 15 s. Erro de cache vai ao banco (latência de rede simulada de 30–60 ms); um Pix liquidado invalida o saldo das duas contas.', en: 'Cache-aside with a 15 s TTL. A miss goes to the database (simulated 30–60 ms network latency); a settled Pix invalidates both balances.' },
  checkBalance: { pt: 'Consultar saldo', en: 'Check balance' }, hits: { pt: 'acertos', en: 'hits' }, misses: { pt: 'erros', en: 'misses' }, hitRate: { pt: 'taxa de acerto', en: 'hit rate' },
  emptyCache: { pt: 'Cache vazio. Consulte um saldo.', en: 'Cache is empty. Check a balance.' },
  injTitle: { pt: 'SQL injection', en: 'SQL injection' },
  injText: { pt: 'Login contra a tabela usuarios. O mesmo input, duas formas de montar a query.', en: 'A login against the usuarios table. Same input, two ways to build the query.' },
  user: { pt: 'Usuário', en: 'Username' }, pass: { pt: 'Senha', en: 'Password' },
  vuln: { pt: 'Concatenada (vulnerável)', en: 'Concatenated (vulnerable)' }, safe: { pt: 'Parametrizada', en: 'Parameterized' },
  granted: { pt: 'ACESSO CONCEDIDO', en: 'ACCESS GRANTED' }, denied: { pt: 'ACESSO NEGADO', en: 'ACCESS DENIED' },
  layers: { pt: 'Outras camadas que você pode disparar lá em cima', en: 'Other layers you can trigger above' },
  layerIdem: { pt: 'Idempotência: “Reenviar (mesma chave)” bate na UNIQUE da idempotency_key e volta 409. Do lado do consumidor, mensagem reentregue de Pix já liquidado recebe ack sem reprocessar.', en: 'Idempotency: “Resend (same key)” hits the UNIQUE idempotency_key and returns 409. On the consumer side, a redelivered message for an already settled Pix is acked without reprocessing.' },
  layerHmac: { pt: 'Integridade: cada mensagem é assinada com HMAC-SHA256. “Adulterar em trânsito” muda o valor sem refazer a assinatura; o consumidor rejeita e manda para a DLQ.', en: 'Integrity: every message is signed with HMAC-SHA256. “Tamper in transit” changes the amount without re-signing; the consumer rejects it to the DLQ.' },
  layerRate: { pt: 'Rate limit: token bucket de 20 requisições, recarga de 4/s. A rajada de 40 estoura o limite e parte volta 429.', en: 'Rate limit: a 20-request token bucket refilling at 4/s. The ×40 burst exceeds it and part of it gets 429.' },
  layerCheck: { pt: 'Integridade no banco: CHECK impede saldo negativo e valor zero, FOREIGN KEY impede conta inexistente, e a liquidação roda numa transação (BEGIN/COMMIT/ROLLBACK).', en: 'Database integrity: CHECK constraints block negative balances and zero amounts, FOREIGN KEYs block unknown accounts, and settlement runs in a transaction (BEGIN/COMMIT/ROLLBACK).' },
  loading: { pt: 'Ligando o banco de dados…', en: 'Booting the database…' },
  log: { pt: 'log', en: 'log' },
};

// ---------- utilidades
const brl = (c: number) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const uid = () => crypto.randomUUID();
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const now = () => new Date().toISOString().slice(11, 23);
const oid = () => hex(crypto.getRandomValues(new Uint8Array(12)).buffer);

type Msg = { id: number; routingKey: string; body: { txId: number; key: string; origem: number; destino: number; valor: number }; sig: string; attempts: number; tampered?: boolean };
type Queue = { name: string; binding: string; ready: Msg[]; unacked: Msg[]; acked: number; consumers: number; color: string };

// ---------- estado (vive enquanto a página estiver aberta)
let db: Database;
let hmacKey: CryptoKey;
const events: Record<string, unknown>[] = [];
const cache = new Map<string, { v: number; exp: number }>();
const stats = { sent: 0, settled: 0, rejected: 0, dup: 0, limited: 0, hits: 0, misses: 0 };
const queues: Queue[] = [
  { name: 'pix.liquidacao', binding: 'pix.criado', ready: [], unacked: [], acked: 0, consumers: 1, color: '#3ee6c4' },
  { name: 'pix.notificacao', binding: 'pix.#', ready: [], unacked: [], acked: 0, consumers: 1, color: '#7aa2ff' },
  { name: 'pix.dlq', binding: '—', ready: [], unacked: [], acked: 0, consumers: 0, color: '#ff5c8a' },
];
let consumerOn = true;
let flaky = false;
let msgSeq = 0;
let lastKey: { key: string; origem: number; destino: number; valor: number } | null = null;
const getLastKey = () => lastKey;
const bucket = { tokens: 20, cap: 20, rate: 4, t: performance.now() };
let ready: Promise<void> | null = null;

let root: HTMLElement | null = null;
let lang: Lang = 'pt';
const t = (x: L) => x[lang];

const SCHEMA = `
PRAGMA foreign_keys = ON;
CREATE TABLE contas (
  id             INTEGER PRIMARY KEY,
  titular        TEXT    NOT NULL,
  chave_pix      TEXT    NOT NULL UNIQUE,
  saldo_centavos INTEGER NOT NULL CHECK (saldo_centavos >= 0)
);
CREATE TABLE transacoes (
  id              INTEGER PRIMARY KEY,
  idempotency_key TEXT    NOT NULL UNIQUE,
  origem          INTEGER NOT NULL REFERENCES contas(id),
  destino         INTEGER NOT NULL REFERENCES contas(id),
  valor_centavos  INTEGER NOT NULL CHECK (valor_centavos > 0),
  status          TEXT    NOT NULL CHECK (status IN ('CRIADA','LIQUIDADA','REJEITADA')),
  motivo          TEXT,
  criada_em       TEXT    NOT NULL,
  liquidada_em    TEXT,
  CHECK (origem <> destino)
);
CREATE INDEX ix_transacoes_status ON transacoes(status);
CREATE TABLE usuarios (
  id         INTEGER PRIMARY KEY,
  login      TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  perfil     TEXT NOT NULL
);
INSERT INTO contas (id, titular, chave_pix, saldo_centavos) VALUES
  (1, 'Ana Souza',        'ana@exemplo.dev',     500000),
  (2, 'Bruno Lima',       '+55 88 90000-0001',   120000),
  (3, 'Carla Dias',       '000.000.000-01',       80000),
  (4, 'Diego Rocha',      '7f3c-aleatoria-91be',   2500),
  (5, 'Padaria do Sertão','00.000.000/0001-00', 1500000);
`;

const SQL_PRESETS: { label: L; sql: string }[] = [
  { label: { pt: 'Saldos', en: 'Balances' }, sql: "SELECT id, titular, printf('R$ %.2f', saldo_centavos / 100.0) AS saldo\nFROM contas\nORDER BY saldo_centavos DESC;" },
  { label: { pt: 'Extrato (JOIN)', en: 'Statement (JOIN)' }, sql: "SELECT t.id, o.titular AS de, d.titular AS para,\n       printf('R$ %.2f', t.valor_centavos / 100.0) AS valor,\n       t.status, t.motivo, t.criada_em\nFROM transacoes t\nJOIN contas o ON o.id = t.origem\nJOIN contas d ON d.id = t.destino\nORDER BY t.id DESC\nLIMIT 20;" },
  { label: { pt: 'Por status (GROUP BY)', en: 'By status (GROUP BY)' }, sql: "SELECT status, COUNT(*) AS qtd,\n       printf('R$ %.2f', SUM(valor_centavos) / 100.0) AS total\nFROM transacoes\nGROUP BY status;" },
  { label: { pt: 'Tentar saldo negativo', en: 'Try a negative balance' }, sql: "-- A constraint CHECK barra isso no próprio banco\nUPDATE contas SET saldo_centavos = -100 WHERE id = 4;" },
  { label: { pt: 'Plano de execução', en: 'Query plan' }, sql: "EXPLAIN QUERY PLAN\nSELECT * FROM transacoes WHERE status = 'CRIADA';" },
  { label: { pt: 'Schema', en: 'Schema' }, sql: "SELECT name, sql FROM sqlite_master WHERE type IN ('table','index');" },
];

const NOSQL_PRESETS: { label: L; q: string }[] = [
  { label: { pt: 'Últimos eventos', en: 'Latest events' }, q: '{}' },
  { label: { pt: 'Liquidados acima de R$ 100', en: 'Settled over R$ 100' }, q: '{ "tipo": "pix.liquidado", "valor": { "$gt": 100 } }' },
  { label: { pt: 'Problemas', en: 'Problems' }, q: '{ "tipo": { "$in": ["pix.rejeitado", "mensagem.dlq", "mensagem.retry", "api.409", "api.429"] } }' },
  { label: { pt: 'Contagem por tipo', en: 'Count by type' }, q: '[\n  { "$group": { "_id": "$tipo", "total": { "$sum": 1 } } },\n  { "$sort": { "total": -1 } }\n]' },
  { label: { pt: 'Volume por pagador', en: 'Volume by payer' }, q: '[\n  { "$match": { "tipo": "pix.liquidado" } },\n  { "$group": { "_id": "$de", "pix": { "$sum": 1 }, "volume": { "$sum": "$valor" } } },\n  { "$sort": { "volume": -1 } }\n]' },
];

// ---------- infraestrutura
async function boot() {
  const SQL = await initSqlJs({ locateFile: () => wasmUrl });
  db = new SQL.Database();
  db.run(SCHEMA);
  hmacKey = await crypto.subtle.generateKey({ name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  // senhas com PBKDF2 (100 mil iterações); as senhas em si nunca são guardadas
  for (const [login, perfil] of [['admin', 'ADMIN'], ['operador', 'OPERADOR']]) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const base = await crypto.subtle.importKey('raw', crypto.getRandomValues(new Uint8Array(24)), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, base, 256);
    db.run('INSERT INTO usuarios (login, senha_hash, perfil) VALUES (?, ?, ?)', [login, `pbkdf2$100000$${hex(salt.buffer)}$${hex(bits)}`, perfil]);
  }
  setInterval(pump, 60);
  setInterval(() => { if (root) renderCache(); }, 250);
}

function contas(): { id: number; titular: string }[] {
  const r = db.exec('SELECT id, titular FROM contas ORDER BY id');
  return r[0].values.map(([id, titular]) => ({ id: id as number, titular: titular as string }));
}

function emit(doc: Record<string, unknown>) {
  events.push({ _id: oid(), ts: new Date().toISOString(), ...doc });
  if (events.length > 2000) events.shift();
}

function log(tag: string, text: string, kind = '') {
  if (!root) return;
  const box = root.querySelector('.en-log-body')!;
  const line = document.createElement('div');
  line.className = `en-line ${kind}`;
  line.innerHTML = `<span class="en-ts">${now()}</span><span class="en-tag">${tag}</span><span>${esc(text)}</span>`;
  box.appendChild(line);
  while (box.childElementCount > 160) box.firstElementChild!.remove();
  box.scrollTop = box.scrollHeight;
}

async function sign(body: Msg['body']) {
  return hex(await crypto.subtle.sign('HMAC', hmacKey, new TextEncoder().encode(JSON.stringify(body))));
}
async function verify(m: Msg) {
  const sig = new Uint8Array(m.sig.match(/../g)!.map((h) => parseInt(h, 16)));
  return crypto.subtle.verify('HMAC', hmacKey, sig, new TextEncoder().encode(JSON.stringify(m.body)));
}

function takeToken() {
  const n = performance.now();
  bucket.tokens = Math.min(bucket.cap, bucket.tokens + ((n - bucket.t) / 1000) * bucket.rate);
  bucket.t = n;
  if (bucket.tokens < 1) return false;
  bucket.tokens -= 1;
  return true;
}

const matches = (binding: string, key: string) => {
  if (binding === key) return true;
  if (binding.endsWith('.#')) return key.startsWith(binding.slice(0, -1));
  return false;
};

// ---------- API: POST /pix
async function postPix(origem: number, destino: number, valor: number, opts: { key?: string; tamper?: boolean } = {}) {
  if (!takeToken()) {
    stats.limited++; emit({ tipo: 'api.429', de: origem, para: destino, valor: valor / 100 });
    log('API', `429 Too Many Requests · token bucket vazio`, 'warn'); renderStats(); return;
  }
  const key = opts.key ?? uid();
  if (origem === destino) { log('API', '422 origem e destino iguais', 'warn'); return; }
  try {
    db.run('INSERT INTO transacoes (idempotency_key, origem, destino, valor_centavos, status, criada_em) VALUES (?, ?, ?, ?, ?, ?)',
      [key, origem, destino, valor, 'CRIADA', new Date().toISOString()]);
  } catch (e) {
    const msg = String((e as Error).message);
    if (msg.includes('UNIQUE')) {
      stats.dup++; emit({ tipo: 'api.409', idempotencyKey: key, de: origem, para: destino, valor: valor / 100 });
      log('API', `409 Conflict · idempotency_key ${key.slice(0, 8)}… já existe, Pix não duplicado`, 'warn');
    } else log('API', `400 ${msg}`, 'err');
    renderStats(); return;
  }
  const txId = db.exec('SELECT last_insert_rowid()')[0].values[0][0] as number;
  lastKey = { key, origem, destino, valor };
  stats.sent++;
  emit({ tipo: 'pix.criado', txId, idempotencyKey: key, de: origem, para: destino, valor: valor / 100 });
  log('API', `201 Created · pix #${txId} ${brl(valor)} · key ${key.slice(0, 8)}…`);
  const body = { txId, key, origem, destino, valor };
  const m: Msg = { id: ++msgSeq, routingKey: 'pix.criado', body, sig: await sign(body), attempts: 0 };
  if (opts.tamper) { m.body = { ...body, valor: valor * 100 }; m.tampered = true; log('ATAQUE', `mensagem #${m.id} alterada em trânsito: ${brl(valor)} → ${brl(valor * 100)}`, 'err'); }
  publish(m);
  renderStats();
}

function publish(m: Msg) {
  const targets = queues.filter((q) => q.name !== 'pix.dlq' && matches(q.binding, m.routingKey));
  log('BROKER', `publish ${m.routingKey} → ${targets.map((q) => q.name).join(', ')}`);
  flyIn(targets.map((q) => q.name), m.tampered ? '#ff5c8a' : undefined).then(() => {
    targets.forEach((q) => q.ready.push({ ...m, body: { ...m.body } }));
    renderBroker();
  });
}

// ---------- consumidores
function pump() {
  if (!consumerOn) return;
  for (const q of queues) {
    while (q.consumers > q.unacked.length && q.ready.length) {
      const m = q.ready.shift()!;
      q.unacked.push(m);
      handle(q, m);
    }
  }
  renderBroker();
}

async function handle(q: Queue, m: Msg) {
  await sleep(q.name === 'pix.liquidacao' ? 420 + Math.random() * 200 : 220 + Math.random() * 120);
  const done = (outcome: 'ack' | 'retry' | 'dlq', why = '') => {
    q.unacked = q.unacked.filter((x) => x !== m);
    if (outcome === 'ack') q.acked++;
    else if (outcome === 'dlq') {
      queues[2].ready.push(m);
      emit({ tipo: 'mensagem.dlq', fila: q.name, txId: m.body.txId, motivo: why, tentativas: m.attempts });
      log('BROKER', `nack → pix.dlq · #${m.id} · ${why}`, 'err');
    } else {
      m.attempts++;
      const delay = 400 * 2 ** (m.attempts - 1);
      emit({ tipo: 'mensagem.retry', fila: q.name, txId: m.body.txId, tentativa: m.attempts });
      log('BROKER', `nack/requeue #${m.id} · tentativa ${m.attempts}/3 em ${delay} ms (backoff exponencial)`, 'warn');
      setTimeout(() => { q.ready.push(m); renderBroker(); }, delay);
    }
    renderBroker(); renderStats();
  };

  if (!(await verify(m))) return done('dlq', 'assinatura HMAC inválida');

  if (q.name === 'pix.notificacao') {
    emit({ tipo: 'notificacao.enviada', txId: m.body.txId, para: m.body.destino, canal: 'push' });
    log('NOTIF', `push enviado para conta ${m.body.destino} · ack #${m.id}`, 'dim');
    return done('ack');
  }

  // pix.liquidacao
  if (flaky && Math.random() < 0.6) {
    return m.attempts >= 3 ? done('dlq', 'SPI indisponível após 3 tentativas') : done('retry');
  }
  const st = db.exec('SELECT status FROM transacoes WHERE id = ?', [m.body.txId])[0]?.values[0][0];
  if (st !== 'CRIADA') { log('LIQ', `#${m.id} pix ${m.body.txId} já ${st}: ack sem reprocessar (idempotente)`, 'dim'); return done('ack'); }
  const { txId, origem, destino, valor } = m.body;
  try {
    db.run('BEGIN');
    const saldo = db.exec('SELECT saldo_centavos FROM contas WHERE id = ?', [origem])[0].values[0][0] as number;
    if (saldo < valor) {
      db.run("UPDATE transacoes SET status = 'REJEITADA', motivo = 'SALDO_INSUFICIENTE', liquidada_em = ? WHERE id = ?", [new Date().toISOString(), txId]);
      db.run('COMMIT');
      stats.rejected++;
      emit({ tipo: 'pix.rejeitado', txId, de: origem, para: destino, valor: valor / 100, motivo: 'SALDO_INSUFICIENTE' });
      log('LIQ', `pix #${txId} REJEITADO · saldo insuficiente (${brl(saldo)})`, 'warn');
    } else {
      db.run('UPDATE contas SET saldo_centavos = saldo_centavos - ? WHERE id = ?', [valor, origem]);
      db.run('UPDATE contas SET saldo_centavos = saldo_centavos + ? WHERE id = ?', [valor, destino]);
      db.run("UPDATE transacoes SET status = 'LIQUIDADA', liquidada_em = ? WHERE id = ?", [new Date().toISOString(), txId]);
      db.run('COMMIT');
      stats.settled++;
      emit({ tipo: 'pix.liquidado', txId, de: origem, para: destino, valor: valor / 100 });
      log('LIQ', `pix #${txId} LIQUIDADO · BEGIN → 3 UPDATEs → COMMIT`, 'ok');
    }
    for (const id of [origem, destino]) if (cache.delete(`saldo:${id}`)) log('CACHE', `invalidado saldo:${id} (evento pix.liquidado)`, 'dim');
    done('ack');
  } catch (e) {
    db.run('ROLLBACK');
    log('LIQ', `ROLLBACK · ${(e as Error).message}`, 'err');
    done('dlq', (e as Error).message);
  }
}

async function replayDlq() {
  const dlq = queues[2];
  const msgs = dlq.ready.splice(0);
  if (!msgs.length) return;
  log('BROKER', `reprocessando ${msgs.length} da DLQ a partir do banco (fonte da verdade)`);
  for (const m of msgs) {
    const r = db.exec('SELECT idempotency_key, origem, destino, valor_centavos, status FROM transacoes WHERE id = ?', [m.body.txId])[0]?.values[0];
    if (!r || r[4] !== 'CRIADA') continue;
    const body = { txId: m.body.txId, key: r[0] as string, origem: r[1] as number, destino: r[2] as number, valor: r[3] as number };
    publish({ id: ++msgSeq, routingKey: 'pix.criado', body, sig: await sign(body), attempts: 0 });
  }
  renderBroker();
}

// ---------- cache-aside
async function getSaldo(id: number) {
  const k = `saldo:${id}`;
  const t0 = performance.now();
  const c = cache.get(k);
  if (c && c.exp > Date.now()) {
    stats.hits++;
    log('CACHE', `HIT ${k} = ${brl(c.v)} · ${(performance.now() - t0).toFixed(3)} ms`, 'ok');
  } else {
    stats.misses++;
    await sleep(30 + Math.random() * 30);
    const v = db.exec('SELECT saldo_centavos FROM contas WHERE id = ?', [id])[0].values[0][0] as number;
    cache.set(k, { v, exp: Date.now() + 15000 });
    log('CACHE', `MISS ${k} → SELECT no banco · ${(performance.now() - t0).toFixed(1)} ms · gravado com TTL 15 s`, 'warn');
  }
  renderCache();
}

// ---------- animação: API → exchange → filas
function center(el: Element, box: DOMRect) {
  const r = el.getBoundingClientRect();
  return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
}
async function flyIn(qnames: string[], color?: string) {
  if (!root) return;
  const bk = root.querySelector<HTMLElement>('.bk');
  if (!bk || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = bk.getBoundingClientRect();
  const a = center(bk.querySelector('.bk-producer')!, box);
  const b = center(bk.querySelector('.bk-exchange')!, box);
  const dot = document.createElement('i');
  dot.className = 'bk-dot';
  if (color) dot.style.background = color;
  bk.appendChild(dot);
  await gsap.fromTo(dot, { x: a.x, y: a.y }, { x: b.x, y: b.y, duration: 0.35, ease: 'power2.in' });
  dot.remove();
  const box2 = bk.getBoundingClientRect();
  const b2 = center(bk.querySelector('.bk-exchange')!, box2);
  await Promise.all(qnames.map((n) => {
    const lane = bk.querySelector(`[data-q="${n}"] .bk-lane`);
    if (!lane) return;
    const c = center(lane, box2);
    const d = document.createElement('i');
    d.className = 'bk-dot';
    d.style.background = color ?? queues.find((q) => q.name === n)!.color;
    bk.appendChild(d);
    return gsap.fromTo(d, { x: b2.x, y: b2.y }, { x: c.x - 40, y: c.y, duration: 0.35, ease: 'power2.out' }).then(() => d.remove());
  }));
}

// ---------- renderização
function renderStats() {
  if (!root) return;
  const s = root.querySelector('.en-stats');
  if (!s) return;
  s.innerHTML = [
    [stats.sent, tx.sent], [stats.settled, tx.settled], [stats.rejected, tx.rejected],
    [stats.dup, tx.dupBlocked], [stats.limited, tx.limited], [queues[2].ready.length, tx.dlq],
  ].map(([v, l]) => `<div><b>${v}</b><span>${t(l as L)}</span></div>`).join('');
}

function renderBroker() {
  if (!root) return;
  for (const q of queues) {
    const el = root.querySelector(`[data-q="${q.name}"]`);
    if (!el) continue;
    const show = q.ready.slice(0, 14);
    const sig = show.map((m) => `${m.id}:${m.attempts}`).join(',') + '|' + q.ready.length;
    const lane = el.querySelector<HTMLElement>('.bk-lane')!;
    if (lane.dataset.sig !== sig) lane.dataset.sig = sig; else { el.querySelector('.bk-meta')!.innerHTML = `${q.ready.length} ${t(tx.ready)} · ${q.unacked.length} ${t(tx.unacked)} · ${q.acked} ${t(tx.acked)}`; renderCons(q); continue; }
    lane.innerHTML = show.map((m) =>
      `<i class="bk-msg ${m.attempts ? 'retry' : ''} ${m.tampered ? 'bad' : ''}" title="#${m.id} pix ${m.body.txId}">${m.attempts ? m.attempts : ''}</i>`).join('') +
      (q.ready.length > 14 ? `<span class="bk-more">+${q.ready.length - 14}</span>` : '');
    el.querySelector('.bk-meta')!.innerHTML = `${q.ready.length} ${t(tx.ready)} · ${q.unacked.length} ${t(tx.unacked)} · ${q.acked} ${t(tx.acked)}`;
    renderCons(q);
  }
  const dlqBtn = root.querySelector<HTMLButtonElement>('[data-act="replay"]');
  if (dlqBtn) dlqBtn.disabled = !queues[2].ready.length;
  renderStats();
}

function renderCons(q: Queue) {
  const cons = root!.querySelector(`[data-c="${q.name}"]`);
  if (!cons) return;
  const html = Array.from({ length: q.consumers }, (_, i) => `<i class="${i < q.unacked.length ? 'busy' : ''}"></i>`).join('');
  const slots = cons.querySelector<HTMLElement>('.bk-slots')!;
  if (slots.innerHTML !== html) slots.innerHTML = html;
  cons.querySelector('.bk-cn')!.textContent = String(q.consumers);
}

function renderCache() {
  if (!root) return;
  const el = root.querySelector('.en-cache-keys');
  if (!el) return;
  const nowMs = Date.now();
  for (const [k, v] of cache) if (v.exp <= nowMs) cache.delete(k);
  el.innerHTML = cache.size
    ? [...cache].map(([k, v]) => {
        const left = Math.max(0, v.exp - nowMs);
        return `<div class="en-ck"><code>${k}</code><span>${brl(v.v)}</span><i style="--p:${(left / 15000) * 100}%"></i><small>${(left / 1000).toFixed(1)} s</small></div>`;
      }).join('')
    : `<p class="en-muted">${t(tx.emptyCache)}</p>`;
  const total = stats.hits + stats.misses;
  root.querySelector('.en-cache-stats')!.innerHTML =
    `<div><b>${stats.hits}</b><span>${t(tx.hits)}</span></div><div><b>${stats.misses}</b><span>${t(tx.misses)}</span></div><div><b>${total ? Math.round((stats.hits / total) * 100) : 0}%</b><span>${t(tx.hitRate)}</span></div>`;
}

function table(cols: string[], rows: SqlValue[][]) {
  return `<div class="en-table"><table><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, 50).map((r) =>
    `<tr>${r.map((v) => `<td>${v === null ? '<span class="en-muted">NULL</span>' : esc(String(v))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function runSql() {
  const ta = root!.querySelector<HTMLTextAreaElement>('[data-sql]')!;
  const out = root!.querySelector('.en-sql-out')!;
  const t0 = performance.now();
  try {
    const res = db.exec(ta.value);
    const ms = (performance.now() - t0).toFixed(2);
    if (!res.length) { out.innerHTML = `<p class="en-ok">OK · ${db.getRowsModified()} ${t(tx.rows)} · ${ms} ms</p>`; renderBroker(); return; }
    const last = res[res.length - 1];
    out.innerHTML = `<p class="en-muted">${last.values.length} ${t(tx.rows)} · ${ms} ms</p>` + table(last.columns, last.values);
  } catch (e) {
    out.innerHTML = `<p class="en-err">${esc((e as Error).message)}</p>`;
  }
}

function runNosql() {
  const ta = root!.querySelector<HTMLTextAreaElement>('[data-nosql]')!;
  const out = root!.querySelector('.en-nosql-out')!;
  const t0 = performance.now();
  try {
    const q = JSON.parse(ta.value);
    const docs = (Array.isArray(q) ? aggregate(events, q) : find(events, q).all()) as Record<string, unknown>[];
    const list = Array.isArray(q) ? docs : docs.slice().reverse();
    const ms = (performance.now() - t0).toFixed(2);
    out.innerHTML = `<p class="en-muted">${docs.length} ${t(tx.docs)} · ${ms} ms${list.length > 30 ? ' · 30 mostrados' : ''}</p>` +
      `<pre class="en-json">${list.slice(0, 30).map((d) => esc(JSON.stringify(d, null, 2))).join(',\n') || '[]'}</pre>`;
  } catch (e) {
    out.innerHTML = `<p class="en-err">${esc((e as Error).message)}</p>`;
  }
}

function runLogin(mode: 'vuln' | 'safe') {
  const u = root!.querySelector<HTMLInputElement>('[data-u]')!.value;
  const p = root!.querySelector<HTMLInputElement>('[data-p]')!.value;
  const out = root!.querySelector('.en-inj-out')!;
  // a senha digitada seria passada por PBKDF2 antes de comparar; aqui o hash nunca vai bater
  const ph = `pbkdf2$…${p.length ? '(hash da senha digitada)' : ''}`;
  let sql: string; let rows: SqlValue[][] = []; let err = '';
  try {
    if (mode === 'vuln') {
      sql = `SELECT id, login, perfil FROM usuarios\nWHERE login = '${u}' AND senha_hash = '${ph}'`;
      rows = db.exec(sql)[0]?.values ?? [];
    } else {
      sql = `SELECT id, login, perfil FROM usuarios\nWHERE login = ? AND senha_hash = ?\n-- parâmetros: [${JSON.stringify(u)}, "${ph}"]`;
      const st = db.prepare('SELECT id, login, perfil FROM usuarios WHERE login = ? AND senha_hash = ?');
      st.bind([u, ph]);
      while (st.step()) rows.push(st.get());
      st.free();
    }
  } catch (e) { sql = ''; err = (e as Error).message; }
  const ok = rows.length > 0;
  emit({ tipo: ok ? 'seguranca.login_indevido' : 'seguranca.login_negado', modo: mode, input: u });
  log('SEC', `${mode === 'vuln' ? 'query concatenada' : 'query parametrizada'} → ${ok ? `${rows.length} usuário(s) retornado(s)` : '0 linhas'}`, ok ? 'err' : 'ok');
  out.innerHTML = `<pre class="en-code">${esc(sql! || err)}</pre>` +
    `<p class="en-verdict ${ok ? 'bad' : 'good'}">${ok ? `${t(tx.granted)} · ${rows.map((r) => r[1]).join(', ')}` : t(tx.denied)}</p>`;
}

// ---------- montagem
export function mountEngine(el: HTMLElement, l: Lang) {
  root = el; lang = l;
  el.innerHTML = `<p class="en-loading mono">${t(tx.loading)}</p>`;
  ready ??= boot();
  ready.then(() => { if (root === el) build(el); });
}

function build(el: HTMLElement) {
  const cs = contas();
  const opt = (sel: number) => cs.map((c) => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${c.id} · ${esc(c.titular)}</option>`).join('');
  el.innerHTML = `
  <div class="en-panel en-control">
    <div class="en-form">
      <label><span>${t(tx.from)}</span><select data-from>${opt(1)}</select></label>
      <label><span>${t(tx.to)}</span><select data-to>${opt(2)}</select></label>
      <label><span>${t(tx.amount)}</span><input data-amount type="number" min="0.01" step="0.01" value="150.00"></label>
    </div>
    <div class="en-actions">
      <button class="btn btn-primary" data-act="send">${t(tx.send)}</button>
      <button class="btn" data-act="dup">${t(tx.dup)}</button>
      <button class="btn" data-act="burst">${t(tx.burst)}</button>
      <button class="btn en-danger" data-act="tamper">${t(tx.tamper)}</button>
    </div>
    <div class="en-toggles">
      <label class="en-switch"><input type="checkbox" data-tog="consumer" ${consumerOn ? 'checked' : ''}><i></i>${t(tx.consumerOn)}</label>
      <label class="en-switch"><input type="checkbox" data-tog="flaky" ${flaky ? 'checked' : ''}><i></i>${t(tx.flaky)}</label>
    </div>
  </div>
  <div class="en-stats"></div>
  <div class="en-grid">
    <div class="en-panel bk">
      <div class="bk-col"><div class="bk-node bk-producer"><small class="mono">producer</small>API · POST /pix</div></div>
      <div class="bk-col"><div class="bk-node bk-exchange"><small class="mono">exchange · topic</small>pix.events</div></div>
      <div class="bk-col bk-queues">
        ${queues.map((q) => `
          <div class="bk-q" data-q="${q.name}" style="--qc:${q.color}">
            <div class="bk-qh"><b class="mono">${q.name}</b><small class="mono">binding: ${q.binding}</small></div>
            <div class="bk-lane"></div>
            <div class="bk-meta mono"></div>
          </div>`).join('')}
      </div>
      <div class="bk-col bk-consumers">
        ${queues.slice(0, 2).map((q) => `
          <div class="bk-c" data-c="${q.name}" style="--qc:${q.color}">
            <small class="mono">${q.name === 'pix.liquidacao' ? 'settlement worker' : 'notification worker'}</small>
            <div class="bk-slots"></div>
            <div class="bk-scale"><button data-scale="-1" data-qn="${q.name}" aria-label="-">−</button><span><b class="bk-cn"></b> ${t(tx.consumers)}</span><button data-scale="1" data-qn="${q.name}" aria-label="+">+</button></div>
          </div>`).join('')}
        <div class="bk-c bk-dlq" style="--qc:#ff5c8a"><small class="mono">dead letter</small><button class="btn btn-small" data-act="replay">${t(tx.reprocess)}</button></div>
      </div>
    </div>
    <div class="en-panel en-log"><div class="en-log-head mono"><span>${t(tx.log)}</span><i></i></div><div class="en-log-body"></div></div>
  </div>

  <div class="en-panel en-tabs">
    <div class="en-tablist" role="tablist">
      ${[['sql', tx.sqlTab], ['nosql', tx.nosqlTab], ['cache', tx.cacheTab], ['sec', tx.secTab]].map(([k, l], i) =>
        `<button role="tab" data-tab="${k}" aria-selected="${i === 0}">${t(l as L)}</button>`).join('')}
    </div>
    <div class="en-tab" data-pane="sql">
      <p class="en-hint">${t(tx.sqlHint)}</p>
      <div class="en-presets">${SQL_PRESETS.map((p, i) => `<button data-sqlp="${i}">${t(p.label)}</button>`).join('')}</div>
      <div class="en-editor"><textarea data-sql spellcheck="false">${esc(SQL_PRESETS[1].sql)}</textarea><button class="btn btn-small btn-primary" data-act="sql">${t(tx.run)} ⌘↵</button></div>
      <div class="en-sql-out"></div>
    </div>
    <div class="en-tab" data-pane="nosql" hidden>
      <p class="en-hint">${t(tx.nosqlHint)}</p>
      <div class="en-presets">${NOSQL_PRESETS.map((p, i) => `<button data-nosqlp="${i}">${t(p.label)}</button>`).join('')}</div>
      <div class="en-editor"><span class="en-prefix mono">db.eventos</span><textarea data-nosql spellcheck="false">${esc(NOSQL_PRESETS[3].q)}</textarea><button class="btn btn-small btn-primary" data-act="nosql">${t(tx.run)} ⌘↵</button></div>
      <div class="en-nosql-out"></div>
    </div>
    <div class="en-tab" data-pane="cache" hidden>
      <p class="en-hint">${t(tx.cacheHint)}</p>
      <div class="en-presets">${cs.map((c) => `<button data-bal="${c.id}">${t(tx.checkBalance)} · ${esc(c.titular)}</button>`).join('')}</div>
      <div class="en-cache"><div class="en-cache-stats"></div><div class="en-cache-keys"></div></div>
    </div>
    <div class="en-tab" data-pane="sec" hidden>
      <div class="en-sec">
        <div>
          <h4>${t(tx.injTitle)}</h4>
          <p class="en-hint">${t(tx.injText)}</p>
          <label class="en-field"><span>${t(tx.user)}</span><input data-u value="' OR '1'='1' --"></label>
          <label class="en-field"><span>${t(tx.pass)}</span><input data-p type="password" value="qualquer"></label>
          <div class="en-actions"><button class="btn en-danger" data-act="vuln">${t(tx.vuln)}</button><button class="btn btn-primary" data-act="safe">${t(tx.safe)}</button></div>
          <div class="en-inj-out"></div>
        </div>
        <div>
          <h4>${t(tx.layers)}</h4>
          <ul class="en-layers">
            <li>${t(tx.layerIdem)}</li><li>${t(tx.layerHmac)}</li><li>${t(tx.layerRate)}</li><li>${t(tx.layerCheck)}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>`;

  const $ = <E extends Element = HTMLElement>(s: string) => el.querySelector<E>(s)!;
  const form = () => ({
    origem: +$<HTMLSelectElement>('[data-from]').value,
    destino: +$<HTMLSelectElement>('[data-to]').value,
    valor: Math.round(parseFloat($<HTMLInputElement>('[data-amount]').value || '0') * 100),
  });

  el.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'send') { const f = form(); postPix(f.origem, f.destino, f.valor); }
    if (act === 'dup') {
      if (lastKey) { log('API', `reenviando com a mesma idempotency_key ${lastKey.key.slice(0, 8)}…`); postPix(lastKey.origem, lastKey.destino, lastKey.valor, { key: lastKey.key }); }
      else { const f = form(); await postPix(f.origem, f.destino, f.valor); const k = getLastKey(); if (k) postPix(k.origem, k.destino, k.valor, { key: k.key }); }
    }
    if (act === 'burst') {
      const ids = contas().map((c) => c.id);
      for (let i = 0; i < 40; i++) {
        const o = ids[Math.floor(Math.random() * ids.length)];
        let d = ids[Math.floor(Math.random() * ids.length)];
        while (d === o) d = ids[Math.floor(Math.random() * ids.length)];
        postPix(o, d, Math.round((5 + Math.random() * 400) * 100));
        await sleep(45);
      }
    }
    if (act === 'tamper') { const f = form(); postPix(f.origem, f.destino, f.valor, { tamper: true }); }
    if (act === 'replay') replayDlq();
    if (b.dataset.scale) {
      const q = queues.find((x) => x.name === b.dataset.qn)!;
      q.consumers = Math.max(1, Math.min(4, q.consumers + +b.dataset.scale));
      log('BROKER', `${q.name}: ${q.consumers} ${t(tx.consumers)} (prefetch 1 cada)`);
      renderBroker();
    }
    if (b.dataset.tab) {
      el.querySelectorAll<HTMLElement>('[data-tab]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      el.querySelectorAll<HTMLElement>('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== b.dataset.tab));
      if (b.dataset.tab === 'sql') runSql();
      if (b.dataset.tab === 'nosql') runNosql();
    }
    if (b.dataset.sqlp) { $<HTMLTextAreaElement>('[data-sql]').value = SQL_PRESETS[+b.dataset.sqlp].sql; runSql(); }
    if (b.dataset.nosqlp) { $<HTMLTextAreaElement>('[data-nosql]').value = NOSQL_PRESETS[+b.dataset.nosqlp].q; runNosql(); }
    if (act === 'sql') runSql();
    if (act === 'nosql') runNosql();
    if (b.dataset.bal) getSaldo(+b.dataset.bal);
    if (act === 'vuln' || act === 'safe') runLogin(act);
  });
  el.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement;
    if (i.dataset.tog === 'consumer') { consumerOn = i.checked; log('BROKER', consumerOn ? 'consumidores religados: a fila vai drenar' : 'consumidores desligados: as mensagens ficam na fila, nada se perde', consumerOn ? 'ok' : 'warn'); renderBroker(); }
    if (i.dataset.tog === 'flaky') { flaky = i.checked; log('SPI', flaky ? 'instabilidade ligada: 60% das liquidações falham' : 'SPI estável', flaky ? 'warn' : 'ok'); }
  });
  el.addEventListener('keydown', (e) => {
    const k = e as KeyboardEvent;
    if ((k.metaKey || k.ctrlKey) && k.key === 'Enter') {
      const ta = k.target as HTMLElement;
      if (ta.matches('[data-sql]')) runSql();
      if (ta.matches('[data-nosql]')) runNosql();
    }
  });
  // não deixa o Lenis sequestrar a rolagem dos painéis internos
  el.querySelectorAll('.en-log-body, .en-sql-out, .en-nosql-out, .en-inj-out, textarea').forEach((n) => n.setAttribute('data-lenis-prevent', ''));

  renderBroker(); renderCache(); runSql();
  if (!events.length) log('SYS', 'SQLite (WASM) no ar · schema criado · 5 contas · 2 usuários com senha em PBKDF2', 'ok');
}
