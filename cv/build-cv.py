# Gera public/cv-thiago-santana-{pt,en}.pdf a partir de cv/curriculo-mestre-v2.md
import re, html, subprocess, os, sys
src = open('cv/curriculo-mestre-v2.md', encoding='utf-8').read()
parts = {'en': src.split('## VERSÃO EM INGLÊS')[1].split('\n---')[0], 'pt': src.split('## VERSÃO EM PORTUGUÊS')[1]}

def inline(s):
    s = html.escape(s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = s.replace('; confirmar)', ')')
    return s

def render(md):
    out, in_list = [], False
    lines = [l for l in md.strip().split('\n')]
    name = lines[0].strip('* '); title = lines[1]; contact = lines[2]
    out.append(f'<header><h1>{inline(name)}</h1><p class="t">{inline(title)}</p><p class="c">{inline(contact)}</p></header>')
    for l in lines[3:]:
        if not l.strip():
            if in_list: out.append('</ul>'); in_list = False
            continue
        if l.startswith('### '):
            if in_list: out.append('</ul>'); in_list = False
            out.append(f'<h2>{inline(l[4:])}</h2>')
        elif l.startswith('- '):
            if not in_list: out.append('<ul>'); in_list = True
            out.append(f'<li>{inline(l[2:])}</li>')
        else:
            if in_list: out.append('</ul>'); in_list = False
            cls = 'job' if l.startswith('**') and '·' in l else ''
            out.append(f'<p class="{cls}">{inline(l)}</p>')
    if in_list: out.append('</ul>')
    return '\n'.join(out)

css = '''
@page { size: A4; margin: 14mm 15mm; }
body { font: 9.6pt/1.42 "Inter", "Helvetica Neue", Arial, sans-serif; color: #15171c; margin: 0; }
header { border-bottom: 2px solid #15171c; padding-bottom: 8px; margin-bottom: 6px; }
h1 { font-size: 22pt; letter-spacing: -0.02em; margin: 0; }
.t { margin: 2px 0 0; font-weight: 600; color: #0b7a66; }
.c { margin: 3px 0 0; color: #555; font-size: 8.8pt; }
h2 { font-size: 10pt; text-transform: uppercase; letter-spacing: .08em; color: #0b7a66; margin: 12px 0 4px; border-bottom: 1px solid #dde1e6; padding-bottom: 2px; }
p { margin: 4px 0; }
p.job { margin-top: 9px; }
ul { margin: 2px 0 4px; padding-left: 15px; }
li { margin: 1.5px 0; }
b { font-weight: 650; }
'''
os.makedirs('public', exist_ok=True)
for lang, md in parts.items():
    doc = f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><style>{css}</style><body>{render(md)}</body></html>'
    p = f'cv/cv-{lang}.html'; open(p, 'w', encoding='utf-8').write(doc)
js = '''
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  for (const l of ['pt','en']) { await p.goto('file://' + process.cwd() + '/cv/cv-' + l + '.html'); await p.pdf({ path: 'public/cv-thiago-santana-' + l + '.pdf', format: 'A4', preferCSSPageSize: true, printBackground: true }); }
  await b.close(); })();
'''
open('/tmp/claude-0/-home-user/5cbc1b7b-1209-5561-bf98-786d4c2ad344/scratchpad/pdf.cjs','w').write(js)
subprocess.run(['node', '/tmp/claude-0/-home-user/5cbc1b7b-1209-5561-bf98-786d4c2ad344/scratchpad/pdf.cjs'], check=True)
print('ok')
