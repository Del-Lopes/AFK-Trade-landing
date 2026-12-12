# Landing do Fate Changer: informações e estrutura

> Rota: `traderafk.com/fate-changer`. Objetivo: apresentar o produto e converter em venda.
> Preços e gateway ficam para o fim. Este documento fecha **produto, oferta, público e estrutura**.
> Fatos conferidos no código `Fate Changer PT-BR.c++` (v1.99) em 2026-12-12. Se o código mudou, vale o código.

## 1. Decisão de formato

Landing page como peça principal. A VSL longa fica para depois, só se o tráfego pago pedir.
Dentro da landing, o vídeo do hero é a visão geral (fc05) e cada seção usa o Reel do recurso correspondente.

## 2. O que o produto é (fatos usáveis)

Painel e robô para MetaTrader 5, com indicadores embutidos. Uma instalação, tudo incluído.

| Bloco | O que entrega | Fonte |
|---|---|---|
| Painel de ordens | Compra e venda a mercado, lotes 1/2/3, Stop, Take, break even, panic, fechar por lado/lucro | inputs e botões |
| Atalhos de teclado | ~25 teclas configuráveis (4/6 compra e venda, x fecha tudo, h fecha positivas, b inverte, p pânico) | `Keyboard shortcuts` |
| AutoTrading | Sinal + filtro TDI + filtro de tempos gráficos a favor + stop pelo candle de sinal + alvo em múltiplos do stop (ex.: 1:3) + trailing dinâmico | grupo `AutoTrading` |
| Gestão de risco | Position Sizer (risco em dinheiro por operação), meta do dia, perda máxima do dia, trava de exposição em 2 níveis, corte de perdas, realização de lucro flutuante | `Gestão de Risco`, `Position Sizer` |
| Stops automáticos | Trailing por pontos, trailing no preço médio, break even, trailing barra a barra | `Gerenciamento Automático de Stop` |
| Estratégias de escala | Add por pontos, Add por candle, grid a favor, grid contra (todos **desligados** por padrão) | `Automatic Leverage` |
| 10 indicadores embutidos | Auto SMC (BOS, CHoCH, order blocks), Auto FVG, Big Trades, Delta, Volume Profile, Candle POC, VWAP Bands, TDI, Heiken Ashi, Trendsight | janela Indicadores |

### Linguagem honesta (obrigatória na página)

- **Delta e fluxo:** sem volume real (forex, CFD) os indicadores usam tick volume e o delta é **estimado**. Dizer isso.
- **Grid e Add:** são ferramentas de risco elevado. Mostrar como opcionais e desligadas por padrão, nunca como estratégia de ganho.
- **AutoTrading:** inicia desligado (`_AutoStartOn = false`). O usuário decide.
- **Sem promessa de resultado.** Aviso de risco na página inteira (Meta, Google e CVM restringem).

### Pendências do produto antes de publicar

1. **Licença do SMC.** O `Auto Smart Money Concepts.ex5` é de terceiros, e `FC SMC.mq5` é transcrição de indicador sob CC BY-NC-SA 4.0 (proíbe uso comercial). Confirmar se o produto pode ser vendido com ele. Se não, trocar ou remover antes de anunciar.
2. **Sistema de licença.** O código tem `ValidateLicense` com lista local de contas. Para assinatura (mensal, trimestral, anual), a validade precisa vir de um servidor, não de uma lista no código. Confirmar como a venda vai liberar e expirar contas.
3. **Testes no MT5.** O painel da engrenagem, export e import de setups ainda não foram executados no MT5. Testar antes de gravar a demonstração.
4. **Mercados.** Definir em quais corretoras e ativos foi testado (ouro, índice, forex, cripto) para a seção de compatibilidade.

## 3. Oferta

| Item | Definição |
|---|---|
| Planos | Mensal, trimestral, anual, vitalício |
| Conteúdo | **Todos os planos levam tudo**: EA, 10 indicadores, atualizações |
| Garantia | 7 dias |
| Vitalício | Atualizações incluídas. Pode trocar de conta quantas vezes quiser, mas uma conta substitui a outra (uma ativa por vez) |
| Preço e gateway | Definir por último |

Perguntas abertas da oferta:
- Nos planos de assinatura, a troca de conta também é permitida? (Texto da página precisa dizer.)
- Vitalício inclui suporte e comunidade? Por quanto tempo?
- Existe bônus (aula de configuração, setups prontos, acesso à plataforma Trader AFK)?
- Como pedir o reembolso dos 7 dias (e-mail, WhatsApp, gateway)?
- Assinante que cancela perde o acesso na hora ou no fim do período?

