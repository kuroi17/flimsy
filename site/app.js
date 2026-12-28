(() => {
  'use strict';

  const announcer = document.getElementById('copy-announcer');

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = '';
    window.requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  // 1-click copy buttons (Hero pill + Quickstart code panes)
  const copyButtons = document.querySelectorAll('.copy-trigger');
  copyButtons.forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await copyText(value);
        const label = btn.querySelector('.copy-label');
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        announce('Copied to clipboard');
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          btn.classList.remove('is-copied');
          if (label) label.textContent = 'Copy';
        }, 1800);
      } catch {
        announce('Copy failed');
      }
    });
  });

  // Hero macOS Showcase Switcher Tabs
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const showcaseImg = document.getElementById('showcase-image');
  const showcaseAddress = document.getElementById('showcase-address');
  const showcaseCaption = document.getElementById('showcase-caption');
  const showcaseViewport = document.getElementById('showcase-viewport');

  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('is-active')) return;

      showcaseTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      const nextSrc = tab.getAttribute('data-src');
      const nextAlt = tab.getAttribute('data-alt');
      const nextAddress = tab.getAttribute('data-address');
      const nextCaption = tab.getAttribute('data-caption');

      if (showcaseViewport) {
        showcaseViewport.setAttribute('aria-labelledby', tab.id);
      }
      if (showcaseAddress && nextAddress) {
        showcaseAddress.textContent = nextAddress;
      }
      if (showcaseCaption && nextCaption) {
        showcaseCaption.textContent = nextCaption;
      }

      if (showcaseImg && nextSrc) {
        showcaseImg.classList.add('is-swapping');
        const swap = () => {
          showcaseImg.classList.remove('is-swapping');
        };
        showcaseImg.addEventListener('load', swap, { once: true });
        showcaseImg.addEventListener('error', swap, { once: true });
        showcaseImg.src = nextSrc;
        if (nextAlt) showcaseImg.alt = nextAlt;
        if (showcaseImg.complete) {
          window.requestAnimationFrame(swap);
        }
      }
    });
  });

  // Interactive 3-Step Quickstart Tabs
  const qsTabs = document.querySelectorAll('.qs-tab');
  const qsPanels = document.querySelectorAll('.qs-panel');

  qsTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-qs');
      if (!target) return;

      qsTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });

      qsPanels.forEach((panel) => {
        const isMatch = panel.getAttribute('data-qs-panel') === target;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });

  // Mobile navigation toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }
})();
