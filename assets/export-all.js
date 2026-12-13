// Exporta o catálogo inteiro atualmente disponível, independentemente de filtros e páginas abertas.
(() => {
  const copy = document.querySelector('#export-all-copy');
  const download = document.querySelector('#export-all-download');
  const status = document.querySelector('#export-all-status');
  if (!copy || !download || !status) return;
  // Cria o texto em cada clique, sem arquivo pré-gerado que possa ficar desatualizado.
  function serializeCollections() {
    return groups.map(group => `${group.name}\n\n${group.urls.join('\n')}`).join('\n\n') + '\n';
  }
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard');
      await navigator.clipboard.writeText(serializeCollections());
      status.textContent = 'Todos os links foram copiados.';
    } catch (_) {
      status.textContent = 'Não foi possível copiar. Verifique a permissão de acesso à área de transferência do navegador.';
    }
  });
  download.addEventListener('click', () => {
    let objectUrl;
    try {
      const file = new Blob([serializeCollections()], {type: 'text/plain;charset=utf-8'});
      objectUrl = URL.createObjectURL(file);
      const anchor = document.createElement('a');
      anchor.href = objectUrl; anchor.download = 'all-links-by-collection.txt';
      document.body.append(anchor); anchor.click(); anchor.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      status.textContent = 'O arquivo com todos os links foi preparado.';
    } catch (_) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      status.textContent = 'Não foi possível criar o arquivo neste navegador.';
    }
  });
})();
