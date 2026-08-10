# Tempo Perdido — site da banda

## Ideia central

Um hub de divulgação estilo "linktree", não um site institucional. Página única,
sem navegação tradicional, feita pra ser aberta a partir do bio do Instagram/WhatsApp:
apresentação rápida da banda + prova social (fotos e vídeos ao vivo) + os links que
importam (Instagram, YouTube, Drive, WhatsApp), nessa ordem de prioridade. Tudo em
preto puro com um único accent dourado-oliva (`#96896d`), reaproveitando a identidade
visual real da banda (logo com palheta + brilho no wordmark).

O objetivo não é parecer um site profissional genérico — é parecer a própria banda:
sóbrio, com atitude, sem efeitos gratuitos. Mobile-first de verdade, porque a
esmagadora maioria do tráfego vem de um link tocado no celular.

## Stack

React + Vite, `styled-components`. Sem CSS externo, sem UI kit, sem ícones de
biblioteca — todo SVG (ícones, logo-palheta) é desenhado à mão em componente.
Poucas dependências de propósito: o site precisa carregar rápido em 4G.

## Estrutura

- `src/content/site.js` — **única fonte de verdade** de conteúdo: links, textos,
  imagens (importadas como módulo), vídeos, integrantes. Qualquer texto/dado que
  mude no futuro deve mudar aqui, não espalhado pelos componentes.
- `src/components/` — uma seção por arquivo (`Hero`, `About`, `Gallery`, `Links`,
  `Footer`, `Header`), mais componentes compartilhados (`LazyImage`, `Pick`,
  `Eyebrow`, `Icons`, `PhotoCarousel`, `VideoCard`).
- `src/styles/cornerCut.js` — o corte diagonal no canto dos cards. É o motivo
  visual repetido do site (ecoa a ponta da palheta do logo) — reaproveitar em
  qualquer card novo, não inventar outro tratamento de canto.
- `src/hooks/useInView.js` — scroll-reveal (dispara uma vez, fica true).
  `src/hooks/useParallax.js` — parallax do fundo do Hero, só ativo em telas com
  hover/mouse de verdade (evita brigar com o redimensionamento da barra de
  endereço do navegador em mobile).

## Convenções que importam

- Imagens reais ficam em `src/assets/images/` (processadas pelo Vite, hash no
  build). A pasta `assets/` na raiz guarda os originais brutos, sem otimização,
  e está no `.gitignore` — nunca importar direto dali.
- Nunca animar `transform` estático (ex: centralização via `translateX(-50%)`)
  no mesmo elemento que recebe uma `animation` que também mexe em `transform` —
  a animação substitui o valor inteiro, não soma. Se precisar centralizar um
  elemento que também vai ganhar uma animação de entrada, usar
  `left:0; right:0; margin:0 auto` em vez de transform.
- `LazyImage` cobre o caso de imagem já vir do cache do navegador (checa
  `img.complete` no mount, não confia só no evento `onLoad`).
- Placeholders pendentes ficam marcados com `PLACEHOLDER` em `content/site.js`.

## Comandos

```
npm run dev      # servidor local
npm run build    # build de produção (dist/)
```

Deploy: Render (static site), `frontend-banda.onrender.com`, atrás de Cloudflare.
