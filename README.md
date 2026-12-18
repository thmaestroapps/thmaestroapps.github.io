# thmaestroapps.github.io — site da TH Maestro Apps

Site estático publicado pelo GitHub Pages direto da branch `main` (cada push vai ao ar em ~1 minuto).

## Endereço

- Site oficial: `https://thmaestroapps.github.io` (organização `thmaestroapps`, desde 12/12/2026).
- O endereço antigo `https://thyghu.github.io` foi desativado em 15/12/2026, sem redirecionamento. Lojas, vídeos, redes e o app Android (a partir da 2.2.8) já apontam para o endereço novo.
- O contador de visitas continua sendo a conta `thyghu.goatcounter.com` (é só o nome da conta no GoatCounter).

## Páginas (reformulado em 16/12/2026)

| Caminho | O que é |
|---|---|
| `/` (`index.html`) | Página inicial da TH Maestro Apps: apresenta os apps (Show do Galardão, Show da Contradição, Lista de Compras) |
| `/show-do-galardao/` | Página do Show do Galardão (era a inicial): abertura, 8 quadros, vídeo, "Escolha a sua versão" |
| `/show-do-galardao/android/` | Download do Android (abre o Google Play) + anúncio da versão Windows |
| `/show-do-galardao/windows/` | Download do Windows (abre a Microsoft Store) + QR do Android |
| `/show-do-galardao/android-windows/` | Manda para `android/` ou `windows/` conforme o aparelho (links de anúncio) |
| `/show-da-contradicao/` | Página do Show da Contradição (tema tempestade e fogo; sem vídeo por enquanto; link da Play a conferir quando publicar) |
| `/termos/` | Termos gerais da TH Maestro Apps (valem para todos os produtos, sem citar nenhum pelo nome) |
| `/android/`, `/windows/`, `/android-windows/` | Só redirecionam para os endereços novos dentro de `/show-do-galardao/`, mantendo `?cid=` e `#` (links antigos de anúncios, vídeos e apps já instalados) |

`css/site.css` e `js/site.js` servem todas as páginas com o cabeçalho comum. `css/home.css` + `js/home.js` = tema da TH Maestro Apps (palco preto e dourado, notas), usado na inicial e nos termos (desde 17/12/2026; a Contradição não baixa mais: o botão laranja foi para o `site.css`), e cartões dos apps
e botão laranja; `css/contradicao.css` + `js/contradicao.js` = nuvens, relâmpagos, fogo e brasas do Contradição (o fogo e as brasas são um canvas com as mesmas contas do `StormBackdrop.kt` do jogo, desde 18/12/2026: para mudar, mudar lá também).
As páginas `android/` e `windows/` do Galardão têm CSS e JS próprios embutidos. Imagens dos apps em `img/apps/`,
prints do Contradição em `img/contradicao/` (gerados dos prints de loja do repositório do jogo).

## Selo "100% gratuito" (desde 03/12/2026)

- **Inicial:** um selo só, para as duas versões, na abertura (`.selo-free`: carimbo "100% GRATUITO" + "Livre de anúncios",
  "Sem compras no jogo", "Joga sem internet" + "No Android e no Windows"). Pílula a partir de 700 px, quadro entre
  400 e 700 px, uma coluna abaixo de 400 px. Em "Escolha a sua versão", o Android vem primeiro e cada quadro tem o
  carimbo "GRÁTIS / SEM ANÚNCIOS" no canto (`.carimbo-card`); as linhas dos quadros não repetem o que o selo já diz.
- **`/android/` e `/windows/`:** versão compacta do mesmo selo entre o apresentador e os quadros (CSS embutido).
- Textos seguem a regra do plano: "100% gratuito e sem anúncios"; nunca preço, "sem fins lucrativos" ou "grátis para sempre".

## Comportamentos da página inicial (js/site.js)

- **Modo "cenas" (computador, tela a partir de 1000×500):** a rolagem encaixa uma seção por vez (cada volta da roda,
  seta ou Page Up/Down = uma seção; o rodapé é a última parada). Ao chegar, a seção se monta sozinha (peças com
  `.monta` entram em sequência; os atrasos ficam no objeto `CENAS`); ao sair, desmonta. Cada seção tem a altura exata
  da tela abaixo do cabeçalho; `encaixar()` mede o conteúdo de verdade, reduz (`--fit`) se não couber e o põe no MEIO
  dessa área (`--centro`; o `--dy` é das peças que entram). Se alguma seção ficaria menor que 60% (`FIT_MIN`), a página
  volta para a rolagem normal. Liga nas páginas com abertura (`temCenas`).
- **Telas largas e baixas (18/12/2026):** de 1000 px de largura, até 860 px de altura e proporção a partir de 3:2, a
  abertura fica em duas colunas (`.hero-a` nome e apresentador, `.hero-b` texto, botões e selos; fora disso os dois
  grupos são `display: contents` e tudo segue empilhado) e, na Contradição, o cartão de download fica deitado.
- **Celular, telas baixas ou "reduzir animações":** rolagem normal; os blocos aparecem ao entrar na tela e se
  desfazem ao subir (`revelar`).