Como todos os planos são iguais, a página se decide por **tempo e custo**: o argumento é "quanto mais tempo, menor o custo por mês" e o vitalício como "pago uma vez". Mostrar o custo mensal equivalente de cada plano (quando houver preço).

## 4. Público: hipóteses e como validar

Ainda não há estudo. Hipóteses a partir do produto:

| Perfil | Dor | O que no produto responde | Risco da mensagem |
|---|---|---|---|
| **A. Trader manual de mini/índice ou ouro** que opera com atalhos | Lentidão para fechar, break even e gestão no manual | Atalhos, painel, position sizer, panic | Público mais qualificado, menor volume |
| **B. Estudante de Smart Money / price action** | Marcar estrutura à mão, FVG e order block demorados | Auto SMC e Auto FVG | Concorrência com cursos e indicadores gratuitos |
| **C. Trader de order flow** | Falta ferramenta de fluxo na plataforma | Big Trades, Delta, Volume Profile, POC, VWAP | Delta estimado sem volume real vai decepcionar quem espera B3 |
| **D. Quem quer automatizar sem programar** | Emoção, falta de tela | AutoTrading com filtros, trailing e alvo 1:3 | Maior apelo de "robô milagroso" e maior risco de anúncio |
| **E. Candidato a mesa proprietária** | Regras de perda diária e drawdown | Meta do dia, perda máxima, trava, position sizer | Fit forte, ligado à seção de mesas da plataforma |

Hipótese de partida: **A + E** como núcleo (controle e disciplina), **B e C** como demonstração de valor, **D** com cautela.

Estudo proposto (sem custo de mídia):
1. **Base própria:** cruzar os alunos e assinantes da Trader AFK por ativo operado e nível. Perguntar no Instagram e no grupo (enquete de 1 pergunta: "Como você opera hoje?").
2. **Mercado:** rodar pesquisa de concorrentes e demanda (EAs e painéis para MT5, YouTube, Reddit, fóruns) para achar lacunas e as palavras que o público usa. Posso executar com a skill de inteligência de mercado.
3. **Teste:** as 5 mensagens (uma por reel) já são cinco ângulos. Postar e medir salvamentos e cliques mostra qual público responde.

## 5. Estrutura proposta da página

1. **Hero.** Promessa de controle e velocidade, vídeo fc05, CTA "Ver planos". Aviso de risco curto sob o CTA.
2. **Para quem é / para quem não é.** Filtra expectativa e protege contra reembolso.
3. **O problema.** Entrar tarde, mover stop, revenge trade, perder tempo marcando gráfico.
4. **Visão do painel.** Captura real do MT5 com marcações.
5. **Recursos em blocos** (um vídeo ou GIF cada):
   - Leitura automática: SMC e FVG (fc01)
   - Fluxo de ordens (fc02), com o aviso do delta estimado
   - Operar pelo teclado (fc03)
   - AutoTrading com filtros e risco (fc04)
   - Gestão de risco: position sizer, meta e perda do dia, trava
6. **Tudo incluído.** Lista dos 10 indicadores + EA + atualizações.
7. **Como começa.** Instalar, ativar a conta, configurar (3 passos). Compatibilidade e VPS.
8. **Prova.** Espaço reservado (depoimentos e uso real). Enquanto não houver, mostrar demonstração em tela e o "porquê" de cada função. Não inventar.
9. **Planos.** Quatro cards com custo mensal equivalente, destaque num deles.
10. **Garantia de 7 dias.**
11. **FAQ.** Licença por conta, troca de conta, corretoras, VPS, delta estimado, iniciante, cancelamento, reembolso.
12. **CTA final + aviso de risco completo.**

Reaproveitar da landing atual: `Button`, `SectionHeader`, `Reveal`, `Backdrop`, tokens do `index.css` e o padrão de FAQ e Pricing.

## 6. Material já existente

- 5 Reels do Fate Changer em `WebApp\video-reels\fatechanger\` (fc01 a fc05, 37 a 43 s cada) e entregues em `WebApp\videos-finais\19` a `23`.
- Carrosséis em `WebApp\instagram-carrosseis\`.
- `VSL.md` (desatualizado: foi escrito antes dos indicadores e do AutoTrading atuais). Guardar para a VSL longa.

## 7. Próximos passos

1. Responder as perguntas abertas das seções 2 e 3.
2. Rodar o estudo de público (seção 4).
3. Fechar o texto (copy) por seção.
4. Montar a página em `/fate-changer`.
5. Preços e gateway.
