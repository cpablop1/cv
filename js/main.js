(function () {
    'use strict';

    var header = document.getElementById('site-header');
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Menú móvil */
    function setMenu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        nav.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    links.forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setMenu(false);
            toggle.focus();
        }
    });

    /* Estilo del header al hacer scroll */
    function onScroll() {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Enlace activo según la sección visible */
    if ('IntersectionObserver' in window) {
        var targets = links.map(function (link) {
            return document.getElementById(link.getAttribute('href').slice(1));
        });

        var navObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                links.forEach(function (link) {
                    var active = link.getAttribute('href') === '#' + entry.target.id;
                    link.classList.toggle('is-active', active);
                    if (active) { link.setAttribute('aria-current', 'true'); }
                    else { link.removeAttribute('aria-current'); }
                });
            });
        }, { rootMargin: '-35% 0px -55% 0px' });

        targets.forEach(function (target) { if (target) { navObserver.observe(target); } });
    }

    /* Botón "Expandir todo" para los casos de estudio (mejora progresiva) */
    var cases = document.querySelector('[data-cases]');
    if (cases) {
        var details = cases.querySelectorAll('details');
        var bar = document.createElement('div');
        var button = document.createElement('button');

        bar.className = 'case-tools-bar';
        button.type = 'button';
        button.className = 'btn btn-outline btn-sm btn-toggle-all';
        button.textContent = 'Expandir todo';
        bar.appendChild(button);
        cases.parentNode.insertBefore(bar, cases);

        button.addEventListener('click', function () {
            var expand = button.textContent === 'Expandir todo';
            details.forEach(function (item) { item.open = expand; });
            button.textContent = expand ? 'Contraer todo' : 'Expandir todo';
        });
    }

    /* Aparición suave al hacer scroll: el contenido se muestra siempre si falla el observer */
    if ('IntersectionObserver' in window && !reduceMotion) {
        var items = document.querySelectorAll('.card, .hero-inner, .section-title');
        var revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        items.forEach(function (item) {
            item.classList.add('reveal');
            revealObserver.observe(item);
        });
    }
})();
