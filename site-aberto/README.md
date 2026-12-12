# Links for me — versão aberta

Esta versão abre diretamente no catálogo, sem disfarce. Contém o catálogo publicado no momento da entrega; atualizações posteriores do site original não são sincronizadas automaticamente.

## Arquivo único

Abra `links-for-me-completo.html` no Bloco de Notas, VS Code ou outro editor. Contém HTML, CSS, JavaScript e catálogo no próprio arquivo; salve como `.html` em UTF-8. Para visualizar, abra-o no navegador. Para publicar, envie esse arquivo a uma hospedagem estática como GitHub Pages (pode renomeá-lo para `index.html`).

## Código separado

A pasta `site-aberto/` contém `index.html`, `style.css`, `app.js`, `links.js` e `unblockers.js`. Envie todos juntos, mantendo os nomes. Para testar, abra `index.html` ou use um servidor estático. Não inclua arquivos de outras versões.

## Google Sites e CDN

Publique primeiro em uma hospedagem que sirva HTML como página e permita incorporação em iframe. No Google Sites, use **Inserir → Incorporar → Por URL** e cole a URL HTTPS pública da página; ajuste o tamanho do bloco e publique seu Google Site. O código HTML completo pode exceder limites do editor ou ser bloqueado pela sanitização: a incorporação por URL é mais confiável. O jsDelivr é apropriado para servir CSS e JS, mas pode entregar HTML com tipo de conteúdo que não funciona como página incorporada; não dependa dele como hospedagem da página HTML. GitHub Pages é uma opção para a página.

O botão Aleatório abre um dos links atualmente correspondentes ao filtro e à busca, em uma nova aba. Navegadores controlam se a nova aba fica em segundo plano, e bloqueadores ou o sandbox do Google Sites podem impedi-la. Favoritos são locais ao navegador; copiar requer permissão e normalmente HTTPS; abertura em HTTP pode ser afetada por políticas do navegador. Busca cobre todo o catálogo, mas Ctrl+F só encontra links já carregados. Nenhum link foi verificado.

## Contagem e exportação

O contador mostra URLs únicas disponíveis para exibição e, separadamente, a soma de URLs nas coleções. Se uma URL aparecer em duas coleções, conta uma vez no primeiro número e duas vezes no segundo. A comparação normaliza o endereço como o navegador (por exemplo, adiciona `/` à raiz); `http` e `https` são considerados distintos, assim como caminhos e parâmetros diferentes. Ela não verifica se os sites funcionam. URLs ocultadas pelas regras já existentes não entram na contagem. A cópia e o download de uma coleção respeitam a busca e o filtro atuais e preservam o protocolo de cada endereço.

Para atualizar o arquivo único após editar a versão separada, execute `node scripts/build-site-aberto.cjs` na raiz do projeto. O ZIP de distribuição precisa ser recriado em seguida.
