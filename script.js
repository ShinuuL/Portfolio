/* Toggle de idioma PT ⇄ EN — zero dependências.
   Elementos traduzíveis usam atributos data-pt / data-en.
   Preferência persistida em localStorage; padrão: PT-BR. */
(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-lang';
  var toggleBtn = document.getElementById('lang-toggle');

  function currentLang() {
    return document.documentElement.lang.toLowerCase().indexOf('en') === 0 ? 'en' : 'pt';
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll('[data-pt]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-pt');
      if (value !== null) {
        el.textContent = value;
      }
    }

    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    if (toggleBtn) {
      toggleBtn.textContent = lang === 'en' ? 'PT' : 'EN';
      toggleBtn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Switch language to Portuguese' : 'Mudar idioma para inglês'
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* localStorage indisponível (modo privado etc.) — segue sem persistir */
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (err) {
    /* localStorage indisponível — usa padrão PT-BR */
  }

  applyLang(saved === 'en' ? 'en' : 'pt');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      applyLang(currentLang() === 'en' ? 'pt' : 'en');
    });
  }

  if (
    window.IntersectionObserver &&
    window.matchMedia &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    var revealElements = document.querySelectorAll(
      '.hero .container, .section, .project-card, .project-list-item'
    );
    var observer = new IntersectionObserver(function (entries, activeObserver) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          activeObserver.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    document.body.classList.add('motion-enabled');
    for (var j = 0; j < revealElements.length; j++) {
      revealElements[j].classList.add('reveal-on-scroll');
      observer.observe(revealElements[j]);
    }
  }
})();