- **Barra de progresso do topo:** enche até a seção "Escolha a sua versão" (`fimVersoes`).
- **Grifo no menu:** marca o item da seção que está na tela (`marcarMenu`).
- **Chegada em "Escolha a sua versão":** cartões brilham e os selos das lojas pulam (`.version.chegou`).
- **Estrelas:** todas cintilam; estrela cadente de vez em quando, sempre da borda esquerda caindo para a direita.
- **Modo leve** (aparelho com até 4 núcleos ou 4 GB): metade das estrelas, sem estrela cadente e sem a aurora do fundo.

## Celular: fundo e desempenho

- **Fundo parado** (céu, sol, grade, estrelas): `.sky` tem altura fixa `100lvh` e fica preso **embaixo** (navegadores
  com a barra de endereço em cima: Chrome, Firefox, Brave). Para Samsung Internet e Safari do iPhone (barra embaixo),
  o JS põe `.barra-embaixo` e ele fica preso no topo. Não prender nos dois lados: estica céu/sol quando a barra some.
- **Sem efeito elástico** no começo/fim da página (`overscroll-behavior-y:none`): ele puxava o horizonte.
  Efeito colateral: sem "puxar para recarregar" no Android.
- **Desempenho:** animar só `opacity` e `transform`. Nada de animar sombras, filtros ou recortes grandes (travava o
  celular no fim da página). No toque (`pointer:coarse`) a aurora do fundo fica parada e os aparelhos não inclinam em 3D.

## Fonte, imagens e SEO (otimização de 12/12/2026)

- **Fonte:** Roboto servida pelo próprio site (`fonts/roboto-latin.woff2`, fonte variável 400–900, só o subconjunto latino,
  licença OFL), com `preload` e `@font-face` embutido no `<head>` de cada página. Nada de Google Fonts: ele travava o
  primeiro desenho da página por ~1 s.
- **Imagens responsivas:** cada tela do jogo tem uma versão menor para o celular (`win_*-640`, `tab_*-480`, `and_*-270`),
  e também o título (`titulo-640`) e a capa do vídeo (`video_capa-480`), escolhidas pelo `srcset`. Ao trocar uma tela,
  regerar a versão menor também. O título carrega com `fetchpriority="high"` (é o maior elemento da abertura).
- **Ícones:** todas as páginas usam os de `img/` (sem cópias em `/android` e `/windows`). Os PNG já estão no menor tamanho
  sem perda; reduzir para paleta deixou o logo granulado, então não fazer.
- **SEO:** a inicial tem `twitter:card` e dados estruturados (organização, site e os dois apps, grátis, com os links das
  lojas). Sem nota/avaliação nos dados estruturados: o Google só aceita nota real.
  `/android` e `/windows` são `noindex` (abrem a loja sozinhas; servem para anúncios e links) e ficam **fora** do `sitemap.xml`.
  `/termos/` também é `noindex` e fica fora do sitemap (18/12/2026): continua no ar pelo link (as lojas só exigem que abra), mas não aparece na busca.
- **Sem pulo ao carregar (`/android` e `/windows`):** um script curto logo depois dos quadros (`mostra-cedo`) já mostra o
  quadro certo do aparelho (e o QR no `/windows`) antes do primeiro desenho; o script do fim repete sem efeito. Ao mudar
  a detecção de aparelho no script do fim, mudar ali também.
- **Medir:** Lighthouse (`npx lighthouse`). Neste PC o Kaspersky injeta um script em toda página; medir com
  `--blocked-url-patterns="*kaspersky-labs.com*"`. O `/android` no perfil de celular abre o Google Play sozinho, então
  medir com `--preset=desktop`.

## Temas (16/12/2026)

- **Inicial (TH Maestro Apps):** tema próprio, tirado do logo do maestro: palco preto e dourado, cortinas vinho nas
  laterais, holofote que balança, pauta musical que se desenha e ondula, notas subindo (`js/home.js`) e o rastro da
  batuta atrás do logo. Títulos em letra serifada; botões dourados foscos, sem o degrau 3D do Galardão. Nada do céu,
  sol, grade e rosa do Galardão aqui.
- **Show do Galardão:** o tema de sempre (céu, sol, grade, rosa e azul).
- **Show da Contradição:** tempestade e fogo, como o menu do jogo (laranja; nada de azul do Galardão).
- Mesmas regras de desempenho nas três: só `opacity`/`transform` animados, nenhum filtro ou desfoque animado,
  vidro (`backdrop-filter`) fora; no toque e no modo leve os efeitos grandes param. Lighthouse local (16/12/2026),
  celular: inicial 100, Contradição 98, Galardão 98 de desempenho; 100 de acessibilidade e SEO nas três
  (boas práticas fica 81 só por ser `http` local).

## Prévias de link (WhatsApp etc.)

Imagens 1200×630 em `img/`: `og-thmaestro.jpg` (inicial e termos), `og.jpg` (Show do Galardão), `og-android.jpg`,
`og-windows.jpg`, `og-contradicao.jpg`.
O WhatsApp guarda a prévia por um tempo; para ver uma imagem nova logo, compartilhar o link com `?v=2`.

## Como testar localmente

Servir a pasta (ex.: `python -m http.server 8765`) e abrir `http://localhost:8765/`. Testar no computador (1366×768,
1920×1080) e no celular (375 e 320 de largura): sem rolagem lateral e cada seção inteira na tela.
O aviso de "recurso bloqueado" do contador de visitas (GoatCounter) em navegadores com bloqueador não é erro do site.
