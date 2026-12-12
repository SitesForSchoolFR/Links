# Culling na coleção

O site usa `content-visibility: auto` com `contain-intrinsic-size`, pois mantém os cartões e seus controles no DOM: anotações, checkboxes, scroll interno e vídeos não são desmontados ao sair da tela. A paginação existente continua criando links somente ao abrir uma coleção e em blocos de 50; por isso Ctrl+F só encontra links já carregados (a busca do site pesquisa todo o catálogo). Cartões carregados continuam acessíveis ao navegador e ao Ctrl+F. A indexação depende também de execução de JavaScript pelo mecanismo de busca.

Um `IntersectionObserver` com margem padrão de 200 px em cima e embaixo conta cartões próximos à viewport. Configure `window.CULLING_OVERSCAN_PX` antes de carregar `assets/app.js`. Essa margem controla **a medição**, não os limiares internos de renderização de `content-visibility`, que são definidos pelo navegador. O contador é de cartões próximos / cartões no DOM, não uma medição exata de quadros pintados. Sem suporte a `content-visibility` ou `IntersectionObserver`, o conteúdo permanece visível e utilizável.

## Exemplos copiáveis

- [Vanilla HTML, CSS e JS](culling-vanilla.html): abra o arquivo no navegador.
- [Componente React + TanStack Virtual](CullingVirtualizado.jsx): instale `react`, `react-dom` e `@tanstack/react-virtual` em um projeto React e importe o componente. A variante usa overscan de quatro itens e mantém texto e checkbox no estado do componente. Virtualização desmonta itens: Ctrl+F e leitores de tela não alcançam todos os itens, e foco, scroll interno e vídeo exigem armazenamento/restauração adicionais. Por isso ela **não** é usada na coleção do site.

## Teste

No DevTools, abra **Rendering → Paint flashing**, role e confirme que cartões distantes deixam de ser pintados. Observe o contador de proximidade, expanda uma coleção e role para fora e de volta: estado e posição interna devem permanecer. Teste teclado, Ctrl+F em links carregados, busca do site e navegador sem suporte; mudanças na quantidade próxima não provam, por si só, que houve pintura ou ausência dela.
