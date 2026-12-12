const grid = document.querySelector('#grid');
const filters = document.querySelector('#filters');
const search = document.querySelector('#search');
// Endereços relatados como indisponíveis e que não carregaram nesta checagem.
// Ocultação reversível: falhas de rede ou HTTP podem ser temporárias.
const temporarilyUnavailable = new Set([
  'achcroma.bagatz.com/', 'edu-rocks.bagatz.com/', 'luna.bagatz.com/',
  'lunaris.bagatz.com/',
  'glxy.b-cdn.net/', 'mantle-menu.pages.dev/', 'mineral.surge.sh/',
  'olaraos.s3.amazonaws.com/index.html', 'solaraos.s3.amazonaws.com/index.html',
  's3.amazonaws.com/solaraos/index.html', 's3.amazonaws.com/history-classroom/index.html',
  ...['bravemarble93', 'roughpebble80', 'cozypillow45', 'luckypebble87',
    'fancymaple62', 'boldmuffin94', 'cozymaple26', 'dustylemon10',
    'calmmarble80', 'gentlefalcon86', 'swiftmarble64', 'boldotter99',
    'mellowpillow20', 'cleverribbon38'].map(bucket => `s3.us-east-2.amazonaws.com/${bucket}/index.html`)
]);
function linkIsAvailableForDisplay(value) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const host = url.hostname.toLowerCase();
    if (host === 'elysiumeco.net' || host.endsWith('.elysiumeco.net') ||
        host === 'pulsaudio.ro' || host.endsWith('.pulsaudio.ro')) return false;
    return !temporarilyUnavailable.has(`${host}${url.pathname}`);
  } catch (_) { return false; }
}
const groups = LINK_GROUPS.map(group => ({ ...group, urls: [...new Set(group.links.split('\n').map(x => x.trim()).filter(Boolean).map(x => /^https?:\/\//i.test(x) ? x : `https://${x}`).filter(linkIsAvailableForDisplay))] })).filter(group => group.urls.length);
let category = 'Todos';
const favoritesKey = 'links-for-me-favorites-v1';
let favorites = new Set();
try { const saved = JSON.parse(localStorage.getItem(favoritesKey) || '[]'); if (Array.isArray(saved)) favorites = new Set(saved.filter(item => typeof item === 'string')); } catch (_) { /* navegação privada ou armazenamento indisponível */ }
const priorityCategories = ['Novos', 'Jogos', 'Unblocker', 'Estudos'];
// Primeiro as categorias principais, depois filtros gerais e demais categorias, sem repetição.
const fixedCategories = [...priorityCategories, 'Todos', 'Favoritos', 'IA', 'OS', 'Mais de 1.000 links', 'amazonaws.com'];
const otherCategories = [...new Set(groups.map(g => g.category))]
  .filter(name => !fixedCategories.includes(name) && name !== 'Antigos')
  .sort((a, b) => a.localeCompare(b, 'pt-BR'));
const categories = [...fixedCategories, ...otherCategories, 'Antigos'];
const OS_COLLECTIONS = new Set(['Mais links|SolaraOS', 'Estudos|Solara', 'Estudos|Aurora', 'Estudos|Revault', 'Estudos|Galaxy V7', 'Mais links|FigureOS']);
const icons = { 'Jogos': '✳', 'Estudos': '✿', 'Filmes e séries': '♡', 'Filmes': '♡' };
for (const name of categories) {
  const button = document.createElement('button');
  button.textContent = name;
  button.dataset.category = name;
  button.type = 'button';
  button.setAttribute('aria-pressed', String(name === category));
  button.addEventListener('click', () => { category = name; for (const b of filters.children) b.setAttribute('aria-pressed', String(b === button)); render(); });
  filters.append(button);
}
// URL.href normaliza hostname, portas padrão e a barra inicial para contar sem
// confundir variações equivalentes; não altera os endereços exibidos/exportados.
const linkEntries = groups.reduce((n, group) => n + group.urls.length, 0);
const uniqueLinks = new Set(groups.flatMap(group => group.urls.map(url => new URL(url).href))).size;
document.querySelector('#total').textContent = `✦ ${uniqueLinks.toLocaleString('pt-BR')} links únicos · ${linkEntries.toLocaleString('pt-BR')} nas coleções`;
document.querySelector('#total').title = 'Links únicos contam cada URL uma vez; o total nas coleções inclui URLs presentes em mais de uma coleção. HTTP e HTTPS são distintos.';
async function copyLinks(text, successMessage, status) {
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Área de transferência indisponível');
    await navigator.clipboard.writeText(text);
    status.textContent = successMessage;
  } catch (_) {
    status.textContent = 'Não foi possível copiar. Verifique a permissão de acesso à área de transferência do navegador.';
  }
}
// O observer mede proximidade da viewport; o navegador decide o culling CSS.
const overscanPixels = Number.isFinite(window.CULLING_OVERSCAN_PX) ? Math.max(0, window.CULLING_OVERSCAN_PX) : 200;
const cullingCounter = document.createElement('p');
cullingCounter.className = 'results culling-counter';
cullingCounter.setAttribute('aria-live', 'off');
document.querySelector('#results').after(cullingCounter);
let cullingObserver = null;
function observeCards() {
  if (cullingObserver) cullingObserver.disconnect();
  const cards = [...grid.querySelectorAll('.card')];
  if (!('IntersectionObserver' in window)) {
    cullingCounter.textContent = `Coleções no DOM: ${cards.length} (observação da viewport indisponível)`;
    return;
  }
  const nearby = new Set();
  const update = () => { cullingCounter.textContent = `Coleções na viewport + margem de ${overscanPixels}px: ${nearby.size} / ${cards.length} no DOM`; };
  const observer = new window.IntersectionObserver(entries => {
    if (observer !== cullingObserver) return;
    for (const entry of entries) {
      if (entry.isIntersecting) nearby.add(entry.target); else nearby.delete(entry.target);
    }
    update();
  }, { rootMargin: `${overscanPixels}px 0px` });
  cullingObserver = observer;
  update();
  cards.forEach(card => observer.observe(card));
}
function render() {
  const query = search.value.trim().toLocaleLowerCase('pt-BR');
  const openGroups = new Set([...grid.querySelectorAll('.card')].filter(card => card.querySelector('details').open).map(card => card.dataset.group));
  grid.replaceChildren();
  let count = 0;
  for (const group of groups) {
    if (category === 'Novos' && group.recent !== true) continue;
    if (category === 'Mais de 1.000 links' && group.urls.length <= 1000) continue;
    if (category === 'OS' && !OS_COLLECTIONS.has(`${group.category}|${group.name}`)) continue;
    if (category === 'IA' && group.aiVerified !== true && group.aiConfirmed !== true) continue;
    if (category === 'Unblocker' && !UNBLOCKER_COLLECTIONS.has(`${group.category}|${group.name}`)) continue;
    if (category !== 'Todos' && category !== 'Favoritos' && category !== 'Novos' && category !== 'IA' && category !== 'OS' && category !== 'Unblocker' && category !== 'Antigos' && category !== 'Mais de 1.000 links' && category !== 'amazonaws.com' && group.category !== category) continue;
    const eligible = category === 'Antigos' ? group.urls.filter(url => isOldLink(url)) : category === 'amazonaws.com' ? group.urls.filter(url => url.toLowerCase().includes('amazonaws.com')) : group.urls;
    const matching = eligible.filter(url => (category !== 'Favoritos' || favorites.has(url)) && (!query || `${group.name} ${group.category} ${url}`.toLocaleLowerCase('pt-BR').includes(query)));
    if (!matching.length) continue;
    count++;
    const card = document.createElement('article'); card.className = 'card'; card.dataset.group = JSON.stringify([group.category, group.name]);
    const head = document.createElement('div'); head.className = 'card-head';
    const icon = document.createElement('span'); icon.className = 'card-icon'; icon.textContent = icons[group.category] || '✦';
    const info = document.createElement('div');
    const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = group.category;
    const title = document.createElement('h3'); title.textContent = group.name;
    info.append(tag, title); head.append(icon, info);
    const random = document.createElement('button'); random.type = 'button'; random.className = 'random-collection';
    random.textContent = '↗ Aleatório'; random.setAttribute('aria-label', `Abrir link aleatório da coleção ${group.name}`);
    random.addEventListener('click', () => {
      const url = matching[Math.floor(Math.random() * matching.length)];
      window.open(url, '_blank', 'noopener,noreferrer');
      // O navegador decide se a nova aba fica em primeiro ou segundo plano.
    });
    head.append(random);
    const details = document.createElement('details'); details.open = openGroups.has(card.dataset.group);
    const summary = document.createElement('summary'); summary.textContent = `Ver ${matching.length} ${matching.length === 1 ? 'link' : 'links'}`;
    const copyStatus = document.createElement('p'); copyStatus.className = 'copy-status'; copyStatus.setAttribute('role', 'status');
    const copyAll = document.createElement('button'); copyAll.type = 'button'; copyAll.className = 'copy-all';
    copyAll.textContent = 'Copiar links exibidos';
    copyAll.setAttribute('aria-label', `Copiar links exibidos da coleção ${group.name}`);
    copyAll.addEventListener('click', () => copyLinks(matching.join('\n'), `Links exibidos de ${group.name} foram copiados.`, copyStatus));
    const download = document.createElement('button'); download.type = 'button'; download.className = 'download-links';
    download.textContent = 'Baixar links exibidos (.txt)';
    download.addEventListener('click', () => {
      const content = matching.join('\n');
      const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `${group.name.replace(/[\\/:*?"<>|\x00-\x1f]/g, '-').trim() || 'links'}.txt`;
      document.body.append(anchor); anchor.click(); anchor.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    });
    const list = document.createElement('ul');
    // Só cria os elementos visíveis quando a coleção é aberta, em páginas pequenas.
    let renderedLinks = 0;
    const pageSize = 50;
    const loadMore = document.createElement('button');
    loadMore.type = 'button'; loadMore.className = 'load-more-links';
    function renderNextPage() {
      const fragment = document.createDocumentFragment();
      const end = Math.min(renderedLinks + pageSize, matching.length);
      for (; renderedLinks < end; renderedLinks++) {
      const url = matching[renderedLinks];
      const li = document.createElement('li'); const link = document.createElement('a');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.textContent = url.replace(/^https?:\/\//, '');
      const favorite = document.createElement('button'); favorite.type = 'button'; favorite.className = 'favorite';
      function updateFavorite() {
        const active = favorites.has(url); favorite.textContent = active ? '♥' : '♡';
        favorite.setAttribute('aria-pressed', String(active));
        favorite.setAttribute('aria-label', `${active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}: ${link.textContent}`);
      }
      updateFavorite();
      favorite.addEventListener('click', () => {
        if (favorites.has(url)) favorites.delete(url); else favorites.add(url);
        try { localStorage.setItem(favoritesKey, JSON.stringify([...favorites])); }
        catch (_) { document.querySelector('#favorite-status').textContent = 'Não foi possível salvar favoritos neste navegador.'; }
        if (category === 'Favoritos') {
          const hadFocus = document.activeElement === favorite;
          const groupKey = card.dataset.group;
          render();
          if (hadFocus) {
            // Mantém o teclado dentro da lista, ou no filtro se não houver outro favorito.
            const sameGroup = [...grid.querySelectorAll('.card')].find(item => item.dataset.group === groupKey);
            if (sameGroup) { const restored = sameGroup.querySelector('details'); restored.open = true; restored.dispatchEvent(new Event('toggle')); }
            const next = sameGroup?.querySelector('.favorite') || grid.querySelector('.favorite');
            if (next) { next.closest('details').open = true; next.focus(); }
            else [...filters.children].find(button => button.dataset.category === 'Favoritos')?.focus();
          }
        }
        else document.querySelectorAll('.favorite').forEach(button => { if (button.dataset.url === url) { const active = favorites.has(url); button.textContent = active ? '♥' : '♡'; button.setAttribute('aria-pressed', String(active)); button.setAttribute('aria-label', `${active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}: ${link.textContent}`); } });
      });
      favorite.dataset.url = url;
      const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'copy-link';
      copy.textContent = 'Copiar'; copy.setAttribute('aria-label', `Copiar link: ${url}`);
      copy.addEventListener('click', () => copyLinks(url, 'Link copiado.', copyStatus));
      li.append(link, copy, favorite); fragment.append(li);
      }
      list.append(fragment);
      loadMore.hidden = renderedLinks >= matching.length;
      loadMore.textContent = `Mostrar mais links (${renderedLinks}/${matching.length})`;
    }
    loadMore.addEventListener('click', renderNextPage);
    details.addEventListener('toggle', () => { if (details.open && renderedLinks === 0) renderNextPage(); });
    loadMore.hidden = true;
    if (details.open) renderNextPage();
    details.append(summary, copyAll, download, copyStatus, list, loadMore);
    if (group.note) {
      const note = document.createElement('p'); note.className = 'card-note'; note.textContent = group.note;
      details.append(note);
    }
    card.append(head, details); grid.append(card);
  }
  document.querySelector('#results').textContent = `${count} ${count === 1 ? 'coleção encontrada' : 'coleções encontradas'}`;
  document.querySelector('#empty').textContent = category === 'Favoritos' && !query ? 'Você ainda não favoritou nenhum link. ♡' : category === 'IA' && !query ? 'Nenhuma coleção com IA confirmada por enquanto. ♡' : category === 'Antigos' && !query ? 'Ainda não há links antigos com data confirmada.' : 'Nenhum link encontrado. Tente outra busca ♡';
  document.querySelector('#empty').hidden = count !== 0;
  observeCards();
}
search.addEventListener('input', render); render();

// O som é opt-in e só é criado depois da interação do visitante.
const soundButton = document.querySelector('#sound');
let soundEnabled = false;
let audioContext;
function chime() {
  if (!soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext ||= new AudioContextClass();
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    const now = audioContext.currentTime;
    for (const [index, frequency] of [659.25, 880].entries()) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine'; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.035, now + index * 0.08 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 0.17);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(now + index * 0.08); oscillator.stop(now + index * 0.08 + 0.18);
    }
  } catch (_) { /* O site continua funcionando se o navegador não oferecer áudio. */ }
}
soundButton.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundButton.setAttribute('aria-pressed', String(soundEnabled));
  soundButton.textContent = soundEnabled ? '♪ Som: ligado' : '♪ Som: desligado';
  chime();
});
document.addEventListener('click', event => {
  if (event.target.closest('#filters button, summary, .hero-button')) chime();
});

// A busca pode ser aberta também pelo teclado; permanece aberta enquanto houver texto.
const searchBox = document.querySelector('#search-box');
const searchToggle = document.querySelector('#search-toggle');
let searchCloseTimer;
searchToggle.addEventListener('click', () => {
  const open = searchToggle.getAttribute('aria-expanded') !== 'true';
  clearTimeout(searchCloseTimer);
  searchToggle.setAttribute('aria-expanded', String(open));
  searchToggle.setAttribute('aria-label', open ? 'Fechar busca' : 'Abrir busca');
  if (open) {
    search.hidden = false;
    requestAnimationFrame(() => { if (searchToggle.getAttribute('aria-expanded') === 'true') { searchBox.classList.add('is-open'); search.focus(); } });
  } else {
    search.value = ''; render();
    searchBox.classList.remove('is-open');
    searchCloseTimer = setTimeout(() => { search.hidden = true; }, 250);
  }
});
search.addEventListener('keydown', event => { if (event.key === 'Escape') { searchToggle.click(); searchToggle.focus(); } });

// Sorteio uniforme entre coleções, seguido de sorteio uniforme entre seus links.
const rouletteButtons = [document.querySelector('#random-game'), document.querySelector('#random-unblocker')];
const rouletteStatus = document.querySelector('#roulette-status');
const rouletteOpen = document.querySelector('#roulette-open');
const rouletteWheel = document.querySelector('#roulette-wheel');
function drawLink(kind) {
  const candidates = groups.filter(group => group.urls.length && (kind === 'game'
    ? group.category === 'Jogos'
    : UNBLOCKER_COLLECTIONS.has(`${group.category}|${group.name}`)));
  rouletteOpen.hidden = true;
  rouletteOpen.removeAttribute('href');
  if (!candidates.length) { rouletteStatus.textContent = 'Nenhuma coleção disponível para o sorteio.'; return; }
  const group = candidates[Math.floor(Math.random() * candidates.length)];
  const url = group.urls[Math.floor(Math.random() * group.urls.length)];
  rouletteButtons.forEach(button => { button.disabled = true; });
  rouletteStatus.textContent = 'Girando a roleta…';
  rouletteWheel.classList.remove('spinning');
  void rouletteWheel.offsetWidth;
  rouletteWheel.classList.add('spinning');
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1400;
  window.setTimeout(() => {
    rouletteWheel.classList.remove('spinning');
    rouletteStatus.textContent = `${group.name} — ${url}`;
    rouletteOpen.href = url;
    rouletteOpen.hidden = false;
    rouletteButtons.forEach(button => { button.disabled = false; });
  }, duration);
}
rouletteButtons[0].addEventListener('click', () => drawLink('game'));
rouletteButtons[1].addEventListener('click', () => drawLink('unblocker'));

// Carrega sob demanda o arquivo único publicado, sem duplicar o catálogo no DOM inicial.
const sourceSection = document.querySelector('.source-section');
const sourceDetails = document.querySelector('#source-details');
const sourceCode = document.querySelector('#source-code');
const sourceStatus = document.querySelector('#source-status');
const sourceCopy = document.querySelector('#source-copy');
const sourceSelect = document.querySelector('#source-select');
let sourceRequest;
function loadSourceCode() {
  if (!sourceRequest) {
    sourceStatus.textContent = 'Carregando o HTML completo…';
    sourceRequest = fetch(sourceSection.dataset.codeUrl)
      .then(response => { if (!response.ok) throw new Error('Falha ao carregar'); return response.text(); })
      .then(text => {
        if (!/^\s*<!doctype html/i.test(text)) throw new Error('Resposta não é HTML');
        sourceCode.value = text;
        sourceCopy.disabled = false;
        sourceSelect.disabled = false;
        sourceStatus.textContent = 'Código pronto. Copie pelo botão ou selecione a caixa.';
      })
      .catch(() => {
        sourceRequest = null;
        sourceStatus.textContent = 'Não foi possível carregar o código. Feche e abra esta seção para tentar novamente.';
      });
  }
  return sourceRequest;
}
sourceDetails.addEventListener('toggle', () => { if (sourceDetails.open) loadSourceCode(); });
sourceSelect.addEventListener('click', () => { sourceCode.focus(); sourceCode.select(); sourceStatus.textContent = 'Código selecionado. Pressione Ctrl+C para copiar.'; });
sourceCopy.addEventListener('click', async () => {
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard indisponível');
    await navigator.clipboard.writeText(sourceCode.value);
    sourceStatus.textContent = 'HTML completo copiado!';
  } catch (_) {
    sourceCode.focus(); sourceCode.select();
    sourceStatus.textContent = 'Código selecionado. Pressione Ctrl+C para copiar.';
  }
});
