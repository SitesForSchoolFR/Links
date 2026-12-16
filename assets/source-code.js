(() => {
  const details = document.querySelector('#source-details');
  const box = document.querySelector('#source-code');
  const status = document.querySelector('#source-status');
  const copy = document.querySelector('#source-copy');
  const select = document.querySelector('#source-select');
  const download = document.querySelector('#source-download');
  const downloadStatus = document.querySelector('#source-download-status');
  if (!details || !box || !status || !copy || !select) return;
  if (download && downloadStatus) download.addEventListener('click', () => {
    downloadStatus.textContent = 'Download iniciado: links-for-me.html. Confira a pasta de downloads do navegador.';
  });
  let request;
  details.addEventListener('toggle', () => {
    if (!details.open || request) return;
    status.textContent = 'Carregando o HTML completo…';
    request = fetch('assets/codigo-catalogo.txt').then(response => {
      if (!response.ok) throw new Error('HTTP');
      return response.text();
    }).then(text => {
      if (!/^\s*<!doctype html/i.test(text)) throw new Error('Não é HTML');
      box.value = text; copy.disabled = false; select.disabled = false;
      status.textContent = 'Código pronto para copiar.';
    }).catch(() => { request = null; status.textContent = 'Não foi possível carregar o código. Feche e abra esta seção para tentar novamente.'; });
  });
  select.addEventListener('click', () => { box.focus(); box.select(); status.textContent = 'Código selecionado. Pressione Ctrl+C.'; });
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard');
      await navigator.clipboard.writeText(box.value); status.textContent = 'HTML completo copiado!';
    } catch (_) { box.focus(); box.select(); status.textContent = 'Código selecionado. Pressione Ctrl+C.'; }
  });
})();
