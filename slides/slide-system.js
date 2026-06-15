/**
 * HTML SLIDE SYSTEM — Navigation & Scaling Engine
 * Zero-dependency, keyboard-first slide navigation.
 */
(function () {
  'use strict';

  const SLIDE_W = 1280;
  const SLIDE_H = 720;

  let currentIndex = 0;
  let slides = [];
  let deck = null;

  function init() {
    deck = document.querySelector('.slide-deck');
    if (!deck) return;

    slides = Array.from(deck.querySelectorAll('.slide'));
    if (!slides.length) return;

    injectNav();
    injectProgress();
    applySlideNumbers();

    const hash = parseInt(location.hash.replace('#', ''), 10);
    if (hash > 0 && hash <= slides.length) {
      currentIndex = hash - 1;
    }

    goTo(currentIndex);
    scaleSlides();

    window.addEventListener('resize', scaleSlides);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('hashchange', onHashChange);

    deck.addEventListener('click', onDeckClick);
  }

  function scaleSlides() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scaleX = vw / SLIDE_W;
    const scaleY = vh / SLIDE_H;
    const scale = Math.min(scaleX, scaleY);

    const offsetX = (vw - SLIDE_W * scale) / 2;
    const offsetY = (vh - SLIDE_H * scale) / 2;

    slides.forEach((s) => {
      s.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    });
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length) return;
    slides[currentIndex]?.classList.remove('active');
    currentIndex = index;
    slides[currentIndex].classList.add('active');
    scaleSlides();  /* 切り替え時に transform を再適用して真っ白スライドを防ぐ */
    updateNav();
    updateProgress();
    history.replaceState(null, '', `#${currentIndex + 1}`);
  }

  function next() { goTo(currentIndex + 1); }
  function prev() { goTo(currentIndex - 1); }

  function onKeyDown(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ':
      case 'PageDown':
        e.preventDefault();
        next();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault();
        prev();
        break;
      case 'Home':
        e.preventDefault();
        goTo(0);
        break;
      case 'End':
        e.preventDefault();
        goTo(slides.length - 1);
        break;
      case 'f':
      case 'F':
        toggleFullscreen();
        break;
      case 'o':
      case 'O':
        toggleOverview();
        break;
    }
  }

  function onHashChange() {
    const hash = parseInt(location.hash.replace('#', ''), 10);
    if (hash > 0 && hash <= slides.length) {
      goTo(hash - 1);
    }
  }

  function onDeckClick(e) {
    if (e.target.closest('.slide-nav')) return;
    const rect = deck.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x > rect.width / 2) {
      next();
    } else {
      prev();
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  }

  function toggleOverview() {
    deck.classList.toggle('overview');
    if (deck.classList.contains('overview')) {
      showOverview();
    } else {
      hideOverview();
    }
  }

  function showOverview() {
    const cols = Math.ceil(Math.sqrt(slides.length));
    const thumbW = (window.innerWidth - 40) / cols;
    const thumbScale = thumbW / SLIDE_W;

    slides.forEach((s, i) => {
      s.style.opacity = '1';
      s.style.pointerEvents = 'auto';
      const row = Math.floor(i / cols);
      const col = i % cols;
      s.style.transform = `translate(${20 + col * (thumbW + 10)}px, ${20 + row * (SLIDE_H * thumbScale + 10)}px) scale(${thumbScale})`;
      s.style.cursor = 'pointer';
      s.style.border = i === currentIndex ? '4px solid var(--c-brand)' : '2px solid rgba(158,158,158,0.3)';
      s.onclick = (e) => {
        e.stopPropagation();
        goTo(i);
        hideOverview();
      };
    });
  }

  function hideOverview() {
    deck.classList.remove('overview');
    slides.forEach((s, i) => {
      s.style.opacity = i === currentIndex ? '1' : '0';
      s.style.pointerEvents = i === currentIndex ? 'auto' : 'none';
      s.style.cursor = '';
      s.style.border = '';
      s.onclick = null;
    });
    scaleSlides();
  }

  /* --- Navigation UI --- */
  let navEl, counterEl, progressEl;

  function injectNav() {
    navEl = document.createElement('div');
    navEl.className = 'slide-nav';
    navEl.innerHTML = `
      <button onclick="event.stopPropagation()" aria-label="Previous" class="nav-prev">&larr;</button>
      <span class="nav-counter"></span>
      <button onclick="event.stopPropagation()" aria-label="Next" class="nav-next">&rarr;</button>
    `;
    deck.appendChild(navEl);

    navEl.querySelector('.nav-prev').addEventListener('click', (e) => { e.stopPropagation(); prev(); });
    navEl.querySelector('.nav-next').addEventListener('click', (e) => { e.stopPropagation(); next(); });
    counterEl = navEl.querySelector('.nav-counter');
  }

  function injectProgress() {
    progressEl = document.createElement('div');
    progressEl.className = 'slide-progress';
    document.body.appendChild(progressEl);
  }

  function updateNav() {
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
  }

  function updateProgress() {
    if (progressEl) {
      const pct = slides.length > 1 ? (currentIndex / (slides.length - 1)) * 100 : 100;
      progressEl.style.width = `${pct}%`;
    }
  }

  function applySlideNumbers() {
    slides.forEach((s, i) => {
      const numEl = s.querySelector('.slide-number');
      if (numEl && numEl.dataset.auto !== 'false') {
        numEl.textContent = i + 1;
      }
    });
  }

  /* --- Init on DOMContentLoaded --- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
