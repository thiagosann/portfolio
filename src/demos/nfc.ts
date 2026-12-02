// Placa NFC: gera a arte com QR e lê o QR de volta antes de liberar a impressão.
// O payload de Pix segue o padrão BR Code (EMV) com CRC16-CCITT, como no script original em Python.
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import type { Lang } from '../content';

const L = {
  type: { pt: 'Tipo', en: 'Type' }, pix: { pt: 'Pix', en: 'Pix' }, wifi: { pt: 'Wi-Fi', en: 'Wi-Fi' }, review: { pt: 'Avaliação no Google', en: 'Google review' },
  gen: { pt: 'Gerar arte', en: 'Generate art' }, sab: { pt: 'Sabotar o QR', en: 'Sabotage the QR' },
  ok: { pt: 'QR conferido: o que foi lido é igual ao payload. Liberado para impressão.', en: 'QR verified: what was read matches the payload. Cleared for printing.' },
  bad: { pt: 'QR não confere com o payload. Impressão BLOQUEADA.', en: 'QR does not match the payload. Printing BLOCKED.' },
  unread: { pt: 'QR ilegível. Impressão BLOQUEADA.', en: 'QR unreadable. Printing BLOCKED.' },
  payload: { pt: 'Payload', en: 'Payload' },
};

const f = (id: string, v: string) => id + String(v.length).padStart(2, '0') + v;
function crc16(s: string) {
  let crc = 0xffff;
  for (const b of new TextEncoder().encode(s)) {
    crc ^= b << 8;
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
function brcode(key: string, name: string, city: string, amount: string) {
  let p = f('00', '01') + f('26', f('00', 'br.gov.bcb.pix') + f('01', key)) + f('52', '0000') + f('53', '986');
  if (amount && +amount > 0) p += f('54', (+amount).toFixed(2));
  p += f('58', 'BR') + f('59', name.slice(0, 25)) + f('60', city.slice(0, 15)) + f('62', f('05', '***')) + '6304';
  return p + crc16(p);
}
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

export function mount(el: HTMLElement, lang: Lang) {
  const t = (x: { pt: string; en: string }) => x[lang];
  el.innerHTML = `
    <div class="dm-split">
      <form class="dm-form" data-f>
        <label>${t(L.type)}<select name="type"><option value="pix">${t(L.pix)}</option><option value="wifi">${t(L.wifi)}</option><option value="review">${t(L.review)}</option></select></label>
        <div data-pix><label>Chave Pix<input name="key" value="loja@exemplo.dev"></label><label>Nome<input name="name" value="Padaria do Sertao"></label><label>Cidade<input name="city" value="Crateus"></label><label>Valor (opcional)<input name="amount" inputmode="decimal" placeholder="0,00"></label></div>
        <div data-wifi hidden><label>Rede<input name="ssid" value="Padaria_Clientes"></label><label>Senha<input name="pass" value="paocomcafe2026"></label></div>
        <div data-review hidden><label>Link<input name="url" value="https://g.page/r/exemplo/review"></label></div>
        <div class="dm-row"><button class="btn btn-primary btn-small" type="submit">${t(L.gen)}</button><button class="btn btn-small en-danger" type="button" data-sab>${t(L.sab)}</button></div>
      </form>
      <div class="nfc-out"><canvas width="600" height="840" class="nfc-art"></canvas><p class="dm-verdict" data-v></p><details><summary class="mono">${t(L.payload)}</summary><pre class="dm-pre" data-p></pre></details></div>
    </div>`;
  const form = el.querySelector<HTMLFormElement>('[data-f]')!;
  const cv = el.querySelector<HTMLCanvasElement>('.nfc-art')!;
  const ctx = cv.getContext('2d')!;
  const v = el.querySelector<HTMLElement>('[data-v]')!;
  let payload = '';

  const sync = () => { const ty = (form.type as unknown as HTMLSelectElement).value; for (const k of ['pix', 'wifi', 'review']) el.querySelector<HTMLElement>(`[data-${k}]`)!.hidden = k !== ty; };
  form.type.addEventListener('change', () => { sync(); gen(); });

  async function gen() {
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const ty = d.type;
    payload = ty === 'pix' ? brcode(d.key, norm(d.name), norm(d.city), d.amount.replace(',', '.'))
      : ty === 'wifi' ? `WIFI:T:WPA;S:${d.ssid};P:${d.pass};;` : d.url;
    const title = ty === 'pix' ? 'PAGUE COM PIX' : ty === 'wifi' ? 'WI-FI GRÁTIS' : 'AVALIE A GENTE';
    const sub = ty === 'pix' ? d.name : ty === 'wifi' ? `rede ${d.ssid}` : 'no Google · aproxime ou escaneie';
    const color = ty === 'pix' ? '#32bcad' : ty === 'wifi' ? '#7aa2ff' : '#ffb547';
    // placa
    ctx.fillStyle = '#0d0f14'; ctx.fillRect(0, 0, 600, 840);
    ctx.fillStyle = '#16181f'; ctx.beginPath(); ctx.roundRect(30, 30, 540, 780, 40); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = color; ctx.font = '64px Anton, Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(title, 300, 140);
    ctx.fillStyle = '#c4c9d4'; ctx.font = '26px "Inter Variable", sans-serif'; ctx.fillText(sub, 300, 186);
    const q = document.createElement('canvas');
    await QRCode.toCanvas(q, payload, { width: 400, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#0d0f14', light: '#ffffff' } });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(90, 230, 420, 420, 18); ctx.fill();
    ctx.drawImage(q, 100, 240, 400, 400);
    ctx.fillStyle = '#8c93a3'; ctx.font = '22px "JetBrains Mono Variable", monospace'; ctx.fillText('))) aproxime o celular · NFC', 300, 720);
    ctx.fillText('bravo home', 300, 770);
    el.querySelector('[data-p]')!.textContent = payload;
    verify();
  }
  function verify() {
    // lê o QR de volta da própria arte, como o OpenCV fazia antes de mandar imprimir
    const img = ctx.getImageData(90, 230, 420, 420);
    const r = jsQR(img.data, img.width, img.height);
    const ok = r?.data === payload;
    v.className = `dm-verdict ${ok ? 'good' : 'bad'}`;
    v.textContent = !r ? t(L.unread) : ok ? t(L.ok) : t(L.bad);
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); gen(); });
  el.querySelector('[data-sab]')!.addEventListener('click', () => {
    ctx.fillStyle = '#0d0f14';
    for (let i = 0; i < 9; i++) ctx.fillRect(130 + Math.random() * 280, 270 + Math.random() * 280, 64, 64);
    verify();
  });
  sync(); gen();
}
