(() => {
  const songs = window.PARKER_BECKETT_CONFIG?.songs || {};
  const mount = document.querySelector('[data-released-videos]');
  if (!mount) return;
  const validEmbed = value => /^https:\/\/www\.youtube-nocookie\.com\/embed\/[A-Za-z0-9_-]+(?:\?[^#]*)?$/.test(value || '') && !/[?&]autoplay=1(?:&|$)/.test(value);
  Object.values(songs).filter(song => validEmbed(song.youtubeEmbedUrl)).forEach(song => {
    const article = document.createElement('article');
    article.className = 'released-video';
    const heading = document.createElement('h2');
    heading.textContent = song.title;
    const shell = document.createElement('div');
    shell.className = 'video-shell';
    const frame = document.createElement('iframe');
    frame.src = song.youtubeEmbedUrl;
    frame.title = `${song.title} official video`;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'encrypted-media; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    shell.appendChild(frame);
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = song.songPagePath;
    link.textContent = 'Lyrics and story →';
    article.append(heading, shell, link);
    mount.appendChild(article);
  });
})();
