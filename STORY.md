# Site-portfólio 3D: storytelling e decisões

## Ideia central
"Do sertão ao core banking": o visitante atravessa a trajetória do Thiago como uma câmera viajando por um único mundo 3D. A rolagem move a câmera; cada capítulo é um lugar.

## Capítulos
| # | Capítulo | Cena 3D | Conteúdo |
|---|---|---|---|
| 0 | Prólogo: Crateús, CE | Sertão low-poly ao entardecer, uma luz acesa numa casa | Nome, frase, foto |
| 1 | Origem (2018–2023) | Computador solitário, linhas de luz saindo da tela | Estágio no hospital, UFC, suporte |
| 2 | A escala (FitBank) | Rede vira globo com pulsos de Pix | 2M/hora (~550/s), Dev Lead |
| 3 | A travessia (BTG/PAN) | Duas plataformas e uma ponte; 130 mil partículas atravessam | 130.000 migrados · 0 perdidos; incidente achado em ~15 min |
| 4 | O retorno (Bravo Home) | Cidade acende prédio a prédio (cada um é um cliente); drones = agentes | Sistema das lojas, Hélio, PILA, 13 sites |
| 5 | Sala de máquinas | Câmera entra num servidor | Simulador de Pix interativo (já existe) |
| 6 | A planta | Mundo vira wireframe com camadas | 10 fundamentos com prova |
| 7 | Próximo capítulo | Câmera sobe ao céu, rede cobre o planeta | Contato, CV |

Botão fixo "Pular a história" → visão de currículo rápido.

## Dinamismo no site inteiro (pedido em 02/12)
Regra: nenhuma tela parada. Todo trecho tem algo se mexendo, reagindo ao scroll ou ao mouse.

- **Fundo 3D vivo o tempo todo:** o mundo nunca congela (vento no sertão, pulsos no globo, partículas na ponte, luzes piscando na cidade).
- **Texto entrando com movimento:** títulos letra por letra ou linha por linha, números contando, palavras-chave trocando (ex.: "sistemas que não podem parar / que não podem perder dado / que aguentam 2M/h").
- **Palavras gigantes de fundo** deslizando com o scroll em cada capítulo (estilo O Lincinho: PIX, PAN→BTG, CRATEÚS…).
- **Fitas cruzadas (marquee)** entre capítulos com os números e a stack.
- **Transições entre capítulos:** wipe de cor, mudança de luz e névoa da cena, câmera fazendo curva.
- **Cursor customizado** com anel que cresce em links; botões magnéticos.
- **Hover que reage:** cards com tilt 3D e brilho seguindo o mouse; prédios da cidade acendendo ao passar.
- **Micro-animações de dados:** contadores ao vivo, gráficos que se desenham, logs rolando na sala de máquinas.
- **Galeria de sites** em scroll horizontal com cards inclinados (polaroids), entrando em sequência.
- **Barra de progresso** da história e indicador de capítulo (01/07).
- **Tela de boot** ("conectando ao SPI… sistema no ar") na primeira visita.
- **Sempre respeitar "reduzir movimento"** e manter 60 fps; no celular, versão mais leve.

## Personalidade (pedido em 02/12)
- O site está sem personalidade. Fonte: briefing gerado pelo Gemini (onde estão os dados pessoais e de personalidade do Thiago), com o prompt passado na conversa.
- Usar para: texto de cada capítulo na voz dele (PT/EN), detalhes visuais e sonoros, easter eggs, viradas de chave da história.
- Itens marcados "(dedução)" no briefing: confirmar com o Thiago antes de usar. Nada de dado sensível.
- [ ] Briefing de personalidade recebido

## Áudio
- Desligado por padrão, botão 🔊.
- Sound design gerado em código (Web Audio): ambiente por capítulo + "tic" a cada Pix. Sem música de fundo.
- "Ouça meu pitch de 60 s" com a voz do Thiago (EN prioridade, PT também).

## Material pendente do Thiago
- [ ] Pode contar a origem publicamente (Crateús, hospital, suporte)?
- [ ] Tom: cinematográfico e curto, ou mais técnico?
- [ ] Fotos: retrato, trabalhando, num cliente/Crateús, foto de Crateús (referência)
- [ ] Áudio do pitch (EN e PT)

## Ordem de produção
1. Protótipo dos capítulos 2 e 3 (validar a sensação da câmera)
2. Todos os capítulos + dinamismo + "Pular a história"
3. Fotos e áudio
4. Celular, performance, deploy no mesmo endereço (thiago-santana.vercel.app)

## Demo embutida em TODO projeto (pedido em 02/12)
Regra: todo projeto tem um "Testar aqui" dentro do próprio card. Projeto que está no ar entra ao vivo; projeto local ou privado ganha uma demo interativa feita para o site, com dados fictícios e um selo "demo · réplica com dados fictícios" (honesto com o recrutador).

| Projeto | Tipo de demo | Como |
|---|---|---|
| Agenda Society | ao vivo | iframe do site em moldura de celular (permite embutir) |
| Hélio (CRM solar) | ao vivo | iframe do mapa (permite embutir) |
| Ficha Capilar | ao vivo | iframe (permite embutir) |
| Sites da galeria | ao vivo | iframe em moldura de navegador ao clicar no card |
| PILA | réplica | o site bloqueia iframe (X-Frame-Options: DENY). Opção A: liberar o embed no PILA só para o domínio do portfólio. Opção B: mini-PILA no card (solta fotos → PDF no navegador) |
| Forja (petições) | réplica | site com login e bloqueio de iframe; formulário curto → petição gerada na hora a partir de modelo, dados fictícios |
| Sistema das lojas de motos | réplica | mini-PDV: cadastra moto, vende em parcelas, gera recibo/contrato em PDF e cronograma de promissórias |
| VILAO | réplica | mini-HUD: missões do dia com XP e sequência, planejamento da semana, briefing das 7h30 |
| ClipForge | réplica | transcrição de exemplo numa linha do tempo; a "IA" pontua os trechos e corta os melhores momentos em formato vertical |
| Bravo AI Ops | réplica | pedido em linguagem natural → agentes passando o bastão por arquivos → rascunho esperando aprovação |
| Placas NFC | real | gera a arte com QR (Pix/Wi-Fi) no navegador e lê o QR de volta para validar antes de "imprimir" |
| Automação de loja | réplica | planta da loja com 8 dispositivos e 4 rotinas para ligar/desligar |
| Sala de máquinas | real | já existe (broker, SQL, NoSQL, cache, segurança) |

Técnica: cada demo é um módulo separado carregado só quando o card aparece na tela (não pesa o site). Iframes carregam só no clique.
