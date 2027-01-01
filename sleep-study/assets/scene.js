// The picture behind the pages: one evening among the mountains of Magelang. It shows the time of day, never an answer.
var Scene = (function () {
	'use strict';
	var $ = function (id) { return document.getElementById(id); }, B = document.body, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
	var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

	// A mountain is steep at the top and runs out flat, like a volcano. Hills are slow waves with a little roughness
	function ridge(f, rough, cls, id) {
		var n = rnd() * 9, d = 'M-1800 420'; for (var x = -1800; x <= 4800; x += 12) { var y = f(x) + rough * (Math.sin(x / 31 + n) + 0.6 * Math.sin(x / 13 + n * 3) + 0.35 * Math.sin(x / 6.1 + n * 5)); d += 'L' + x + ' ' + (420 - y).toFixed(1); }
		d += 'L4800 420z'; return '<path class="' + cls + '" d="' + d + '"/><path class="haze" d="' + d + '"/>';
	}
	var peak = function (x, c, h, w) { var d = Math.abs(x - c); return h * Math.exp(-Math.pow(d / w, 0.86)); };
	var far = function (x) { return Math.min(300, 96 + peak(x, 1585, 236, 150)) - (Math.abs(x - 1585) < 13 ? 5 : 0) + peak(x, 1130, 120, 190) + peak(x, 2250, 170, 200) + peak(x, 560, 180, 190) + peak(x, 2820, 120, 170) + peak(x, -150, 130, 200) + peak(x, -950, 190, 190) + peak(x, 3500, 190, 200) + peak(x, 4200, 120, 190); };
	$('hills').innerHTML = '<defs><linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient></defs><g class="g1">' + ridge(far, 1.1, 'r1') + '</g><g class="g2">' + ridge(function (x) { return 104 + 34 * Math.sin(x / 210 + 1.2) + 20 * Math.sin(x / 96); }, 1.8, 'r2') + '</g><g class="g3">' + ridge(function (x) { return 62 + 26 * Math.sin(x / 168 + 3.1) + 13 * Math.sin(x / 71 + 1); }, 2.2, 'r3') + '</g>';
	(function () { var o = ''; for (var i = 0; i < 110; i++) o += '<circle class="t' + i % 3 + '" cx="' + (rnd() * 100).toFixed(2) + '%" cy="' + (Math.pow(rnd(), 1.3) * 78).toFixed(2) + '%" r="' + (0.5 + rnd() * rnd() * 1.5).toFixed(2) + '"/>'; $('stars').innerHTML = o; })();

	var time = '', part = 0;
	// The land rises to just above the words, so the words always stand on calm ground
	function level() {
		var first = document.querySelector('#screen h1'); if (!first) return; var y = first.getBoundingClientRect().top + scrollY; if (time === 'listen') y = innerHeight * 0.93;
		// The whole mountain always fits in the sky above the words
		$('land').style.transform = 'translateY(' + Math.round(y) + 'px)'; $('land').style.setProperty('--s', Math.max(0.42, Math.min(time === 'listen' ? 0.8 : innerWidth < 700 ? 1 : 1.5, (y - (time === 'welcome' ? 110 : 64)) / 312)).toFixed(3));
	}
	function go(step, p, moved) {
		time = step; part = p; var q = /^q/.test(step), day = step === 'welcome' ? 0 : step === 'consent' ? 0.04 : q ? 0.06 + 0.84 * p : step === 'before' ? 1 : step === 'listen' ? 1.12 : step === 'after' ? 1.2 : step === 'diary' ? 1.5 : 1.62;
		B.dataset.sky = q || step === 'welcome' || step === 'consent' ? 'day' : step === 'before' ? 'late' : step === 'listen' || step === 'after' ? 'night' : 'dawn';
		B.style.setProperty('--p', q ? p.toFixed(3) : B.dataset.sky === 'day' ? 0 : 1); B.style.setProperty('--walk', day.toFixed(3));
		B.classList.toggle('no-move', !moved); level(); if (!moved) requestAnimationFrame(function () { requestAnimationFrame(function () { B.classList.remove('no-move'); }); });
	}
	addEventListener('resize', level); if (document.fonts) document.fonts.ready.then(level);

	// The rings around the moon. They follow the loudness of the real track, measured four times a second (level.txt).
	// The sound itself is not touched, so it goes on when the phone is locked
	var C = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', env = '', raf = 0, N = 9, phase = 0, last = 0, now = null, shown = 0;
	fetch(ROOT + 'assets/level.txt').then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { env = t; }).catch(function () {});
	function loud(t) { if (!env) return 0.5; var i = Math.max(0, t * 4), a = Math.floor(i), v = function (k) { return C.indexOf(env[Math.min(env.length - 1, k)]) / 61; }; return v(a) + (v(a + 1) - v(a)) * (i - a); }
	function draw(ms) {
		raf = 0; var c = $('rings'); if (!c) return; var dt = Math.min(0.1, (ms - (last || ms)) / 1000); last = ms; shown += ((now ? 1 : 0) - shown) * Math.min(1, dt * 1.6);
		var k = Math.min(2, devicePixelRatio || 1), w = c.clientWidth; if (c.height !== Math.round(w * k)) c.width = c.height = Math.round(w * k);
		var g = c.getContext('2d'), R = w / 2, r0 = $('play').clientWidth / 2 - 3, t = now ? now() : 0; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, w); g.translate(R, R); phase += dt / 15;
		for (var i = 0; i < N; i++) {
			var f = (phase + i / N) % 1, v = loud(t - f * 6), r = r0 + (R - r0 - 6) * f, a = Math.pow(1 - f, 1.25) * Math.min(1, f * 14) * (0.1 + 0.9 * v) * shown; if (a < 0.004) continue;
			g.beginPath(); for (var s = 0; s <= 72; s++) { var q = s / 72 * 6.2832, z = r * (1 + 0.016 * v * (Math.sin(3 * q + phase * 9 + i) + 0.7 * Math.sin(5 * q - phase * 13 + i * 2))); g[s ? 'lineTo' : 'moveTo'](Math.cos(q) * z, Math.sin(q) * z); }
			g.strokeStyle = 'rgba(190,255,243,' + a.toFixed(3) + ')'; g.lineWidth = 1 + 5 * v * (1 - f); g.stroke();
		}
		c.parentNode.style.setProperty('--loud', (now ? loud(t) * shown : 0).toFixed(3));
		if (now || shown > 0.01) raf = requestAnimationFrame(draw); else last = 0;
	}
	function sound(on, clock) { now = on ? clock : null; if (!$('rings')) { shown = 0; return; } if (still) { now = null; return; } if (!raf) { last = 0; raf = requestAnimationFrame(draw); } }
	// The sun comes up a little with each question of the diary
	function morning(p) { B.style.setProperty('--up', p.toFixed(2)); level(); }
	return { go: go, sound: sound, morning: morning };
})();
