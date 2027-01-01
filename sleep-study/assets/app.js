// Sleep study demo for Soerojo Hospital (TeamHub 230). It shows the flow only: nothing is saved and nothing is sent.
(function () {
	'use strict';
	var AUDIO = 'assets/sleep.mp3';              // Yassine's sleep track of 1 January, 50 minutes (a 192 kbps copy of the file in source)
	var PREVIEW = false;                         // true: a silent clock runs, for when there is no file
	var PHONE = '[clinic phone number]';         // the number of the clinic, from the study team

	// YouMind's standard questions on sleep, stress and energy, version 1, start round (Keith, TeamHub 174 and 230). Exactly as written.
	// A question with two words has a 0 to 10 scale, with a word at each end. The others have the four answers of DAYS.
	var DAYS = ['None', '1–2', '3–4', '5–7'];
	var QS = [
		['Thinking about the past 7 nights, how well did you sleep overall?', 'very badly', 'very well'],
		['Thinking about the past 7 days, how stressed did you feel overall?', 'not at all', 'extremely'],
		['Thinking about the past 7 days, how was your energy during the day overall?', 'very low', 'very high'],
		['On how many of the past 7 nights did it take you more than 30 minutes to fall asleep?'],
		['On how many of the past 7 nights did you wake in the night and struggle to get back to sleep?'],
		['On how many of the past 7 nights did you sleep less than 7 hours?'],
		['On how many of the past 7 days did you feel you had more to deal with than you could manage?'],
		['On how many of the past 7 days did you find it hard to switch off at the end of the day?'],
		['On how many of the past 7 days did you notice tension in your body, such as tight shoulders, a clenched jaw or shallow breathing?'],
		['On how many of the past 7 days did stress make it hard to concentrate?']
	];
	// A week as seven dots: how many nights or days the answer means
	function week(n) { var full = [0, 1, 3, 5][n], maybe = [0, 2, 4, 7][n], o = ''; for (var i = 1; i <= 7; i++) o += '<i' + (i <= full ? ' class="on"' : i <= maybe ? ' class="on may"' : '') + '></i>'; return '<b class="week" aria-hidden="true">' + o + '</b>'; }
	var CALM = 'How calm do you feel right now?';

	var $ = function (id) { return document.getElementById(id); }, A = {}, at = 0;
	var STEPS = ['welcome', 'consent'].concat(QS.map(function (x, i) { return 'q' + i; }), ['before', 'listen', 'after', 'diary', 'thanks']);
	var big = function (t, extra) { return '<button type="button" class="big" data-next' + (extra || '') + '>' + t + '</button>'; };
	// A row of numbers, as radio buttons, with a word at each end
	function scale(name, from, to, low, high) {
		var o = ''; for (var i = from; i <= to; i++) o += '<label><input type="radio" name="' + name + '" value="' + i + '"' + (A[name] === String(i) ? ' checked' : '') + '><span>' + i + '</span></label>';
		return '<div class="scale n' + (to - from + 1) + '">' + o + '</div><div class="ends" aria-hidden="true"><span><b>' + from + '</b> ' + low + '</span><span><b>' + to + '</b> ' + high + '</span></div>';
	}
	function ask(name, h, from, to, low, high, tag) { return '<fieldset class="ask"><legend>' + '<h1>' + h + '</h1>' + (tag ? '<p class="lead">' + tag + '</p>' : '') + '</legend>' + scale(name, from, to, low, high) + '</fieldset>' + big('Next', A[name] === undefined ? ' disabled' : ''); }

	// The morning diary: one question at a time, mostly one tap. A time is a ruler to slide, with minus and plus for the last 15 minutes
	var two = function (n) { return ('0' + n).slice(-2); }, clockTime = function (m) { m = (m + 1440) % 1440; return two(Math.floor(m / 60)) + ':' + two(m % 60); };
	var ROWS = [
		{ k: 'bed', t: 'I went to bed at', from: 1080, to: 1800, start: 1320, show: clockTime },
		{ k: 'asleep', t: 'I fell asleep after', pick: [5, 10, 15, 30, 45, 60], show: function (v) { return v + (v === 60 ? '+' : '') + ' min'; } },
		{ k: 'awake', t: 'I woke up in the night', ask: 'How many times?', pick: [0, 1, 2, 3, 4, 5], show: function (v) { return v === 1 ? '1 time' : v + (v === 5 ? '+' : '') + ' times'; }, tile: function (v) { return v + (v === 5 ? '+' : ''); } },
		{ k: 'up', t: 'I got up at', from: 120, to: 720, start: 360, show: clockTime }
	], piece = 'bed', row = function (k) { return ROWS.filter(function (x) { return x.k === k; })[0]; }, TICK = 15;
	function diary() { return '<div id="now"></div>' + big('Next'); }
	function ready() { var n = document.querySelector('[data-next]'), r = row(piece); n.textContent = r ? 'Next' : 'Done'; n.disabled = r ? !!r.pick && A[piece] === undefined : !full(); }
	function open(k) {
		piece = k; var r = row(k), h;
		if (!r) h = '<fieldset class="ask rate"><legend><h1>How well did you sleep?</h1></legend>' + scale('rating', 0, 10, 'Very badly', 'Very well') + '</fieldset>';
		else if (r.pick) h = '<fieldset class="ask"><legend><h1>' + r.t + '</h1>' + (r.ask ? '<p class="lead">' + r.ask + '</p>' : '') + '</legend><div class="scale tiles p' + r.pick.length + '">' + r.pick.map(function (v) { return '<label><input type="radio" name="' + k + '" value="' + v + '"' + (A[k] === v ? ' checked' : '') + '><span>' + (r.tile || r.show)(v) + '</span></label>'; }).join('') + '</div></fieldset>';
		else {
			h = '<h1>' + r.t + '</h1><output class="dial" id="dial" aria-live="polite"></output><div class="ruler"><div class="strip" id="strip" tabindex="0" role="slider" aria-label="' + r.t + '" aria-valuemin="' + r.from + '" aria-valuemax="' + r.to + '"><div>';
			for (var m = r.from; m <= r.to; m += 15) h += '<i' + (m % 60 ? '' : ' class="h"') + '>' + (m % 60 ? '' : '<u>' + clockTime(m) + '</u>') + '</i>'; h += '</div></div></div>';
		}
		$('now').innerHTML = '<div>' + h + '</div>'; ready(); if (r && !r.pick) ruler(r); Scene.morning(['bed', 'asleep', 'awake', 'up', 'rating'].indexOf(k) / 4);
	}
	function later() { var n = ROWS.filter(function (r) { return A[r.k] === undefined; })[0]; open(n ? n.k : 'rating'); }
	function onward() { var o = ['bed', 'asleep', 'awake', 'up', 'rating']; open(o[o.indexOf(piece) + 1]); }
	// The ruler scrolls like any list, so a finger can swipe it. A mouse can drag it, and the arrow keys work too
	var setTime = null;
	function ruler(r) {
		var s = $('strip'), v = A[r.k] === undefined ? r.start : A[r.k], quiet = 0, drag = null; if (v < r.from) v += 1440;
		function say() { $('dial').textContent = r.show(v); s.setAttribute('aria-valuenow', v); s.setAttribute('aria-valuetext', r.show(v)); }
		function keep() { A[r.k] = v; }
		setTime = function (to, calm) { v = Math.max(r.from, Math.min(r.to, to)); say(); keep(); quiet = Date.now() + 450; s.scrollTo({ left: (v - r.from) / 15 * TICK, behavior: calm ? 'auto' : 'smooth' }); };
		say(); quiet = Date.now() + 200; s.scrollLeft = (v - r.from) / 15 * TICK;
		s.addEventListener('scroll', function () { if (Date.now() < quiet) return; var n = r.from + Math.round(s.scrollLeft / TICK) * 15; if (n !== v) { v = n; say(); keep(); } });
		s.addEventListener('keydown', function (e) { var d = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 60, PageDown: -60 }[e.key]; if (d) { e.preventDefault(); setTime(v + d); } });
		s.addEventListener('pointerdown', function (e) { quiet = 0; if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, l: s.scrollLeft, far: 0 }; s.setPointerCapture(e.pointerId); s.classList.add('drag'); });
		s.addEventListener('pointermove', function (e) { if (!drag) return; drag.far = Math.max(drag.far, Math.abs(e.clientX - drag.x)); s.scrollLeft = drag.l - (e.clientX - drag.x); });
		function up(e) { if (!drag) return; var box = s.getBoundingClientRect(), tap = drag.far < 4; drag = null; s.classList.remove('drag'); setTime(tap ? v + Math.round((e.clientX - box.left - box.width / 2) / TICK) * 15 : v); }
		s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up); A_default = function () { if (A[r.k] === undefined) keep(); };
	}
	var A_default = function () {};
	function full() { return A.rating !== undefined && ROWS.every(function (r) { return A[r.k] !== undefined; }); }

	// The player
	var audio = null, clock = 0, tick = 0, state = 'ready', drag = false;
	var PLAY = '<svg class="i-play" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M13 8v24l19-12z"/></svg><svg class="i-pause" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M11 8h6.5v24H11zM22.5 8H29v24h-6.5z"/></svg>';
	function player() {
		return '<div class="play-top"><h1>Your sleep sound</h1><p class="lead" id="say">Put on your headphones and press play.</p></div>'
			+ '<div class="disc"><canvas id="rings" aria-hidden="true"></canvas><button type="button" id="play" aria-label="Play">' + PLAY + '</button></div>'
			+ (PREVIEW ? '<div class="time"><span id="pos">0:00</span></div><p class="silent">This preview has no sound yet.</p>' : '<input type="range" id="seek" min="0" max="100" value="0" step="1" aria-label="Position in the sound"><div class="time"><span id="pos">0:00</span><span id="len"></span></div>')
			+ '<p class="care">Listen at a comfortable volume. Never while driving or doing anything that needs full attention.</p>' + big('I have listened', A.played ? '' : ' disabled');
	}
	var mins = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + two(s % 60); };
	function paint() {
		if (!$('pos')) return; var t = PREVIEW ? clock : audio ? audio.currentTime : 0; $('pos').textContent = mins(t);
		if (PREVIEW || !audio || !isFinite(audio.duration)) return; $('len').textContent = mins(audio.duration); $('seek').max = Math.floor(audio.duration); if (!drag) $('seek').value = t; $('seek').style.setProperty('--v', t / audio.duration * 100 + '%');
	}
	function setState(s) {
		state = s; if (!$('play')) return; document.body.classList.toggle('is-playing', s === 'playing'); Scene.sound(s === 'playing', function () { return PREVIEW ? clock : audio ? audio.currentTime : 0; }); $('play').setAttribute('aria-label', s === 'playing' ? 'Pause' : 'Play');
		$('say').textContent = { ready: 'Put on your headphones and press play.', loading: 'The sound is loading.', playing: 'Lie back and close your eyes.', paused: 'Paused. Press play to go on.', done: 'The sound has ended.', error: 'The sound did not load. Check your connection and press play again.' }[s];
		if (s === 'playing') { A.played = true; var n = document.querySelector('[data-next]'); if (n) n.disabled = false; }
	}
	function toggle() {
		if (state === 'playing') { if (PREVIEW) { clearInterval(tick); setState('paused'); } else audio.pause(); return; }
		if (PREVIEW) { clearInterval(tick); tick = setInterval(function () { clock++; paint(); }, 1000); setState('playing'); return; }
		if (!audio) {
			audio = new Audio(AUDIO); audio.preload = 'auto';
			audio.addEventListener('playing', function () { setState('playing'); }); audio.addEventListener('pause', function () { if (!audio.ended) setState('paused'); });
			audio.addEventListener('timeupdate', paint); audio.addEventListener('loadedmetadata', paint); audio.addEventListener('ended', function () { setState('done'); });
			audio.addEventListener('error', function () { audio = null; setState('error'); });
			if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: 'Your sleep sound', artist: 'YouMind' });
		}
		setState('loading'); var p = audio.play(); if (p) p.catch(function () { if (audio && audio.paused && state === 'loading') setState('error'); });
	}
	function stop() { clearInterval(tick); if (audio) audio.pause(); state = 'ready'; document.body.classList.remove('is-playing'); Scene.sound(false); }

	var V = {
		welcome: function () { return '<div class="names"><span>Soerojo Hospital</span><i aria-hidden="true">×</i><img src="assets/logo.png" alt="YouMind"></div><h1>Welcome</h1><p class="lead">You are taking part in a sleep study.</p><form id="codeForm"><label for="code">Enter your study code</label><input id="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" value="' + (A.code || '').replace(/[&"<>]/g, '') + '"><button class="big" type="submit"' + (A.code ? '' : ' disabled') + '>Start</button></form>'; },
		consent: function () { return '<h1>Your consent</h1><p class="lead">The study team has explained the study to you.</p><label class="tick"><input type="checkbox" id="consent"' + (A.consent ? ' checked' : '') + '><i aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 10.5 3.8 3.8 7.4-8.3"/></svg></i><span>I have signed the consent form with the study team</span></label>' + big('Next', A.consent ? '' : ' disabled'); },
		before: function () { return ask('before', CALM, 1, 7, 'Not calm', 'Very calm', 'Before you listen'); },
		listen: player,
		after: function () { return ask('after', CALM, 1, 7, 'Not calm', 'Very calm', 'After listening'); },
		diary: diary,
		thanks: function () { return '<h1>Thank you</h1><p class="lead">That is all for today.</p><button type="button" class="again" id="again">Start the demo again</button>'; }
	};
	QS.forEach(function (q, i) {
		V['q' + i] = function () {
			if (q[1]) return ask('q' + i, q[0], 0, 10, q[1], q[2]);
			return '<fieldset class="ask"><legend><h1>' + q[0] + '</h1></legend><div class="scale n4">' + DAYS.map(function (d, n) { return '<label><input type="radio" name="q' + i + '" value="' + d + '"' + (A['q' + i] === d ? ' checked' : '') + '><span>' + d + week(n) + '</span></label>'; }).join('') + '</div></fieldset>' + big('Next', A['q' + i] === undefined ? ' disabled' : '');
		};
	});

	function show(n, moved) {
		if (STEPS[at] === 'listen' && n !== at) stop();
		var was = at; at = Math.max(0, Math.min(STEPS.length - 1, n)); var s = STEPS[at], m = $('screen');
		document.body.dataset.step = s.replace(/\d+/, ''); m.innerHTML = V[s](); scrollTo(0, 0); m.className = moved ? n < was ? 'in back-in' : 'in' : ''; if (s === 'diary') { Scene.go(s, 0, moved); if (A.rating !== undefined && full()) open('rating'); else later(); }
		$('back').hidden = !at || s === 'thanks'; $('progress').hidden = !at || s === 'thanks'; var p = Math.round(at / (STEPS.length - 1) * 100); $('progress').setAttribute('aria-valuenow', p); $('progress').firstElementChild.style.width = p + '%';
		$('count').textContent = /^q/.test(s) ? 'Question ' + (+s.slice(1) + 1) + ' of ' + QS.length : s === 'diary' ? 'Good morning' : '';
		Scene.go(s, /^q/.test(s) ? (+s.slice(1) + 1) / QS.length : 0, moved);
		if (s === 'listen') { clock = PREVIEW ? 0 : clock; paint(); }
		if (moved) { m.focus({ preventScroll: true }); try { history.pushState({ n: at }, '', '#' + (at + 1)); } catch (e) { /* opened as a file */ } }
	}
	$('help').innerHTML = '<b>Need help?</b> <span>' + PHONE + '</span>';

	document.addEventListener('click', function (e) {
		var b = e.target.closest('button'); if (!b) return;
		if (b.id === 'back') { var i = ['bed', 'asleep', 'awake', 'up', 'rating'].indexOf(piece); if (STEPS[at] === 'diary' && i > 0) { open(ROWS[i - 1].k); return; } show(at - 1, true); return; } if (b.id === 'play') { toggle(); return; } if (b.id === 'again') { A = {}; piece = 'bed'; clock = 0; if (audio) audio.currentTime = 0; show(0, true); return; }
		if (STEPS[at] === 'diary' && b.hasAttribute('data-next') && piece !== 'rating') { if (!row(piece).pick) A_default(); onward(); return; }
		if (b.hasAttribute('data-next')) show(at + 1, true);
	});
	// One tap on a tile is the answer: the next question comes by itself. With the arrow keys the person presses Next
	document.addEventListener('click', function (e) { var k = e.target.name; if (e.detail && e.target.type === 'radio' && STEPS[at] === 'diary' && row(k)) setTimeout(function () { if (STEPS[at] === 'diary' && piece === k) onward(); }, 420); });
	document.addEventListener('change', function (e) {
		var t = e.target;
		if (t.type === 'radio') { A[t.name] = row(t.name) ? +t.value : t.value; if (STEPS[at] === 'diary') { ready(); } else document.querySelector('[data-next]').disabled = false; }
		if (t.id === 'consent') { A.consent = t.checked; document.querySelector('[data-next]').disabled = !t.checked; }
		if (t.id === 'seek') { drag = false; if (audio) audio.currentTime = +t.value; paint(); }
	});
	document.addEventListener('input', function (e) { if (e.target.id === 'code') { A.code = e.target.value.trim(); document.querySelector('#codeForm .big').disabled = !A.code; } if (e.target.id === 'seek') { drag = true; $('pos').textContent = mins(+e.target.value); e.target.style.setProperty('--v', e.target.value / e.target.max * 100 + '%'); } });
	document.addEventListener('submit', function (e) { e.preventDefault(); if (A.code) show(1, true); });
	addEventListener('popstate', function (e) { show(e.state ? e.state.n : (parseInt(location.hash.slice(1), 10) || 1) - 1); });
	var first = (parseInt(location.hash.slice(1), 10) || 1) - 1; try { history.replaceState({ n: first }, '', first ? '#' + (first + 1) : location.pathname + location.search); } catch (e) { /* opened as a file */ }
	show(first);
})();
