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
	var CALM = 'How calm do you feel right now?';

	var $ = function (id) { return document.getElementById(id); }, A = {}, at = 0;
	var STEPS = ['welcome', 'consent'].concat(QS.map(function (x, i) { return 'q' + i; }), ['before', 'listen', 'after', 'diary', 'thanks']);
	var big = function (t, extra) { return '<button type="button" class="big" data-next' + (extra || '') + '>' + t + '</button>'; };
	// A row of numbers, as radio buttons, with a word at each end
	function scale(name, from, to, low, high) {
		var o = ''; for (var i = from; i <= to; i++) o += '<label><input type="radio" name="' + name + '" value="' + i + '"' + (A[name] === String(i) ? ' checked' : '') + '><span>' + i + '</span></label>';
		return '<div class="scale n' + (to - from + 1) + '">' + o + '</div><div class="ends" aria-hidden="true"><span><b>' + from + '</b> ' + low + '</span><span><b>' + to + '</b> ' + high + '</span></div>';
	}
	function ask(name, h, from, to, low, high, tag) { return '<fieldset class="ask"><legend>' + (tag ? '<small>' + tag + '</small>' : '') + '<h1>' + h + '</h1></legend>' + scale(name, from, to, low, high) + '</fieldset>' + big('Next', A[name] === undefined ? ' disabled' : ''); }

	// The diary: each row is set with minus and plus. Empty until the first tap, so the page suggests no answer
	var two = function (n) { return ('0' + n).slice(-2); }, clockTime = function (m) { m = (m + 1440) % 1440; return two(Math.floor(m / 60)) + ':' + two(m % 60); };
	var ROWS = [
		{ k: 'bed', t: 'I went to bed at', start: 1320, by: 15, show: clockTime, turn: true },
		{ k: 'asleep', t: 'I fell asleep after', start: 15, by: 5, min: 0, max: 240, show: function (v) { return v + ' min'; } },
		{ k: 'awake', t: 'I woke up in the night', start: 0, by: 1, min: 0, max: 20, show: function (v) { return v === 1 ? '1 time' : v + ' times'; } },
		{ k: 'up', t: 'I got up at', start: 360, by: 15, show: clockTime, turn: true }
	];
	var I = { minus: '<path d="M5 11h12"/>', plus: '<path d="M5 11h12M11 5v12"/>' }, ico = function (p) { return '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' + p + '</svg>'; };
	function diary() {
		return '<h1>Good morning</h1><p class="lead">How was your night?</p><div class="rows">' + ROWS.map(function (r) {
			return '<div class="row" role="group" aria-label="' + r.t + '"><b>' + r.t + '</b><div><button type="button" data-row="' + r.k + '" data-by="-1" aria-label="Less">' + ico(I.minus) + '</button><output id="v-' + r.k + '" aria-live="polite">' + (A[r.k] === undefined ? '–' : r.show(A[r.k])) + '</output><button type="button" data-row="' + r.k + '" data-by="1" aria-label="More">' + ico(I.plus) + '</button></div></div>';
		}).join('') + '</div><fieldset class="ask rate"><legend><h2>How well did you sleep?</h2></legend>' + scale('rating', 0, 10, 'Very badly', 'Very well') + '</fieldset>' + big('Done', full() ? '' : ' disabled');
	}
	function full() { return A.rating !== undefined && ROWS.every(function (r) { return A[r.k] !== undefined; }); }

	// The player
	var audio = null, clock = 0, tick = 0, state = 'ready', drag = false;
	var PLAY = '<svg class="i-play" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M13 8v24l19-12z"/></svg><svg class="i-pause" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M11 8h6.5v24H11zM22.5 8H29v24h-6.5z"/></svg>';
	function player() {
		return '<div class="play-top"><h1>Your sleep sound</h1><p class="lead" id="say">Put on your headphones and press play.</p></div>'
			+ '<div class="disc"><button type="button" id="play" aria-label="Play">' + PLAY + '</button></div>'
			+ (PREVIEW ? '<div class="time"><span id="pos">0:00</span></div><p class="silent">This preview has no sound yet.</p>' : '<input type="range" id="seek" min="0" max="100" value="0" step="1" aria-label="Position in the sound"><div class="time"><span id="pos">0:00</span><span id="len"></span></div>')
			+ '<p class="care">Listen at a comfortable volume. Never while driving or doing anything that needs full attention.</p>' + big('I have listened', A.played ? '' : ' disabled');
	}
	var mins = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + two(s % 60); };
	function paint() {
		if (!$('pos')) return; var t = PREVIEW ? clock : audio ? audio.currentTime : 0; $('pos').textContent = mins(t);
		if (PREVIEW || !audio || !isFinite(audio.duration)) return; $('len').textContent = mins(audio.duration); $('seek').max = Math.floor(audio.duration); if (!drag) $('seek').value = t; $('seek').style.setProperty('--v', t / audio.duration * 100 + '%');
	}
	function setState(s) {
		state = s; if (!$('play')) return; document.body.classList.toggle('is-playing', s === 'playing'); $('play').setAttribute('aria-label', s === 'playing' ? 'Pause' : 'Play');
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
	function stop() { clearInterval(tick); if (audio) audio.pause(); state = 'ready'; document.body.classList.remove('is-playing'); }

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
			if (q[1]) return ask('q' + i, q[0], 0, 10, q[1], q[2], 'Question ' + (i + 1) + ' of ' + QS.length);
			return '<fieldset class="ask"><legend><small>Question ' + (i + 1) + ' of ' + QS.length + '</small><h1>' + q[0] + '</h1></legend><div class="scale n4">' + DAYS.map(function (d) { return '<label><input type="radio" name="q' + i + '" value="' + d + '"' + (A['q' + i] === d ? ' checked' : '') + '><span>' + d + '</span></label>'; }).join('') + '</div></fieldset>' + big('Next', A['q' + i] === undefined ? ' disabled' : '');
		};
	});

	function show(n, moved) {
		if (STEPS[at] === 'listen' && n !== at) stop();
		at = Math.max(0, Math.min(STEPS.length - 1, n)); var s = STEPS[at], m = $('screen');
		document.body.dataset.step = s.replace(/\d+/, ''); m.innerHTML = V[s](); scrollTo(0, 0);
		$('back').hidden = !at || s === 'thanks'; $('progress').hidden = !at || s === 'thanks'; var p = Math.round(at / (STEPS.length - 1) * 100); $('progress').setAttribute('aria-valuenow', p); $('progress').firstElementChild.style.width = p + '%';
		if (s === 'listen') { clock = PREVIEW ? 0 : clock; paint(); }
		if (moved) { m.focus({ preventScroll: true }); try { history.pushState({ n: at }, '', '#' + (at + 1)); } catch (e) { /* opened as a file */ } }
	}
	$('help').innerHTML = '<b>Need help?</b> <span>' + PHONE + '</span>';

	document.addEventListener('click', function (e) {
		var b = e.target.closest('button'); if (!b) return;
		if (b.id === 'back') { show(at - 1, true); return; } if (b.id === 'play') { toggle(); return; } if (b.id === 'again') { A = {}; clock = 0; if (audio) audio.currentTime = 0; show(0, true); return; }
		if (b.dataset.row) {
			var r = ROWS.filter(function (x) { return x.k === b.dataset.row; })[0], v = A[r.k];
			v = v === undefined ? r.start : v + r.by * b.dataset.by; v = r.turn ? (v + 1440) % 1440 : Math.max(r.min, Math.min(r.max, v));
			A[r.k] = v; $('v-' + r.k).textContent = r.show(v); document.querySelector('[data-next]').disabled = !full(); return;
		}
		if (b.hasAttribute('data-next')) show(at + 1, true);
	});
	document.addEventListener('change', function (e) {
		var t = e.target;
		if (t.type === 'radio') { A[t.name] = t.value; document.querySelector('[data-next]').disabled = STEPS[at] === 'diary' ? !full() : false; }
		if (t.id === 'consent') { A.consent = t.checked; document.querySelector('[data-next]').disabled = !t.checked; }
		if (t.id === 'seek') { drag = false; if (audio) audio.currentTime = +t.value; paint(); }
	});
	document.addEventListener('input', function (e) { if (e.target.id === 'code') { A.code = e.target.value.trim(); document.querySelector('#codeForm .big').disabled = !A.code; } if (e.target.id === 'seek') { drag = true; $('pos').textContent = mins(+e.target.value); e.target.style.setProperty('--v', e.target.value / e.target.max * 100 + '%'); } });
	document.addEventListener('submit', function (e) { e.preventDefault(); if (A.code) show(1, true); });
	addEventListener('popstate', function (e) { show(e.state ? e.state.n : (parseInt(location.hash.slice(1), 10) || 1) - 1); });
	var first = (parseInt(location.hash.slice(1), 10) || 1) - 1; try { history.replaceState({ n: first }, '', first ? '#' + (first + 1) : location.pathname + location.search); } catch (e) { /* opened as a file */ }
	show(first);
})();
