// Helpful browser-only utilities. The snapshot tool never proxies requests or preserves active page code.
(() => {
  const MAX_HTML_CHARS = 1_500_000;
  const messages = {
    'en-US': {
      cleanEmpty: 'Paste at least one URL to clean.',
      cleanResult: 'Found {count} unique URLs; removed {duplicates} duplicates and skipped {invalid} invalid URLs.',
      copyDone: 'Copied {count} URLs.',
      copyFailed: 'Could not copy automatically. Select the output and copy it manually.',
      fetchInvalid: 'Enter a public HTTP(S) URL. Local addresses and special networks are blocked.',
      fetching: 'Fetching the page directly…',
      fetchFailed: 'Could not fetch this page. CORS, redirects, or network restrictions may block it; no proxy is used. Try a saved HTML file.',
      fetchNotHtml: 'The response is not HTML.',
      tooLarge: 'The HTML is larger than the 1.5 MB limit.',
      fileNotHtml: 'Choose a saved .html or .htm file.',
      fileReadFailed: 'Could not read that file.',
      snapshotReady: 'Snapshot ready. Scripts, forms, styles, frames, images, and remote media were removed.',
      downloaded: 'Safe snapshot downloaded.',
      downloadFailed: 'Could not create the download in this browser.',
      snapshotNotice: 'Simplified static snapshot. Scripts, forms, styles, frames, images, and remote media were removed.',
      snapshotFooter: 'Created in your browser. Only archive pages you own or have permission to save.',
      embedReady: 'Wrapper generated. It loads the original page and may be blocked by that site.',
      embedCopied: 'Wrapper HTML copied.',
      embedCopyFailed: 'Could not copy automatically. Select the HTML and copy it manually.',
      embedDownloaded: 'Iframe wrapper downloaded.',
      embedDownloadFailed: 'Could not create the wrapper download in this browser.',
      embedNotice: 'This wrapper loads the original website in an iframe. It is not a proxy or a real copy.',
      embedRestrictions: 'The source site may block embedding with CSP frame-ancestors or X-Frame-Options. This tool does not bypass those rules.'
    },
    'pt-BR': {
      cleanEmpty: 'Cole ao menos uma URL para limpar.',
      cleanResult: 'Encontradas {count} URLs únicas; {duplicates} duplicatas removidas e {invalid} URLs inválidas ignoradas.',
      copyDone: '{count} URLs copiadas.',
      copyFailed: 'Não foi possível copiar automaticamente. Selecione o resultado e copie manualmente.',
      fetchInvalid: 'Informe uma URL HTTP(S) pública. Endereços locais e redes especiais são bloqueados.',
      fetching: 'Buscando a página diretamente…',
      fetchFailed: 'Não foi possível buscar a página. CORS, redirecionamentos ou restrições de rede podem bloquear a leitura; nenhum proxy é usado. Tente selecionar um arquivo HTML salvo.',
      fetchNotHtml: 'A resposta não é HTML.',
      tooLarge: 'O HTML ultrapassa o limite de 1,5 MB.',
      fileNotHtml: 'Escolha um arquivo salvo .html ou .htm.',
      fileReadFailed: 'Não foi possível ler esse arquivo.',
      snapshotReady: 'Cópia pronta. Scripts, formulários, estilos, quadros, imagens e mídia remota foram removidos.',
      downloaded: 'Cópia segura baixada.',
      downloadFailed: 'Não foi possível criar o download neste navegador.',
      snapshotNotice: 'Cópia estática simplificada. Scripts, formulários, estilos, quadros, imagens e mídia remota foram removidos.',
      snapshotFooter: 'Criada no seu navegador. Arquive apenas páginas próprias ou que você tenha permissão para salvar.',
      embedReady: 'Invólucro pronto. Ele carrega a página original e pode ser bloqueado pelo próprio site.',
      embedCopied: 'HTML do invólucro copiado.',
      embedCopyFailed: 'Não foi possível copiar automaticamente. Selecione o HTML e copie manualmente.',
      embedDownloaded: 'Invólucro iframe baixado.',
      embedDownloadFailed: 'Não foi possível criar o download do invólucro neste navegador.',
      embedNotice: 'Este invólucro carrega o site original em um iframe. Não é um proxy nem uma cópia real.',
      embedRestrictions: 'O site de origem pode bloquear a incorporação com CSP frame-ancestors ou X-Frame-Options. Esta ferramenta não contorna essas regras.'
    },
    'es-ES': {
      cleanEmpty: 'Pega al menos una URL para limpiar.',
      cleanResult: 'Se encontraron {count} URLs únicas; se eliminaron {duplicates} duplicados y se omitieron {invalid} URLs no válidas.',
      copyDone: 'Se copiaron {count} URLs.',
      copyFailed: 'No se pudo copiar automáticamente. Selecciona el resultado y cópialo manualmente.',
      fetchInvalid: 'Introduce una URL HTTP(S) pública. Se bloquean las direcciones locales y las redes especiales.',
      fetching: 'Obteniendo la página directamente…',
      fetchFailed: 'No se pudo obtener la página. CORS, redirecciones o restricciones de red pueden bloquearla; no se usa ningún proxy. Prueba con un archivo HTML guardado.',
      fetchNotHtml: 'La respuesta no es HTML.',
      tooLarge: 'El HTML supera el límite de 1,5 MB.',
      fileNotHtml: 'Elige un archivo guardado .html o .htm.',
      fileReadFailed: 'No se pudo leer ese archivo.',
      snapshotReady: 'Copia lista. Se eliminaron scripts, formularios, estilos, marcos, imágenes y medios remotos.',
      downloaded: 'Copia segura descargada.',
      downloadFailed: 'No se pudo crear la descarga en este navegador.',
      snapshotNotice: 'Copia estática simplificada. Se eliminaron scripts, formularios, estilos, marcos, imágenes y medios remotos.',
      snapshotFooter: 'Creada en tu navegador. Archiva solo páginas propias o que tengas permiso para guardar.',
      embedReady: 'Invólucro listo. Carga la página original y el propio sitio puede bloquearlo.',
      embedCopied: 'Se copió el HTML del invólucro.',
      embedCopyFailed: 'No se pudo copiar automáticamente. Selecciona el HTML y cópialo manualmente.',
      embedDownloaded: 'Se descargó el invólucro iframe.',
      embedDownloadFailed: 'No se pudo crear la descarga del invólucro en este navegador.',
      embedNotice: 'Este invólucro carga el sitio original en un iframe. No es un proxy ni una copia real.',
      embedRestrictions: 'El sitio de origen puede bloquear la incrustación mediante CSP frame-ancestors o X-Frame-Options. Esta herramienta no evita esas reglas.'
    }
  };

  function localeFor(value = document.documentElement.lang) {
    return value === 'pt-BR' || value === 'es-ES' ? value : 'en-US';
  }
  function message(key, values = {}, locale = localeFor()) {
    const template = messages[locale]?.[key] || messages['en-US'][key] || key;
    return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
  }
  function normalizeHttpUrl(value) {
    const raw = String(value || '').trim();
    if (!raw || /^(?:javascript|data|file|blob|ftp):/i.test(raw)) throw new Error('invalid-url');
    const address = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!['http:', 'https:'].includes(address.protocol) || address.username || address.password) throw new Error('invalid-url');
    return address;
  }
  function isPrivateHost(hostname) {
    const host = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
    if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal') ||
        host.endsWith('.lan') || host.endsWith('.home.arpa') || host.endsWith('.onion') || host.endsWith('.i2p') || host.endsWith('.ygg')) return true;
    if (host.includes(':')) {
      const mapped = host.match(/^::ffff:(?:([0-9a-f]{1,4}):([0-9a-f]{1,4})|(\d{1,3}(?:\.\d{1,3}){3}))$/i);
      if (mapped) {
        if (mapped[3]) return isPrivateHost(mapped[3]);
        const high = Number.parseInt(mapped[1], 16), low = Number.parseInt(mapped[2], 16);
        return isPrivateHost(`${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`);
      }
      // Only globally routable unicast IPv6 (2000::/3) is eligible for a direct fetch.
      if (host.startsWith('::') || /^f[cd]/i.test(host) || /^fe[89ab]/i.test(host) || /^ff/i.test(host) ||
          !/^[23]/.test(host) || /^2001:db8:/i.test(host)) return true;
      return false;
    }
    const octets = host.split('.');
    if (octets.length !== 4 || !octets.every(part => /^\d{1,3}$/.test(part) && Number(part) <= 255)) return false;
    const [a, b, c] = octets.map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)))) ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
      (a === 203 && b === 0 && c === 113) || (a === 240);
  }
  function isPublicHttpUrl(value) {
    try { return !isPrivateHost(normalizeHttpUrl(value).hostname); }
    catch (_) { return false; }
  }
  function cleanLinkList(text) {
    const source = String(text || '').replace(/\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/gi, ' $2 ');
    const pattern = /(?:https?:\/\/|www\.)[^\s<>"'`]+|[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?\.[a-z0-9-]{2,}(?::\d+)?(?:\/[^\s<>"'`]*)?/gi;
    const candidates = source.match(pattern) || [];
    const urls = [], seen = new Set();
    let invalid = 0, duplicates = 0;
    for (const candidate of candidates) {
      const cleaned = candidate.replace(/[),.;!?\]}]+$/g, '').replace(/&amp;/gi, '&');
      try {
        const address = normalizeHttpUrl(cleaned);
        const normalized = address.href;
        if (seen.has(normalized)) { duplicates++; continue; }
        seen.add(normalized); urls.push(normalized);
      } catch (_) { invalid++; }
    }
    return { urls, invalid, duplicates };
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }
  function createEmbedWrapper(value, frameTitle = '', locale = localeFor()) {
    const address = normalizeHttpUrl(value);
    if (isPrivateHost(address.hostname)) throw new Error('private-or-special-host');
    const defaultTitle = locale === 'pt-BR' ? 'Página incorporada' : locale === 'es-ES' ? 'Página incrustada' : 'Embedded page';
    const cleanTitle = String(frameTitle || '').trim().replace(/\s+/g, ' ').slice(0, 100) || defaultTitle;
    const lang = locale === 'pt-BR' ? 'pt-BR' : locale === 'es-ES' ? 'es-ES' : 'en-US';
    const title = escapeHtml(cleanTitle);
    const notice = escapeHtml(message('embedNotice', {}, locale));
    const restrictions = escapeHtml(message('embedRestrictions', {}, locale));
    return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} — iframe wrapper</title><style>*{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,sans-serif;color:#222;background:#f5f5f5}header{max-width:1100px;margin:auto;padding:18px 20px;color:#444;font-size:13px}header p{margin:4px 0}main{height:calc(100vh - 88px);min-height:320px;padding:0 20px 20px}iframe{display:block;width:min(1100px,100%);height:100%;margin:auto;border:1px solid #bbb;background:#fff}</style></head><body><header><p>${notice}</p><p>${restrictions}</p></header><main><iframe src="${escapeHtml(address.href)}" title="${title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></main></body></html>`;
  }
  function createSafeSnapshot(source, baseUrl = '', locale = localeFor(), fallbackTitle = '') {
    const parsed = new DOMParser().parseFromString(String(source || ''), 'text/html');
    const parsedTitle = (parsed.querySelector('title')?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 140);
    let hostTitle = '';
    try { if (baseUrl) hostTitle = normalizeHttpUrl(baseUrl).hostname; } catch (_) {}
    const title = parsedTitle || fallbackTitle || hostTitle || (locale === 'pt-BR' ? 'Página arquivada' : locale === 'es-ES' ? 'Página archivada' : 'Archived page');

    parsed.querySelectorAll('img').forEach(image => {
      const alt = (image.getAttribute('alt') || '').trim();
      const replacement = parsed.createElement('span');
      replacement.textContent = alt ? `[Image omitted: ${alt}]` : '[Image omitted]';
      image.replaceWith(replacement);
    });
    const blocked = new Set(['script','style','link','meta','base','iframe','frame','frameset','object','embed','form','input','button','select','textarea','option','optgroup','fieldset','legend','output','datalist','svg','math','video','audio','source','track','canvas','template','noscript']);
    const allowed = new Set(['a','abbr','b','blockquote','br','caption','cite','code','dd','del','details','dfn','div','dl','dt','em','figcaption','figure','h1','h2','h3','h4','h5','h6','hr','i','kbd','li','main','mark','ol','p','pre','q','s','samp','section','small','span','strong','sub','summary','sup','table','tbody','td','tfoot','th','thead','tr','ul']);
    const safeAttributes = new Set(['title','lang','dir','colspan','rowspan','scope','start','open','aria-label','aria-hidden']);
    for (const element of [...parsed.body.querySelectorAll('*')].reverse()) {
      if (!element.isConnected) continue;
      const tag = element.tagName.toLowerCase();
      if (blocked.has(tag)) { element.remove(); continue; }
      if (!allowed.has(tag)) { element.replaceWith(...element.childNodes); continue; }
      for (const attribute of [...element.attributes]) {
        const name = attribute.name.toLowerCase();
        if (tag === 'a' && name === 'href') {
          try {
            const value = attribute.value.trim();
            const address = baseUrl ? new URL(value, baseUrl) : new URL(value);
            if (!['http:', 'https:'].includes(address.protocol) || isPrivateHost(address.hostname)) throw new Error('unsafe-link');
            element.setAttribute('href', address.href);
          } catch (_) { element.removeAttribute('href'); }
        } else if (!safeAttributes.has(name)) element.removeAttribute(attribute.name);
      }
      if (tag === 'a' && element.hasAttribute('href')) {
        element.setAttribute('target', '_blank');
        element.setAttribute('rel', 'noopener noreferrer');
      }
    }
    const bodyHtml = parsed.body.innerHTML || '<p>No readable page content was found.</p>';
    const lang = locale === 'pt-BR' ? 'pt-BR' : locale === 'es-ES' ? 'es-ES' : 'en-US';
    const notice = escapeHtml(message('snapshotNotice', {}, locale));
    const footer = escapeHtml(message('snapshotFooter', {}, locale));
    const safeTitle = escapeHtml(title);
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; img-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'; style-src 'unsafe-inline'"><title>${safeTitle}</title><style>body{max-width:900px;margin:0 auto;padding:32px 20px;font:16px/1.65 system-ui,sans-serif;color:#20242a;background:#fff}header,footer{color:#555;font-size:13px;border-bottom:1px solid #ddd;padding-bottom:16px;margin-bottom:24px}footer{border-top:1px solid #ddd;border-bottom:0;padding-top:16px;margin-top:32px}h1,h2,h3{line-height:1.25}a{color:#1558a6;overflow-wrap:anywhere}pre{white-space:pre-wrap;overflow-wrap:anywhere}table{border-collapse:collapse;max-width:100%}td,th{border:1px solid #bbb;padding:6px;text-align:left}blockquote{border-left:3px solid #bbb;padding-left:14px;color:#555}</style></head><body><header><p>${notice}</p><h1>${safeTitle}</h1></header><main>${bodyHtml}</main><footer>${footer}</footer></body></html>`;
    return { html, title };
  }

  window.SiteTools = Object.freeze({ cleanLinkList, createEmbedWrapper, createSafeSnapshot, isPublicHttpUrl, normalizeHttpUrl });

  const cleanerInput = document.querySelector('#url-cleaner-input');
  const cleanerOutput = document.querySelector('#url-cleaner-output');
  const cleanerRun = document.querySelector('#url-cleaner-run');
  const cleanerStatus = document.querySelector('#url-cleaner-status');
  const cleanerCopy = document.querySelector('#url-cleaner-copy');
  const cleanerDownload = document.querySelector('#url-cleaner-download');
  const snapshotUrl = document.querySelector('#snapshot-url');
  const snapshotFetch = document.querySelector('#snapshot-fetch');
  const snapshotFile = document.querySelector('#snapshot-file');
  const snapshotStatus = document.querySelector('#snapshot-status');
  const snapshotPreview = document.querySelector('#snapshot-preview');
  const snapshotDownload = document.querySelector('#snapshot-download');
  const embedUrl = document.querySelector('#embed-url');
  const embedLabel = document.querySelector('#embed-label');
  const embedGenerate = document.querySelector('#embed-generate');
  const embedOutput = document.querySelector('#embed-output');
  const embedStatus = document.querySelector('#embed-status');
  const embedCopy = document.querySelector('#embed-copy');
  const embedDownload = document.querySelector('#embed-download');
  if (!cleanerInput || !cleanerOutput || !cleanerRun || !cleanerStatus || !snapshotFetch || !snapshotStatus || !snapshotPreview || !snapshotDownload || !embedUrl || !embedGenerate || !embedOutput || !embedStatus || !embedCopy || !embedDownload) return;

  let cleanedUrls = [];
  let currentSnapshot = null;
  let currentEmbed = null;
  let currentEmbedName = 'embedded-page';
  cleanerRun.addEventListener('click', () => {
    const result = cleanLinkList(cleanerInput.value);
    cleanedUrls = result.urls;
    cleanerOutput.value = cleanedUrls.join('\n');
    cleanerCopy.disabled = cleanerDownload.disabled = cleanedUrls.length === 0;
    if (!cleanerInput.value.trim()) cleanerStatus.textContent = message('cleanEmpty');
    else cleanerStatus.textContent = message('cleanResult', { count: cleanedUrls.length, duplicates: result.duplicates, invalid: result.invalid });
  });
  cleanerCopy.addEventListener('click', async () => {
    if (!cleanedUrls.length) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard-unavailable');
      await navigator.clipboard.writeText(cleanedUrls.join('\n'));
      cleanerStatus.textContent = message('copyDone', { count: cleanedUrls.length });
    } catch (_) {
      cleanerOutput.focus(); cleanerOutput.select();
      cleanerStatus.textContent = message('copyFailed');
    }
  });
  cleanerDownload.addEventListener('click', () => {
    if (!cleanedUrls.length) return;
    try {
      const blob = new Blob([`${cleanedUrls.join('\n')}\n`], { type: 'text/plain;charset=utf-8' });
      const address = URL.createObjectURL(blob);
      const anchor = document.createElement('a'); anchor.href = address; anchor.download = 'cleaned-links.txt';
      document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(address), 1000);
    } catch (_) { cleanerStatus.textContent = message('downloadFailed'); }
  });

  function showSnapshot(source, baseUrl = '', fallbackTitle = '') {
    const result = createSafeSnapshot(source, baseUrl, localeFor(), fallbackTitle);
    currentSnapshot = result;
    snapshotPreview.srcdoc = result.html;
    snapshotPreview.hidden = false;
    snapshotDownload.disabled = false;
    snapshotStatus.textContent = message('snapshotReady');
  }
  async function readLocalFile(file) {
    if (typeof file.text === 'function') return file.text();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('read-failed'));
      reader.readAsText(file);
    });
  }
  snapshotFetch.addEventListener('click', async () => {
    let address;
    try {
      address = normalizeHttpUrl(snapshotUrl.value);
      if (!isPublicHttpUrl(address.href)) throw new Error('private-or-special-host');
    } catch (_) {
      snapshotStatus.textContent = message('fetchInvalid');
      return;
    }
    snapshotFetch.disabled = true;
    snapshotStatus.textContent = message('fetching');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(address.href, { method: 'GET', mode: 'cors', credentials: 'omit', redirect: 'error', cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error('fetch-failed');
      const contentType = response.headers?.get?.('content-type') || '';
      if (contentType && !/(?:text\/html|application\/xhtml\+xml)/i.test(contentType)) throw new Error('not-html');
      const source = await response.text();
      if (source.length > MAX_HTML_CHARS) throw new Error('too-large');
      const finalAddress = response.url ? normalizeHttpUrl(response.url) : address;
      if (finalAddress.origin !== address.origin) throw new Error('fetch-failed');
      showSnapshot(source, finalAddress.href, finalAddress.hostname);
    } catch (error) {
      if (error.message === 'not-html') snapshotStatus.textContent = message('fetchNotHtml');
      else if (error.message === 'too-large') snapshotStatus.textContent = message('tooLarge');
      else snapshotStatus.textContent = message('fetchFailed');
    } finally {
      clearTimeout(timer);
      snapshotFetch.disabled = false;
    }
  });
  snapshotFile?.addEventListener('change', async () => {
    const file = snapshotFile.files?.[0];
    if (!file) return;
    if (!/\.html?$/i.test(file.name) && file.type !== 'text/html') { snapshotStatus.textContent = message('fileNotHtml'); return; }
    if (file.size > MAX_HTML_CHARS) { snapshotStatus.textContent = message('tooLarge'); return; }
    try {
      const source = await readLocalFile(file);
      if (source.length > MAX_HTML_CHARS) throw new Error('too-large');
      showSnapshot(source, '', file.name.replace(/\.html?$/i, ''));
    } catch (_) { snapshotStatus.textContent = message('fileReadFailed'); }
  });
  snapshotDownload.addEventListener('click', () => {
    if (!currentSnapshot) return;
    let address;
    try {
      const blob = new Blob([currentSnapshot.html], { type: 'text/html;charset=utf-8' });
      address = URL.createObjectURL(blob);
      const filename = (currentSnapshot.title || 'page').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70) || 'page';
      const anchor = document.createElement('a'); anchor.href = address; anchor.download = `${filename}-snapshot.html`;
      document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(address), 1000);
      snapshotStatus.textContent = message('downloaded');
    } catch (_) {
      if (address) URL.revokeObjectURL(address);
      snapshotStatus.textContent = message('downloadFailed');
    }
  });

  embedGenerate.addEventListener('click', () => {
    try {
      const address = normalizeHttpUrl(embedUrl.value);
      if (isPrivateHost(address.hostname)) throw new Error('private-or-special-host');
      currentEmbed = createEmbedWrapper(address.href, embedLabel?.value || '', localeFor());
      currentEmbedName = address.hostname.replace(/[^a-z0-9.-]/gi, '-') || 'embedded-page';
      embedOutput.value = currentEmbed;
      embedCopy.disabled = embedDownload.disabled = false;
      embedStatus.textContent = message('embedReady');
    } catch (_) {
      currentEmbed = null;
      embedOutput.value = '';
      embedCopy.disabled = embedDownload.disabled = true;
      embedStatus.textContent = message('fetchInvalid');
    }
  });
  embedCopy.addEventListener('click', async () => {
    if (!currentEmbed) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard-unavailable');
      await navigator.clipboard.writeText(currentEmbed);
      embedStatus.textContent = message('embedCopied');
    } catch (_) {
      embedOutput.focus(); embedOutput.select();
      embedStatus.textContent = message('embedCopyFailed');
    }
  });
  embedDownload.addEventListener('click', () => {
    if (!currentEmbed) return;
    let address;
    try {
      const blob = new Blob([currentEmbed], { type: 'text/html;charset=utf-8' });
      address = URL.createObjectURL(blob);
      const anchor = document.createElement('a'); anchor.href = address; anchor.download = `${currentEmbedName}-iframe-wrapper.html`;
      document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(address), 1000);
      embedStatus.textContent = message('embedDownloaded');
    } catch (_) {
      if (address) URL.revokeObjectURL(address);
      embedStatus.textContent = message('embedDownloadFailed');
    }
  });
})();
