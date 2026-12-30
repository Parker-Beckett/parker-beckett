(() => {
  const players = [...document.querySelectorAll('.single-listen[data-listen-src]')];
  const validEmbed = value => /^https:\/\/www\.youtube-nocookie\.com\/embed\/(?:[A-Za-z0-9_-]+|videoseries\?list=[A-Za-z0-9_-]+)$/.test(value || '');
  players.forEach(details => details.addEventListener('toggle', () => {
    const container = details.querySelector('.single-player');
    if (!container) return;
    if (!details.open) { container.replaceChildren(); return; }
    players.forEach(other => { if (other !== details) other.open = false; });
    if (!validEmbed(details.dataset.listenSrc) || container.querySelector('iframe')) return;
    const frame = document.createElement('iframe');
    frame.src = details.dataset.listenSrc;
    frame.title = `Listen to ${details.dataset.listenTitle} on YouTube`;
    frame.allow = 'encrypted-media; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    container.appendChild(frame);
  }));
})();
