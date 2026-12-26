(() => {
  // Shared mobile navigation for all portfolio pages.
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    const setOpen = open => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
    window.matchMedia('(max-width: 650px)').addEventListener('change', () => setOpen(false));
    document.documentElement.classList.add('js-nav');
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Game cards share one template. Move the is-featured class in index.html;
  // the featured card is automatically placed before all supporting games.
  const gameProjects = document.querySelector('[data-game-projects]');
  if (gameProjects) {
    const cards = Array.from(gameProjects.querySelectorAll(':scope > .home-game-card'));
    const heading = gameProjects.querySelector('[data-other-games-heading]');
    if (heading) {
      const featuredCards = cards.filter(card => card.classList.contains('is-featured'));
      const featured = featuredCards[0];
      if (featuredCards.length > 1) {
        console.warn('Portfolio: use is-featured on only one game card. The first marked card is featured.');
        featuredCards.slice(1).forEach(card => card.classList.remove('is-featured'));
      }
      const others = cards.filter(card => card !== featured);
      heading.textContent = featured ? 'Other game projects' : 'Game projects';
      heading.hidden = others.length === 0;
      gameProjects.replaceChildren(...(featured ? [featured] : []), heading, ...others);
    }
  }

  // Reveal animations are optional; the HTML remains visible without JavaScript.
  const items = document.querySelectorAll('.reveal');
  if (items.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.01, rootMargin: '0px 0px 45px 0px' });
    document.documentElement.classList.add('js-reveal');
    items.forEach(el => observer.observe(el));
  }

  // Click-to-load video avoids a third-party iframe request on initial page load.
  document.querySelectorAll('.video-shell[data-video-id]').forEach(shell => {
    const button = shell.querySelector('.video-play');
    const id = shell.dataset.videoId;
    if (!button || !/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    button.hidden = false;
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.title = shell.dataset.videoTitle || 'Gameplay video';
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      shell.replaceChildren(frame);
      frame.focus();
    }, { once: true });
  });

  // Silent local gameplay clips load and play only when visible. Respect
  // reduced-motion preferences; native controls remain available for manual play.
  const gameplayClips = document.querySelectorAll('video[data-gameplay-loop]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (gameplayClips.length && 'IntersectionObserver' in window) {
    const clipObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const clip = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55 && !reduceMotion.matches && !document.hidden) {
          clip.muted = true;
          clip.play().catch(() => { /* Controls and poster remain available. */ });
        } else {
          clip.pause();
        }
      }
    }, { threshold: 0.55 });
    gameplayClips.forEach(clip => clipObserver.observe(clip));
    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) gameplayClips.forEach(clip => clip.pause());
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) gameplayClips.forEach(clip => clip.pause());
    });
  }
})();

