// Sala de máquinas: um mini-sistema de Pix rodando no navegador.
// - Banco relacional: SQLite real (sql.js / WebAssembly)
// - Banco de documentos: consultas na linguagem do MongoDB (mingo)
// - Broker: simulação fiel ao modelo do RabbitMQ (exchange topic, bindings, prefetch, ack/nack, retry, DLQ)
// - Pix: máquina de estados, reserva de saldo, EndToEndId, outbox transacional + relay, varredura,
//   claim com UPDATE condicional, fila de retry com TTL, consulta antes de reenviar, razão (D/C) e conciliação
// - Cache-aside de DICT (chave → conta) com TTL
// - Segurança: idempotência por payload, HMAC-SHA256 (WebCrypto), rate limit (token bucket), SQL injection vs. query parametrizada
// Revisão de fidelidade feita pela equipe do PIX-2.0 (só conceitos e padrões de mercado).
import './engine.css';
import initSqlJs, { type Database, type SqlValue } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { find, aggregate } from 'mingo';
import 'mingo/init/system';
import gsap from 'gsap';
import type { Lang } from './content';

type L = { pt: string; en: string };
const tx = {
  from: { pt: 'De', en: 'From' }, to: { pt: 'Para (chave Pix)', en: 'To (Pix key)' }, noKey: { pt: 'chave que não existe', en: 'non-existent key' }, amount: { pt: 'Valor (R$)', en: 'Amount (R$)' },
  send: { pt: 'Enviar Pix', en: 'Send Pix' }, dup: { pt: 'Reenviar (mesma chave)', en: 'Resend (same key)' },
  burst: { pt: 'Rajada ×40', en: 'Burst ×40' }, tamper: { pt: 'Adulterar em trânsito', en: 'Tamper in transit' },
  consumerOn: { pt: 'Consumidor ligado', en: 'Consumer on' }, flaky: { pt: 'SPI recusando (60%, resultado conhecido)', en: 'SPI declining (60%, known result)' },
  brokerUp: { pt: 'Broker no ar', en: 'Broker up' }, timeouts: { pt: 'SPI timeout (resultado desconhecido)', en: 'SPI timeout (unknown result)' },
  outbox: { pt: 'pendentes', en: 'pending' }, querying: { pt: 'em consulta', en: 'querying' }, pendingOut: { pt: 'outbox pendente', en: 'pending outbox' },
  reprocess: { pt: 'Reprocessar DLQ', en: 'Replay DLQ' }, consumers: { pt: 'consumidores', en: 'consumers' },
  ready: { pt: 'prontas', en: 'ready' }, unacked: { pt: 'em processo', en: 'unacked' }, acked: { pt: 'ack', en: 'acked' },
  sent: { pt: 'Pix enviados', en: 'Pix sent' }, settled: { pt: 'liquidados', en: 'settled' }, rejected: { pt: 'rejeitados', en: 'rejected' },
  dupBlocked: { pt: 'idempotentes', en: 'idempotent' }, limited: { pt: 'barrados (429)', en: 'throttled (429)' }, dlq: { pt: 'na DLQ', en: 'in DLQ' },
  run: { pt: 'Executar', en: 'Run' }, rows: { pt: 'linhas', en: 'rows' }, docs: { pt: 'documentos', en: 'documents' },
  sqlTab: { pt: 'SQL · relacional', en: 'SQL · relational' }, nosqlTab: { pt: 'NoSQL · documentos', en: 'NoSQL · documents' },
  cacheTab: { pt: 'Cache', en: 'Cache' }, secTab: { pt: 'Segurança', en: 'Security' },
  sqlHint: { pt: 'SQLite de verdade, compilado para WebAssembly. Escreva qualquer SQL: o banco é seu, nesta aba.', en: 'Real SQLite compiled to WebAssembly. Write any SQL: the database is yours, in this tab.' },
  nosqlHint: { pt: 'Coleção de eventos com a linguagem de consulta do MongoDB. Um objeto é um find(); um array é um aggregate().', en: 'An event collection queried with MongoDB’s query language. An object runs find(); an array runs aggregate().' },
  cacheHint: { pt: 'Cache-aside de DICT (chave Pix → conta) com TTL de 30 s. Consulta de chave é o cache que faz sentido; saldo não se cacheia em pagamento. Erro de cache vai ao DICT simulado (25–60 ms).', en: 'Cache-aside for DICT lookups (Pix key → account) with a 30 s TTL. Key lookups are the cache that makes sense; balances are never cached in payments. A miss goes to the simulated DICT (25–60 ms).' },
  keyMoved: { pt: 'Chave mudou de conta', en: 'Key moved to another account' },
  checkBalance: { pt: 'Consultar chave', en: 'Look up key' }, hits: { pt: 'acertos', en: 'hits' }, misses: { pt: 'erros', en: 'misses' }, hitRate: { pt: 'taxa de acerto', en: 'hit rate' },
  emptyCache: { pt: 'Cache vazio. Consulte uma chave ou envie um Pix.', en: 'Cache is empty. Look up a key or send a Pix.' },
  injTitle: { pt: 'SQL injection', en: 'SQL injection' },
  injText: { pt: 'Login contra a tabela usuarios. O mesmo input, duas formas de montar a query.', en: 'A login against the usuarios table. Same input, two ways to build the query.' },
  user: { pt: 'Usuário', en: 'Username' }, pass: { pt: 'Senha', en: 'Password' },
  vuln: { pt: 'Concatenada (vulnerável)', en: 'Concatenated (vulnerable)' }, safe: { pt: 'Parametrizada', en: 'Parameterized' },
  granted: { pt: 'ACESSO CONCEDIDO', en: 'ACCESS GRANTED' }, denied: { pt: 'ACESSO NEGADO', en: 'ACCESS DENIED' },
  layers: { pt: 'Outras camadas que você pode disparar lá em cima', en: 'Other layers you can trigger above' },
  layerIdem: { pt: 'Idempotência: “Reenviar (mesma chave)” com o mesmo payload devolve o Pix original (200), sem duplicar; payload diferente com a mesma chave é 422. No consumidor, o claim por UPDATE condicional garante que só um processa, mesmo com reentrega.', en: 'Idempotency: “Resend (same key)” with the same payload returns the original Pix (200), no duplicate; a different payload with the same key is a 422. On the consumer side, the conditional-UPDATE claim guarantees only one processes it, even on redelivery.' },
  layerUnknown: { pt: 'Resultado desconhecido: com “SPI timeout” ligado, o Pix vai para CONSULTANDO e só é reenviado depois de consultar o status pelo EndToEndId. Reenvio às cegas pagaria duas vezes.', en: 'Unknown result: with “SPI timeout” on, the Pix goes to QUERYING and is only resent after checking its status by EndToEndId. A blind resend would pay twice.' },
  layerOutbox: { pt: 'Outbox transacional: a transação e o evento são gravados no mesmo COMMIT. Desligue o broker: nada se perde, a outbox acumula e drena quando ele volta.', en: 'Transactional outbox: the transaction and its event are written in the same COMMIT. Turn the broker off: nothing is lost, the outbox piles up and drains when it returns.' },
  layerHmac: { pt: 'Integridade: cada mensagem é assinada com HMAC-SHA256. “Adulterar em trânsito” muda o valor sem refazer a assinatura; o consumidor rejeita e manda para a DLQ.', en: 'Integrity: every message is signed with HMAC-SHA256. “Tamper in transit” changes the amount without re-signing; the consumer rejects it to the DLQ.' },
  layerRate: { pt: 'Rate limit: token bucket de 20 requisições, recarga de 4/s. A rajada de 40 estoura o limite e parte volta 429.', en: 'Rate limit: a 20-request token bucket refilling at 4/s. The ×40 burst exceeds it and part of it gets 429.' },
  layerCheck: { pt: 'Integridade no banco: CHECK impede saldo negativo e reserva maior que o saldo, FOREIGN KEY impede conta inexistente, e cada liquidação grava débito e crédito no razão. O preset “Conciliação” prova: 0 divergências.', en: 'Database integrity: CHECK constraints block negative balances and holds above the balance, FOREIGN KEYs block unknown accounts, and every settlement writes a debit and a credit to the ledger. The “Reconciliation” preset proves it: 0 discrepancies.' },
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

type Body = { txId: number; e2e: string; key: string; origem: number; destino: number; valor: number; motivo?: string };
type Msg = { id: number; routingKey: string; body: Body; sig: string; attempts: number; tampered?: boolean; expiresAt?: number; redelivered?: boolean };
type Queue = { name: string; binding: string; ready: Msg[]; unacked: Msg[]; acked: number; consumers: number; color: string };

// ---------- estado (vive enquanto a página estiver aberta)
let db: Database;
let hmacKey: CryptoKey;
const events: Record<string, unknown>[] = [];
const cache = new Map<string, { v: number; label: string; exp: number }>(); // cache de DICT: chave → conta
const stats = { sent: 0, settled: 0, rejected: 0, dup: 0, limited: 0, hits: 0, misses: 0 };
const Q = { liq: 'pix.liquidacao', retry: 'pix.liquidacao.retry', notif: 'pix.notificacao', dlq: 'pix.dlq' } as const;
const queues: Queue[] = [
  { name: Q.liq, binding: 'pix.autorizado', ready: [], unacked: [], acked: 0, consumers: 1, color: '#3ee6c4' },
  { name: Q.retry, binding: 'TTL → DLX pix.liquidacao', ready: [], unacked: [], acked: 0, consumers: 0, color: '#ffb547' },
  { name: Q.notif, binding: 'pix.liquidado | pix.rejeitado', ready: [], unacked: [], acked: 0, consumers: 1, color: '#7aa2ff' },
  { name: Q.dlq, binding: '—', ready: [], unacked: [], acked: 0, consumers: 0, color: '#ff5c8a' },
];
const qOf = (n: string) => queues.find((q) => q.name === n)!;
let consumerOn = true;
let brokerUp = true;
let flaky = false;      // SPI recusa (resultado conhecido)
let timeouts = false;   // SPI não responde (resultado desconhecido)
let msgSeq = 0;
const spi = new Map<string, 'LIQUIDADO' | 'REJEITADO'>(); // o que o "SPI" realmente processou, por EndToEndId
const tampered = new Set<number>();
let lastReq: { key: string; origem: number; chave: string; valor: number } | null = null;
const getLastReq = () => lastReq;
const bucket = { tokens: 20, cap: 20, rate: 4, t: performance.now() };
let ready: Promise<void> | null = null;

let root: HTMLElement | null = null;
let lang: Lang = 'pt';
const t = (x: L) => x[lang];
const lx = (pt: string, en: string) => (lang === 'pt' ? pt : en);

const SCHEMA = `
PRAGMA foreign_keys = ON;
CREATE TABLE contas (
  id              INTEGER PRIMARY KEY,
  titular         TEXT    NOT NULL,
  chave_pix       TEXT    NOT NULL UNIQUE,
  saldo_centavos  INTEGER NOT NULL CHECK (saldo_centavos >= 0),
  saldo_reservado INTEGER NOT NULL DEFAULT 0,
  CHECK (saldo_reservado >= 0 AND saldo_reservado <= saldo_centavos)
);
CREATE TABLE transacoes (
  id              INTEGER PRIMARY KEY,
  end_to_end_id   TEXT    NOT NULL UNIQUE,
  idempotency_key TEXT    NOT NULL UNIQUE,
  payload_hash    TEXT    NOT NULL,
  origem          INTEGER NOT NULL REFERENCES contas(id),
  destino         INTEGER NOT NULL REFERENCES contas(id),
  chave_destino   TEXT    NOT NULL,
  valor_centavos  INTEGER NOT NULL CHECK (valor_centavos > 0),
  status          TEXT    NOT NULL CHECK (status IN ('AUTORIZADA','ENVIADA_SPI','CONSULTANDO','LIQUIDADA','REJEITADA')),
  motivo          TEXT,
  criada_em       TEXT    NOT NULL,
  atualizada_em   TEXT    NOT NULL,
  liquidada_em    TEXT,
  CHECK (origem <> destino)
);
CREATE INDEX ix_transacoes_status ON transacoes(status);
CREATE TABLE outbox (
  id           INTEGER PRIMARY KEY,
  evento       TEXT NOT NULL,
  transacao    INTEGER NOT NULL REFERENCES transacoes(id),
  criado_em    TEXT NOT NULL,
  publicado_em TEXT
);
CREATE INDEX ix_outbox_pendente ON outbox(publicado_em) WHERE publicado_em IS NULL;
CREATE TABLE lancamentos (
  id        INTEGER PRIMARY KEY,
  conta     INTEGER NOT NULL REFERENCES contas(id),
  transacao INTEGER REFERENCES transacoes(id),
  tipo      TEXT    NOT NULL CHECK (tipo IN ('D','C')),
  valor     INTEGER NOT NULL CHECK (valor > 0)
);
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
-- saldo de abertura no razão (cada conta nasce conciliada)
INSERT INTO lancamentos (conta, transacao, tipo, valor) SELECT id, NULL, 'C', saldo_centavos FROM contas;
`;

const SQL_PRESETS: { label: L; sql: string }[] = [
  { label: { pt: 'Saldos', en: 'Balances' }, sql: "SELECT id, titular, chave_pix,\n       printf('R$ %.2f', saldo_centavos / 100.0) AS saldo,\n       printf('R$ %.2f', saldo_reservado / 100.0) AS reservado,\n       printf('R$ %.2f', (saldo_centavos - saldo_reservado) / 100.0) AS disponivel\nFROM contas\nORDER BY saldo_centavos DESC;" },
  { label: { pt: 'Extrato (JOIN)', en: 'Statement (JOIN)' }, sql: "SELECT t.id, t.end_to_end_id, o.titular AS de, d.titular AS para,\n       printf('R$ %.2f', t.valor_centavos / 100.0) AS valor,\n       t.status, t.motivo, t.atualizada_em\nFROM transacoes t\nJOIN contas o ON o.id = t.origem\nJOIN contas d ON d.id = t.destino\nORDER BY t.id DESC\nLIMIT 20;" },
  { label: { pt: 'Por status', en: 'By status' }, sql: "SELECT status, COUNT(*) AS qtd,\n       printf('R$ %.2f', SUM(valor_centavos) / 100.0) AS total\nFROM transacoes\nGROUP BY status;" },
  { label: { pt: 'Outbox pendente', en: 'Pending outbox' }, sql: "SELECT o.id, o.evento, o.transacao, o.criado_em\nFROM outbox o\nWHERE o.publicado_em IS NULL\nORDER BY o.id;" },
  { label: { pt: 'Conciliação', en: 'Reconciliation' }, sql: "-- o razão (débitos e créditos) tem que bater com o saldo de cada conta\nSELECT c.id, c.titular,\n       c.saldo_centavos AS saldo,\n       COALESCE(SUM(CASE l.tipo WHEN 'C' THEN l.valor ELSE -l.valor END), 0) AS razao,\n       c.saldo_centavos - COALESCE(SUM(CASE l.tipo WHEN 'C' THEN l.valor ELSE -l.valor END), 0) AS divergencia\nFROM contas c LEFT JOIN lancamentos l ON l.conta = c.id\nGROUP BY c.id\nORDER BY divergencia DESC;" },
  { label: { pt: 'Lançamentos', en: 'Ledger entries' }, sql: "SELECT l.id, c.titular, l.transacao, l.tipo,\n       printf('R$ %.2f', l.valor / 100.0) AS valor\nFROM lancamentos l JOIN contas c ON c.id = l.conta\nORDER BY l.id DESC\nLIMIT 20;" },
  { label: { pt: 'Tentar saldo negativo', en: 'Try a negative balance' }, sql: "-- A constraint CHECK barra isso no próprio banco\nUPDATE contas SET saldo_centavos = -100 WHERE id = 4;" },
  { label: { pt: 'Schema', en: 'Schema' }, sql: "SELECT name, sql FROM sqlite_master WHERE type IN ('table','index');" },
];

const NOSQL_PRESETS: { label: L; q: string }[] = [
  { label: { pt: 'Últimos eventos', en: 'Latest events' }, q: '{}' },
  { label: { pt: 'Liquidados acima de R$ 100', en: 'Settled over R$ 100' }, q: '{ "tipo": "pix.liquidado", "valor": { "$gt": 100 } }' },
  { label: { pt: 'Problemas', en: 'Problems' }, q: '{ "tipo": { "$in": ["pix.rejeitado", "mensagem.dlq", "mensagem.retry", "spi.timeout", "api.422", "api.429"] } }' },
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
  setInterval(relay, 250);        // outbox → broker
  setInterval(ttlTick, 100);      // fila de retry: TTL expirado volta para a principal
  setInterval(consultor, 700);    // Pix com resultado desconhecido: consulta antes de qualquer reenvio
  setInterval(sweeper, 3000);     // Pix parados no meio do caminho voltam para o fluxo
  setInterval(() => { if (root) renderCache(); }, 250);
}

const iso = () => new Date().toISOString();
const one = (sql: string, p: SqlValue[] = []) => db.exec(sql, p)[0]?.values[0];

function contas(): { id: number; titular: string; chave: string }[] {
  const r = db.exec('SELECT id, titular, chave_pix FROM contas ORDER BY id');
  return r[0].values.map(([id, titular, chave]) => ({ id: id as number, titular: titular as string, chave: chave as string }));
}

function emit(doc: Record<string, unknown>) {
  events.push({ _id: oid(), ts: iso(), ...doc });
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

async function sign(body: Body) {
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

const matches = (binding: string, key: string) => binding.split(' | ').some((b) => b === key || (b.endsWith('.#') && key.startsWith(b.slice(0, -1))));

// EndToEndId no formato do Pix: E + participante (8) + data/hora (12) + sufixo (11). Valores fictícios.
function endToEndId() {
  const d = new Date();
  const p = (n: number, l = 2) => String(n).padStart(l, '0');
  const ts = `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}${p(d.getUTCHours())}${p(d.getUTCMinutes())}`;
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const suf = Array.from(crypto.getRandomValues(new Uint8Array(11)), (b) => abc[b % abc.length]).join('');
  return `E12345678${ts}${suf}`;
}

// ---------- DICT simulado com cache-aside: chave Pix → conta
async function resolveKey(chave: string): Promise<{ id: number; titular: string } | null> {
  const k = `dict:${chave}`;
  const c = cache.get(k);
  const t0 = performance.now();
  if (c && c.exp > Date.now()) { stats.hits++; log('DICT', lx(`cache HIT ${chave} → conta ${c.v} · ${(performance.now() - t0).toFixed(3)} ms`, `cache HIT ${chave} → account ${c.v} · ${(performance.now() - t0).toFixed(3)} ms`), 'dim'); return { id: c.v, titular: c.label }; }
  stats.misses++;
  await sleep(25 + Math.random() * 35);
  const r = one('SELECT id, titular FROM contas WHERE chave_pix = ?', [chave]);
  if (!r) { log('DICT', lx(`chave ${chave} não encontrada`, `key ${chave} not found`), 'warn'); return null; }
  cache.set(k, { v: r[0] as number, label: r[1] as string, exp: Date.now() + 30000 });
  log('DICT', lx(`cache MISS ${chave} → consulta ao DICT · ${(performance.now() - t0).toFixed(1)} ms · TTL 30 s`, `cache MISS ${chave} → DICT lookup · ${(performance.now() - t0).toFixed(1)} ms · TTL 30 s`), 'warn');
  return { id: r[0] as number, titular: r[1] as string };
}

// ---------- API: POST /pix (síncrono: valida, reserva saldo, grava transação + outbox na mesma transação)
async function postPix(origem: number, chave: string, valor: number, opts: { key?: string; tamper?: boolean } = {}) {
  if (!takeToken()) {
    stats.limited++; emit({ tipo: 'api.429', de: origem, valor: valor / 100 });
    log('API', lx('429 Too Many Requests · token bucket vazio', '429 Too Many Requests · token bucket empty'), 'warn'); renderStats(); return;
  }
  const key = opts.key ?? uid();
  const dest = await resolveKey(chave);
  if (!dest) { emit({ tipo: 'api.404', chave }); log('API', lx(`404 · chave Pix ${chave} não existe`, `404 · Pix key ${chave} does not exist`), 'warn'); return; }
  if (dest.id === origem) { log('API', lx('422 · origem e destino iguais', '422 · same source and destination'), 'warn'); return; }
  const hash = `${origem}|${dest.id}|${valor}`;
  // idempotência: mesma chave + mesmo payload devolve o original; payload diferente é erro
  const prev = one('SELECT id, payload_hash, status, end_to_end_id FROM transacoes WHERE idempotency_key = ?', [key]);
  if (prev) {
    stats.dup++;
    if (prev[1] === hash) {
      emit({ tipo: 'api.idempotente', idempotencyKey: key, txId: prev[0] });
      log('API', lx(`200 OK · mesma chave e mesmo payload: devolve o Pix #${prev[0]} original (${prev[2]}), sem duplicar`, `200 OK · same key and payload: returns the original Pix #${prev[0]} (${prev[2]}), no duplicate`), 'ok');
    } else {
      emit({ tipo: 'api.422', idempotencyKey: key, motivo: 'payload_divergente' });
      log('API', lx('422 · chave de idempotência reutilizada com outro payload', '422 · idempotency key reused with a different payload'), 'err');
    }
    renderStats(); return;
  }
  const e2e = endToEndId();
  try {
    db.run('BEGIN');
    // reserva de saldo: só passa se o disponível (saldo - reservado) cobre o valor
    db.run('UPDATE contas SET saldo_reservado = saldo_reservado + ? WHERE id = ? AND saldo_centavos - saldo_reservado >= ?', [valor, origem, valor]);
    if (db.getRowsModified() === 0) {
      db.run('ROLLBACK');
      stats.rejected++; emit({ tipo: 'api.422', de: origem, para: dest.id, valor: valor / 100, motivo: 'SALDO_INSUFICIENTE' });
      log('API', lx(`422 · saldo disponível insuficiente: recusado na hora, nada foi enviado ao SPI`, `422 · insufficient available balance: declined right away, nothing sent to SPI`), 'warn');
      renderStats(); return;
    }
    db.run('INSERT INTO transacoes (end_to_end_id, idempotency_key, payload_hash, origem, destino, chave_destino, valor_centavos, status, criada_em, atualizada_em) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [e2e, key, hash, origem, dest.id, chave, valor, 'AUTORIZADA', iso(), iso()]);
    const txId = one('SELECT last_insert_rowid()')![0] as number;
    db.run('INSERT INTO outbox (evento, transacao, criado_em) VALUES (?, ?, ?)', ['pix.autorizado', txId, iso()]);
    db.run('COMMIT');
    if (opts.tamper) tampered.add(txId);
    lastReq = { key, origem, chave, valor };
    stats.sent++;
    emit({ tipo: 'pix.autorizado', txId, e2e, idempotencyKey: key, de: origem, para: dest.id, valor: valor / 100 });
    log('API', lx(`201 · pix #${txId} AUTORIZADA · ${brl(valor)} reservado · ${e2e}`, `201 · pix #${txId} AUTHORIZED · ${brl(valor)} held · ${e2e}`));
    log('DB', lx('BEGIN → reserva de saldo → INSERT transação → INSERT outbox → COMMIT', 'BEGIN → balance hold → INSERT transaction → INSERT outbox → COMMIT'), 'dim');
    flyOutbox();
  } catch (e) {
    try { db.run('ROLLBACK'); } catch {}
    log('API', `400 ${(e as Error).message}`, 'err');
  }
  renderStats(); renderBroker();
}

// ---------- relay da outbox: publica o que está pendente e marca como publicado
let relaying = false;
async function relay() {
  if (relaying || !brokerUp) { if (root) renderBroker(); return; }
  relaying = true;
  try {
    const rows = db.exec("SELECT o.id, o.evento, t.id, t.end_to_end_id, t.idempotency_key, t.origem, t.destino, t.valor_centavos, t.motivo FROM outbox o JOIN transacoes t ON t.id = o.transacao WHERE o.publicado_em IS NULL ORDER BY o.id LIMIT 8")[0]?.values ?? [];
    for (const r of rows) {
      const body: Body = { txId: r[2] as number, e2e: r[3] as string, key: r[4] as string, origem: r[5] as number, destino: r[6] as number, valor: r[7] as number, ...(r[8] ? { motivo: r[8] as string } : {}) };
      const m: Msg = { id: ++msgSeq, routingKey: r[1] as string, body, sig: await sign(body), attempts: 0 };
      if (m.routingKey === 'pix.autorizado' && tampered.delete(body.txId)) {
        m.body = { ...body, valor: body.valor * 100 }; m.tampered = true;
        log(lx('ATAQUE', 'ATTACK'), lx(`mensagem #${m.id} alterada em trânsito: ${brl(body.valor)} → ${brl(body.valor * 100)}`, `message #${m.id} altered in transit: ${brl(body.valor)} → ${brl(body.valor * 100)}`), 'err');
      }
      db.run('UPDATE outbox SET publicado_em = ? WHERE id = ?', [iso(), r[0] as number]);
      publish(m);
    }
  } finally { relaying = false; }
  if (root) renderBroker();
}

function publish(m: Msg) {
  const targets = queues.filter((q) => q.name !== Q.dlq && q.name !== Q.retry && matches(q.binding, m.routingKey));
  log('BROKER', `publish ${m.routingKey} → ${targets.map((q) => q.name).join(', ') || '—'}`);
  flyIn(targets.map((q) => q.name), m.tampered ? '#ff5c8a' : undefined).then(() => {
    targets.forEach((q) => {
      q.ready.push({ ...m, body: { ...m.body } });
      // entrega pelo menos uma vez: com vários consumidores, às vezes a mesma mensagem chega duas vezes
      if (q.name === Q.liq && q.consumers > 1 && Math.random() < 0.15) q.ready.push({ ...m, body: { ...m.body }, redelivered: true });
    });
    renderBroker();
  });
}

// ---------- consumidores
function pump() {
  if (!consumerOn || !brokerUp) return;
  for (const q of queues) {
    if (q.name === Q.dlq || q.name === Q.retry) continue;
    while (q.consumers > q.unacked.length && q.ready.length) {
      const m = q.ready.shift()!;
      q.unacked.push(m);
      handle(q, m);
    }
  }
  renderBroker();
}

// fila de retry com TTL: quando expira, a mensagem volta (dead-letter) para a fila principal
function ttlTick() {
  const r = qOf(Q.retry);
  if (!r.ready.length || !brokerUp) return;
  const nowMs = Date.now();
  const due = r.ready.filter((m) => (m.expiresAt ?? 0) <= nowMs);
  if (!due.length) return;
  r.ready = r.ready.filter((m) => (m.expiresAt ?? 0) > nowMs);
  for (const m of due) { qOf(Q.liq).ready.push(m); log('BROKER', lx(`TTL expirou · #${m.id} volta de ${Q.retry} para ${Q.liq}`, `TTL expired · #${m.id} moves from ${Q.retry} back to ${Q.liq}`), 'dim'); }
  renderBroker();
}

function settle(txId: number) {
  const r = one('SELECT origem, destino, valor_centavos, status, end_to_end_id FROM transacoes WHERE id = ?', [txId])!;
  const [origem, destino, valor] = [r[0] as number, r[1] as number, r[2] as number];
  try {
    db.run('BEGIN');
    db.run("UPDATE transacoes SET status = 'LIQUIDADA', liquidada_em = ?, atualizada_em = ? WHERE id = ? AND status IN ('ENVIADA_SPI','CONSULTANDO')", [iso(), iso(), txId]);
    if (db.getRowsModified() !== 1) { db.run('ROLLBACK'); log('LIQ', lx(`pix #${txId} já mudou de estado: nada a fazer`, `pix #${txId} already changed state: nothing to do`), 'dim'); return; }
    db.run('UPDATE contas SET saldo_centavos = saldo_centavos - ?, saldo_reservado = saldo_reservado - ? WHERE id = ?', [valor, valor, origem]);
    db.run('UPDATE contas SET saldo_centavos = saldo_centavos + ? WHERE id = ?', [valor, destino]);
    db.run("INSERT INTO lancamentos (conta, transacao, tipo, valor) VALUES (?, ?, 'D', ?), (?, ?, 'C', ?)", [origem, txId, valor, destino, txId, valor]);
    db.run('INSERT INTO outbox (evento, transacao, criado_em) VALUES (?, ?, ?)', ['pix.liquidado', txId, iso()]);
    db.run('COMMIT');
    stats.settled++;
    emit({ tipo: 'pix.liquidado', txId, e2e: r[4], de: origem, para: destino, valor: valor / 100 });
    log('LIQ', lx(`pix #${txId} LIQUIDADO · débito e crédito no razão · evento na outbox`, `pix #${txId} SETTLED · debit and credit in the ledger · event in the outbox`), 'ok');
  } catch (e) { try { db.run('ROLLBACK'); } catch {} log('LIQ', `ROLLBACK · ${(e as Error).message}`, 'err'); }
}

function reject(txId: number, motivo: string) {
  const r = one('SELECT origem, valor_centavos FROM transacoes WHERE id = ?', [txId])!;
  try {
    db.run('BEGIN');
    db.run("UPDATE transacoes SET status = 'REJEITADA', motivo = ?, atualizada_em = ? WHERE id = ? AND status IN ('AUTORIZADA','ENVIADA_SPI','CONSULTANDO')", [motivo, iso(), txId]);
    if (db.getRowsModified() !== 1) { db.run('ROLLBACK'); return; }
    db.run('UPDATE contas SET saldo_reservado = saldo_reservado - ? WHERE id = ?', [r[1] as number, r[0] as number]); // estorna a reserva
    db.run('INSERT INTO outbox (evento, transacao, criado_em) VALUES (?, ?, ?)', ['pix.rejeitado', txId, iso()]);
    db.run('COMMIT');
    stats.rejected++;
    emit({ tipo: 'pix.rejeitado', txId, motivo });
    log('LIQ', lx(`pix #${txId} REJEITADO (${motivo}) · reserva estornada`, `pix #${txId} REJECTED (${motivo}) · hold released`), 'warn');
  } catch (e) { try { db.run('ROLLBACK'); } catch {} log('LIQ', `ROLLBACK · ${(e as Error).message}`, 'err'); }
}

async function handle(q: Queue, m: Msg) {
  await sleep(q.name === Q.liq ? 380 + Math.random() * 200 : 200 + Math.random() * 120);
  const done = (outcome: 'ack' | 'retry' | 'dlq', why = '') => {
    q.unacked = q.unacked.filter((x) => x !== m);
    if (outcome === 'ack') q.acked++;
    else if (outcome === 'dlq') {
      qOf(Q.dlq).ready.push(m);
      emit({ tipo: 'mensagem.dlq', fila: q.name, txId: m.body.txId, motivo: why, tentativas: m.attempts });
      log('BROKER', `nack → ${Q.dlq} · #${m.id} · ${why}`, 'err');
    } else {
      m.attempts++;
      const ttl = 400 * 2 ** (m.attempts - 1);
      m.expiresAt = Date.now() + ttl;
      qOf(Q.retry).ready.push(m);
      emit({ tipo: 'mensagem.retry', fila: q.name, txId: m.body.txId, tentativa: m.attempts });
      log('BROKER', lx(`nack → ${Q.retry} · #${m.id} · tentativa ${m.attempts}/3 · TTL ${ttl} ms (backoff exponencial)`, `nack → ${Q.retry} · #${m.id} · attempt ${m.attempts}/3 · TTL ${ttl} ms (exponential backoff)`), 'warn');
    }
    renderBroker(); renderStats();
  };

  if (!(await verify(m))) return done('dlq', lx('assinatura HMAC inválida', 'invalid HMAC signature'));

  if (q.name === Q.notif) {
    const ok = m.routingKey === 'pix.liquidado';
    emit({ tipo: 'notificacao.enviada', txId: m.body.txId, para: ok ? m.body.destino : m.body.origem, canal: 'push', resultado: ok ? 'credito' : 'nao_concluido' });
    log('NOTIF', ok
      ? lx(`push “dinheiro chegou” para a conta ${m.body.destino} · só depois de LIQUIDADA`, `push “money arrived” to account ${m.body.destino} · only after SETTLED`)
      : lx(`push “Pix não concluído, valor desbloqueado” para a conta ${m.body.origem}`, `push “Pix not completed, funds released” to account ${m.body.origem}`), 'dim');
    return done('ack');
  }

  // pix.liquidacao: reivindica a transação com UPDATE condicional (só um consumidor ganha)
  const { txId, e2e } = m.body;
  db.run("UPDATE transacoes SET status = 'ENVIADA_SPI', atualizada_em = ? WHERE id = ? AND status = 'AUTORIZADA'", [iso(), txId]);
  if (db.getRowsModified() === 0) {
    const st = one('SELECT status FROM transacoes WHERE id = ?', [txId])?.[0];
    log('LIQ', st === 'ENVIADA_SPI' || st === 'CONSULTANDO'
      ? lx(`#${m.id}${m.redelivered ? ' (reentrega)' : ''} · outro consumidor já pegou o pix #${txId}: ack`, `#${m.id}${m.redelivered ? ' (redelivery)' : ''} · another consumer already claimed pix #${txId}: ack`)
      : lx(`#${m.id} · pix #${txId} já ${st}: ack sem reprocessar (idempotente)`, `#${m.id} · pix #${txId} already ${st}: ack without reprocessing (idempotent)`), 'dim');
    return done('ack');
  }
  log('LIQ', lx(`pix #${txId} reivindicado (AUTORIZADA → ENVIADA_SPI) · enviando ao SPI ${e2e}`, `pix #${txId} claimed (AUTHORIZED → SENT_SPI) · sending to SPI ${e2e}`));
  await sleep(150 + Math.random() * 150);

  // resultado desconhecido: o SPI pode ter processado ou não. Nunca reenviar às cegas.
  if (timeouts && Math.random() < 0.5) {
    if (Math.random() < 0.6) spi.set(e2e, 'LIQUIDADO'); // processou, mas a resposta se perdeu
    db.run("UPDATE transacoes SET status = 'CONSULTANDO', atualizada_em = ? WHERE id = ? AND status = 'ENVIADA_SPI'", [iso(), txId]);
    emit({ tipo: 'spi.timeout', txId, e2e });
    log('SPI', lx(`timeout · pix #${txId} com resultado DESCONHECIDO → CONSULTANDO. Não reenviar sem consultar: reenvio às cegas = pagamento em dobro`, `timeout · pix #${txId} result UNKNOWN → QUERYING. Never resend without querying: a blind resend = paying twice`), 'warn');
    return done('ack');
  }
  // recusa com resultado conhecido: volta para AUTORIZADA e tenta de novo pela fila de retry
  if (flaky && Math.random() < 0.6) {
    db.run("UPDATE transacoes SET status = 'AUTORIZADA', atualizada_em = ? WHERE id = ? AND status = 'ENVIADA_SPI'", [iso(), txId]);
    log('SPI', lx(`SPI recusou (indisponível) · resultado conhecido, pode tentar de novo`, `SPI declined (unavailable) · known result, safe to retry`), 'warn');
    return m.attempts >= 3 ? done('dlq', lx('SPI indisponível após 3 tentativas', 'SPI unavailable after 3 attempts')) : done('retry');
  }
  if (Math.random() < 0.04) { spi.set(e2e, 'REJEITADO'); reject(txId, 'CONTA_DESTINO_ENCERRADA'); return done('ack'); }
  spi.set(e2e, 'LIQUIDADO');
  settle(txId);
  done('ack');
}

// consulta de status pelo EndToEndId para quem ficou com resultado desconhecido
let consulting = false;
async function consultor() {
  if (consulting || !db) return;
  const rows = db.exec("SELECT id, end_to_end_id FROM transacoes WHERE status = 'CONSULTANDO' ORDER BY id LIMIT 4")[0]?.values ?? [];
  if (!rows.length) return;
  consulting = true;
  try {
    for (const [id, e2e] of rows) {
      await sleep(120);
      const r = spi.get(e2e as string);
      if (r === 'LIQUIDADO') { log('SPI', lx(`consulta ${e2e} → o SPI liquidou: confirma localmente, sem reenviar`, `query ${e2e} → SPI settled it: confirm locally, no resend`), 'ok'); settle(id as number); }
      else if (r === 'REJEITADO') reject(id as number, 'REJEITADA_NO_SPI');
      else {
        db.run("UPDATE transacoes SET status = 'AUTORIZADA', atualizada_em = ? WHERE id = ? AND status = 'CONSULTANDO'", [iso(), id as number]);
        db.run('INSERT INTO outbox (evento, transacao, criado_em) VALUES (?, ?, ?)', ['pix.autorizado', id as number, iso()]);
        log('SPI', lx(`consulta ${e2e} → o SPI não recebeu: agora sim é seguro reenviar (via outbox)`, `query ${e2e} → SPI never got it: now it is safe to resend (via outbox)`), 'warn');
      }
    }
  } finally { consulting = false; renderStats(); renderBroker(); }
}

// varredura: Pix parados num estado intermediário voltam para o fluxo
function sweeper() {
  if (!db || !brokerUp) return;
  const inFlight = new Set(queues.flatMap((q) => [...q.ready, ...q.unacked].map((m) => m.body.txId)));
  const pend = new Set((db.exec('SELECT transacao FROM outbox WHERE publicado_em IS NULL')[0]?.values ?? []).map((r) => r[0] as number));
  const cutoff = new Date(Date.now() - 8000).toISOString();
  const stuck = db.exec("SELECT id, status FROM transacoes WHERE status IN ('AUTORIZADA','ENVIADA_SPI') AND atualizada_em < ?", [cutoff])[0]?.values ?? [];
  for (const [id, st] of stuck) {
    if (inFlight.has(id as number) || pend.has(id as number)) continue;
    if (st === 'ENVIADA_SPI') db.run("UPDATE transacoes SET status = 'CONSULTANDO', atualizada_em = ? WHERE id = ?", [iso(), id as number]);
    else db.run('INSERT INTO outbox (evento, transacao, criado_em) VALUES (?, ?, ?)', ['pix.autorizado', id as number, iso()]);
    log('SWEEP', lx(`sweeper recuperou o pix #${id} (${st} parado)`, `sweeper recovered pix #${id} (stuck in ${st})`), 'warn');
  }
}

async function replayDlq() {
  const dlq = qOf(Q.dlq);
  const msgs = dlq.ready.splice(0);
  if (!msgs.length) return;
  log('BROKER', lx(`reprocessando ${msgs.length} da DLQ a partir do banco (fonte da verdade)`, `replaying ${msgs.length} from the DLQ using the database (source of truth)`));
  for (const m of msgs) {
    const st = one('SELECT status FROM transacoes WHERE id = ?', [m.body.txId])?.[0];
    if (st !== 'AUTORIZADA') continue;
    db.run('INSERT INTO outbox (evento, transacao, criado_em) VALUES (?, ?, ?)', ['pix.autorizado', m.body.txId, iso()]);
  }
  renderBroker();
}

// ---------- cache de DICT (aba Cache)
async function lookupKey(chave: string) { await resolveKey(chave); renderCache(); }

// ---------- animação: API → exchange → filas
function center(el: Element, box: DOMRect) {
  const r = el.getBoundingClientRect();
  return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
}
async function fly(from: string, to: string, color?: string) {
  if (!root) return;
  const bk = root.querySelector<HTMLElement>('.bk');
  if (!bk || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fe = bk.querySelector(from), te = bk.querySelector(to);
  if (!fe || !te) return;
  const box = bk.getBoundingClientRect();
  const a = center(fe, box), b = center(te, box);
  const dot = document.createElement('i');
  dot.className = 'bk-dot';
  if (color) dot.style.background = color;
  bk.appendChild(dot);
  await gsap.fromTo(dot, { x: a.x, y: a.y }, { x: b.x, y: b.y, duration: 0.32, ease: 'power2.inOut' });
  dot.remove();
}
function flyOutbox() { fly('.bk-producer', '.bk-outbox'); }
async function flyIn(qnames: string[], color?: string) {
  await fly('.bk-outbox', '.bk-exchange', color);
  await Promise.all(qnames.map((n) => fly('.bk-exchange', `[data-q="${n}"] .bk-lane`, color ?? qOf(n).color)));
}

// ---------- renderização
function renderStats() {
  if (!root) return;
  const s = root.querySelector('.en-stats');
  if (!s) return;
  const pend = db ? (one('SELECT COUNT(*) FROM outbox WHERE publicado_em IS NULL')?.[0] as number) : 0;
  const cons = db ? (one("SELECT COUNT(*) FROM transacoes WHERE status = 'CONSULTANDO'")?.[0] as number) : 0;
  s.innerHTML = [
    [stats.sent, tx.sent], [stats.settled, tx.settled], [stats.rejected, tx.rejected], [stats.dup, tx.dupBlocked],
    [stats.limited, tx.limited], [pend, tx.pendingOut], [cons, tx.querying], [qOf(Q.dlq).ready.length, tx.dlq],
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
      `<i class="bk-msg ${m.attempts ? 'retry' : ''} ${m.tampered ? 'bad' : ''} ${m.redelivered ? 'dup' : ''}" title="#${m.id} pix ${m.body.txId}">${m.attempts ? m.attempts : m.redelivered ? '2×' : ''}</i>`).join('') +
      (q.ready.length > 14 ? `<span class="bk-more">+${q.ready.length - 14}</span>` : '');
    el.querySelector('.bk-meta')!.innerHTML = `${q.ready.length} ${t(tx.ready)} · ${q.unacked.length} ${t(tx.unacked)} · ${q.acked} ${t(tx.acked)}`;
    renderCons(q);
  }
  const dlqBtn = root.querySelector<HTMLButtonElement>('[data-act="replay"]');
  if (dlqBtn) dlqBtn.disabled = !qOf(Q.dlq).ready.length;
  const ob = root.querySelector('[data-outbox-n]');
  if (ob && db) ob.textContent = String(one('SELECT COUNT(*) FROM outbox WHERE publicado_em IS NULL')?.[0] ?? 0);
  root.querySelector('.bk')?.classList.toggle('down', !brokerUp);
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
        return `<div class="en-ck"><code>${esc(k)}</code><span>→ ${lx('conta', 'account')} ${v.v} · ${esc(v.label)}</span><i style="--p:${(left / 30000) * 100}%"></i><small>${(left / 1000).toFixed(1)} s</small></div>`;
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
    out.innerHTML = `<p class="en-muted">${docs.length} ${t(tx.docs)} · ${ms} ms${list.length > 30 ? lx(' · 30 mostrados', ' · showing 30') : ''}</p>` +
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
  const ph = `pbkdf2$…${p.length ? lx('(hash da senha digitada)', '(hash of the typed password)') : ''}`;
  let sql: string; let rows: SqlValue[][] = []; let err = '';
  try {
    if (mode === 'vuln') {
      sql = `SELECT id, login, perfil FROM usuarios\nWHERE login = '${u}' AND senha_hash = '${ph}'`;
      rows = db.exec(sql)[0]?.values ?? [];
    } else {
      sql = `SELECT id, login, perfil FROM usuarios\nWHERE login = ? AND senha_hash = ?\n-- ${lx('parâmetros', 'parameters')}: [${JSON.stringify(u)}, "${ph}"]`;
      const st = db.prepare('SELECT id, login, perfil FROM usuarios WHERE login = ? AND senha_hash = ?');
      st.bind([u, ph]);
      while (st.step()) rows.push(st.get());
      st.free();
    }
  } catch (e) { sql = ''; err = (e as Error).message; }
  const ok = rows.length > 0;
  emit({ tipo: ok ? 'seguranca.login_indevido' : 'seguranca.login_negado', modo: mode, input: u });
  log('SEC', `${mode === 'vuln' ? lx('query concatenada', 'concatenated query') : lx('query parametrizada', 'parameterized query')} → ${ok ? lx(`${rows.length} usuário(s) retornado(s)`, `${rows.length} user(s) returned`) : lx('0 linhas', '0 rows')}`, ok ? 'err' : 'ok');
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
  const keyOpt = (sel: number) => cs.map((c) => `<option value="${esc(c.chave)}" ${c.id === sel ? 'selected' : ''}>${esc(c.chave)} · ${esc(c.titular)}</option>`).join('') + `<option value="nao-existe@exemplo.dev">nao-existe@exemplo.dev · ${t(tx.noKey)}</option>`;
  el.innerHTML = `
  <div class="en-panel en-control">
    <div class="en-form">
      <label><span>${t(tx.from)}</span><select data-from>${opt(1)}</select></label>
      <label><span>${t(tx.to)}</span><select data-to>${keyOpt(2)}</select></label>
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
      <label class="en-switch"><input type="checkbox" data-tog="broker" ${brokerUp ? 'checked' : ''}><i></i>${t(tx.brokerUp)}</label>
      <label class="en-switch"><input type="checkbox" data-tog="timeouts" ${timeouts ? 'checked' : ''}><i></i>${t(tx.timeouts)}</label>
      <label class="en-switch"><input type="checkbox" data-tog="flaky" ${flaky ? 'checked' : ''}><i></i>${t(tx.flaky)}</label>
    </div>
  </div>
  <div class="en-stats"></div>
  <div class="en-grid">
    <div class="en-panel bk">
      <div class="bk-col"><div class="bk-node bk-producer"><small class="mono">producer</small>API · POST /pix</div><div class="bk-node bk-outbox"><small class="mono">outbox · relay</small><span><b data-outbox-n>0</b> ${t(tx.outbox)}</span></div></div>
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
        ${[qOf(Q.liq), qOf(Q.notif)].map((q) => `
          <div class="bk-c" data-c="${q.name}" style="--qc:${q.color}">
            <small class="mono">${q.name === Q.liq ? 'settlement worker' : 'notification worker'}</small>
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
      <div class="en-presets">${cs.map((c) => `<button data-bal="${esc(c.chave)}">${t(tx.checkBalance)} · ${esc(c.chave)}</button>`).join('')}<button data-moved class="en-danger">${t(tx.keyMoved)}</button></div>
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
            <li>${t(tx.layerOutbox)}</li><li>${t(tx.layerUnknown)}</li><li>${t(tx.layerIdem)}</li><li>${t(tx.layerHmac)}</li><li>${t(tx.layerRate)}</li><li>${t(tx.layerCheck)}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>`;

  const $ = <E extends Element = HTMLElement>(s: string) => el.querySelector<E>(s)!;
  const form = () => ({
    origem: +$<HTMLSelectElement>('[data-from]').value,
    chave: $<HTMLSelectElement>('[data-to]').value,
    valor: Math.round(parseFloat($<HTMLInputElement>('[data-amount]').value || '0') * 100),
  });

  el.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'send') { const f = form(); postPix(f.origem, f.chave, f.valor); }
    if (act === 'dup') {
      const r = getLastReq();
      if (r) { log('API', lx(`reenviando com a mesma idempotency_key ${r.key.slice(0, 8)}…`, `resending with the same idempotency_key ${r.key.slice(0, 8)}…`)); postPix(r.origem, r.chave, r.valor, { key: r.key }); }
      else { const f = form(); await postPix(f.origem, f.chave, f.valor); const k = getLastReq(); if (k) postPix(k.origem, k.chave, k.valor, { key: k.key }); }
    }
    if (act === 'burst') {
      const all = contas();
      for (let i = 0; i < 40; i++) {
        const o = all[Math.floor(Math.random() * all.length)];
        let d = all[Math.floor(Math.random() * all.length)];
        while (d.id === o.id) d = all[Math.floor(Math.random() * all.length)];
        postPix(o.id, d.chave, Math.round((5 + Math.random() * 400) * 100));
        await sleep(45);
      }
    }
    if (act === 'tamper') { const f = form(); postPix(f.origem, f.chave, f.valor, { tamper: true }); }
    if (act === 'replay') replayDlq();
    if (b.dataset.scale) {
      const q = qOf(b.dataset.qn!);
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
    if (b.dataset.bal) lookupKey(b.dataset.bal);
    if (b.dataset.moved !== undefined) {
      const keys = [...cache.keys()];
      const k = keys[keys.length - 1];
      if (k) { cache.delete(k); log('CACHE', lx(`${k} invalidada: a chave foi portada para outra conta (a próxima consulta vai ao DICT)`, `${k} invalidated: the key was ported to another account (next lookup goes to DICT)`), 'warn'); renderCache(); }
    }
    if (act === 'vuln' || act === 'safe') runLogin(act);
  });
  el.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement;
    if (i.dataset.tog === 'consumer') { consumerOn = i.checked; log('BROKER', consumerOn ? 'consumidores religados: a fila vai drenar' : 'consumidores desligados: as mensagens ficam na fila, nada se perde', consumerOn ? 'ok' : 'warn'); renderBroker(); }
    if (i.dataset.tog === 'flaky') { flaky = i.checked; log('SPI', flaky ? lx('SPI recusando 60% (resultado conhecido): retry pela fila com TTL', 'SPI declining 60% (known result): retry through the TTL queue') : lx('SPI estável', 'SPI stable'), flaky ? 'warn' : 'ok'); }
    if (i.dataset.tog === 'timeouts') { timeouts = i.checked; log('SPI', timeouts ? lx('timeouts ligados: metade dos envios fica com resultado desconhecido', 'timeouts on: half the sends end with an unknown result') : lx('timeouts desligados', 'timeouts off'), timeouts ? 'warn' : 'ok'); }
    if (i.dataset.tog === 'broker') { brokerUp = i.checked; log('BROKER', brokerUp ? lx('broker de volta: a outbox vai drenar', 'broker back: the outbox will drain') : lx('broker FORA DO AR: a API continua aceitando, os eventos ficam na outbox', 'broker DOWN: the API keeps accepting, events wait in the outbox'), brokerUp ? 'ok' : 'err'); renderBroker(); }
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
  if (!events.length) log('SYS', lx('SQLite (WASM) no ar · contas, transações, outbox e razão criados · 2 usuários com senha em PBKDF2', 'SQLite (WASM) up · accounts, transactions, outbox and ledger created · 2 users with PBKDF2 passwords'), 'ok');
}
