/* Winter theme: falling snow + snowman */
(function () {
    'use strict';

    var SNOWMAN_SVG =
        '<svg id="snowman" viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle cx="60" cy="152" r="44" fill="#fff" stroke="#bcd3ea" stroke-width="2"/>' +
        '<circle cx="60" cy="92" r="32" fill="#fff" stroke="#bcd3ea" stroke-width="2"/>' +
        '<circle cx="60" cy="43" r="24" fill="#fff" stroke="#bcd3ea" stroke-width="2"/>' +
        // hat
        '<rect x="38" y="24" width="44" height="6" rx="2" fill="#1b2a41"/>' +
        '<rect x="45" y="6" width="30" height="20" rx="2" fill="#1b2a41"/>' +
        '<rect x="45" y="19" width="30" height="5" fill="#d64045"/>' +
        // face
        '<circle cx="52" cy="40" r="2.6" fill="#1b2a41"/>' +
        '<circle cx="68" cy="40" r="2.6" fill="#1b2a41"/>' +
        '<polygon points="60,45 82,50 60,53" fill="#f2872b"/>' +
        '<path d="M51 54 Q60 61 69 54" fill="none" stroke="#1b2a41" stroke-width="2" stroke-linecap="round"/>' +
        // scarf
        '<path d="M38 64 Q60 76 82 64 L82 73 Q60 85 38 73 Z" fill="#d64045"/>' +
        '<rect x="70" y="72" width="10" height="26" rx="3" fill="#d64045"/>' +
        // buttons
        '<circle cx="60" cy="104" r="3" fill="#1b2a41"/>' +
        '<circle cx="60" cy="122" r="3" fill="#1b2a41"/>' +
        '<circle cx="60" cy="140" r="3" fill="#1b2a41"/>' +
        // arms
        '<path d="M30 92 L6 74 M14 80 L8 68 M14 80 L4 82" stroke="#6b4423" stroke-width="3" stroke-linecap="round" fill="none"/>' +
        '<path d="M90 92 L114 74 M106 80 L112 68 M106 80 L116 82" stroke="#6b4423" stroke-width="3" stroke-linecap="round" fill="none"/>' +
        '</svg>';

    document.body.insertAdjacentHTML('beforeend', SNOWMAN_SVG);

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    var canvas = document.createElement('canvas');
    canvas.id = 'snowCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, flakes = [];

    function resize() {
        var dpr = window.devicePixelRatio || 1;
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var count = Math.min(160, Math.round(w * h / 9000));
        while (flakes.length < count) flakes.push(makeFlake(true));
        flakes.length = count;
    }

    function makeFlake(randomY) {
        return {
            x: Math.random() * w,
            y: randomY ? Math.random() * h : -10,
            r: 1 + Math.random() * 3,
            speed: 0.4 + Math.random() * 1.2,
            drift: Math.random() * Math.PI * 2,
            alpha: 0.5 + Math.random() * 0.5
        };
    }

    function frame() {
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < flakes.length; i++) {
            var f = flakes[i];
            f.y += f.speed;
            f.drift += 0.01;
            f.x += Math.sin(f.drift) * 0.5;
            if (f.y > h + 10) flakes[i] = f = makeFlake(false);
            ctx.beginPath();
            ctx.fillStyle = 'rgba(255,255,255,' + f.alpha + ')';
            ctx.shadowColor = 'rgba(120,170,220,0.6)';
            ctx.shadowBlur = 3;
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(frame);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(frame);
})();
