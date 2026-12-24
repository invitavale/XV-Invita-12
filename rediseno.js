/* Rediseño v56 — calendario "¡Agéndalo!" que marca el día de los XV */
(function () {
    'use strict';
    var YEAR = 2027, MONTH = 11, DAY = 19;   // mes empieza en 0: 11 = diciembre

    function buildCalendar() {
        var grid = document.getElementById('rCalGrid');
        if (!grid) return;
        var html = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(function (d) {
            return '<span class="r-cal-h">' + d + '</span>';
        }).join('');
        var first = new Date(YEAR, MONTH, 1).getDay();      // 0 = domingo
        var offset = (first + 6) % 7;                        // semana empieza en lunes
        var days = new Date(YEAR, MONTH + 1, 0).getDate();
        for (var i = 0; i < offset; i++) html += '<span></span>';
        for (var d = 1; d <= days; d++) {
            html += d === DAY
                ? '<span class="r-cal-d on" aria-current="date"><i>' + d + '</i></span>'
                : '<span class="r-cal-d">' + d + '</span>';
        }
        grid.innerHTML = html;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildCalendar);
    else buildCalendar();
})();

/* v9 — efectos al hacer scroll: portada (parallax + zoom suave) y foto del lugar (parallax) */
(function () {
    'use strict';
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function init() {
        var hero = document.querySelector('.hero-section');
        var heroImgs = hero ? hero.querySelectorAll('.hero-photo, .hero-photo-blur') : [];
        var heroText = hero ? hero.querySelector('.hero-text') : null;
        var dir = document.querySelector('.r-dir-photo');
        var dirImg = dir ? dir.querySelector('img') : null;
        var ticking = false;

        if (dir && 'IntersectionObserver' in window) {
            new IntersectionObserver(function (entries, obs) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
                });
            }, { threshold: 0.15 }).observe(dir);
        } else if (dir) { dir.classList.add('in'); }

        function update() {
            ticking = false;
            var vh = window.innerHeight;
            if (hero) {
                var h = hero.offsetHeight || vh;
                var y = Math.min(Math.max(window.scrollY, 0), h);
                var p = y / h;
                var t = 'translate3d(0,' + (y * 0.35).toFixed(1) + 'px,0) scale(' + (1 + p * 0.12).toFixed(4) + ')';
                for (var i = 0; i < heroImgs.length; i++) heroImgs[i].style.transform = t;
                if (heroText) heroText.style.opacity = (1 - p * 1.6).toFixed(3);
            }
            if (dirImg) {
                var r = dir.getBoundingClientRect();
                if (r.bottom > 0 && r.top < vh) {
                    var q = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
                    dirImg.style.transform = 'translate3d(0,' + (q * 14).toFixed(1) + 'px,0)';
                }
            }
        }
        function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
