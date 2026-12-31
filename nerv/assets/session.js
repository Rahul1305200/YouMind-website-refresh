// Nerv. x YouMind, one 45-minute session (TeamHub 87). No form, no check-in, no personal data.
(function () {
	'use strict';
	var AUDIO = 'assets/session.mp3';                      // Yassine's file goes here
	var PREVIEW = true;                                    // true: a silent clock runs, for the design review. Set to false when the file is in place
	var ENDS = Date.parse('2027-02-01T00:00:00+05:30');    // access ends on 1 Feb 2027, Sri Lanka time. Take the audio file down that day too
	var LENGTH = 45 * 60;

	var $ = function (id) { return document.getElementById(id); }, body = document.body, audio = null, clock = 0, tick = 0, played = 0, last = 0, drag = false;
	// The only thing that is recorded: which session, what happened, when, and how many seconds were really played. The developer connects it.
	function record(event) { if (window.sendPlay) window.sendPlay({ session: 'nerv-grounding-45', event: event, at: new Date().toISOString(), seconds: Math.round(played) }); }
	function now() { return PREVIEW ? clock : audio ? audio.currentTime : 0; }
	function total() { return !PREVIEW && audio && isFinite(audio.duration) && audio.duration > 0 ? audio.duration : LENGTH; }
	function time(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
	var WORDS = { ready: ['Your grounding session', 'Put on your headphones, lie back and press play.'], loading: ['Your grounding session', 'The sound is loading.'], playing: ['Close your eyes', ''], paused: ['Paused', 'Press play to go on.'], done: ['Take your time', 'There is no rush to get up.'], closed: ['This session has ended', 'Thank you for listening.'], error: ['The sound did not load', 'Check your connection, then press play again.'] };
	function state(s) { body.dataset.state = s; $('title').textContent = WORDS[s][0]; $('line').textContent = WORDS[s][1]; $('play').setAttribute('aria-label', s === 'playing' ? 'Pause' : s === 'done' ? 'Listen again' : 'Play'); }
	function paint(at) {
		var t = at === undefined ? now() : at, d = total(), p = Math.min(1, t / d);
		document.documentElement.style.setProperty('--p', p.toFixed(4)); $('pos').textContent = time(t); $('len').textContent = time(d);
		$('bar').max = Math.round(d); $('bar').style.setProperty('--v', p * 100 + '%'); $('bar').setAttribute('aria-valuetext', time(t) + ' of ' + time(d)); if (!drag) $('bar').value = t;
	}
	function go(t) { t = Math.max(0, Math.min(total() - 1, t)); if (PREVIEW) clock = t; else if (audio) audio.currentTime = t; last = t; if (body.dataset.state === 'done') state('paused'); paint(t); }
	function finish() { clearInterval(tick); if (PREVIEW) clock = LENGTH; record('finished'); paint(); state('done'); }

	function play() {
		if (body.dataset.state === 'done') { clock = 0; if (audio) audio.currentTime = 0; }
		last = now();
		if (PREVIEW) { clearInterval(tick); tick = setInterval(function () { clock += 1; played += 1; if (clock >= LENGTH) finish(); else if (!drag) paint(); }, 1000); record('play'); state('playing'); paint(); return; }
		if (!audio) {
			audio = new Audio(); audio.preload = 'auto'; audio.src = AUDIO;
			audio.addEventListener('playing', function () { if (body.dataset.state !== 'playing') record('play'); state('playing'); });
			audio.addEventListener('pause', function () { if (!audio.ended) { record('pause'); state('paused'); } });
			audio.addEventListener('waiting', function () { $('line').textContent = 'The sound is loading.'; });
			audio.addEventListener('timeupdate', function () { var t = audio.currentTime, d = t - last; if (d > 0 && d < 2) played += d; last = t; if (!drag) paint(); });
			audio.addEventListener('ended', finish);
			audio.addEventListener('error', function () { audio = null; state('error'); });
			// The name and the buttons on the lock screen: the sound goes on when the phone is locked
			if ('mediaSession' in navigator && window.MediaMetadata) {
				var m = navigator.mediaSession; m.metadata = new MediaMetadata({ title: 'Your grounding session', artist: 'Nerv. × YouMind' });
				m.setActionHandler('play', function () { audio.play(); }); m.setActionHandler('pause', function () { audio.pause(); });
			}
		}
		state('loading');
		var p = audio.play(); if (p) p.catch(function () { if (audio) { audio = null; state('error'); } });
	}
	function pause() { if (PREVIEW) { clearInterval(tick); record('pause'); state('paused'); } else audio.pause(); }

	if (Date.now() >= ENDS) { document.documentElement.style.setProperty('--p', 1); state('closed'); return; }
	$('play').addEventListener('click', function () { if (body.dataset.state === 'playing') pause(); else if (body.dataset.state !== 'loading') play(); });
	$('back').addEventListener('click', function () { go(now() - 10); });
	$('fwd').addEventListener('click', function () { go(now() + 30); });
	$('bar').addEventListener('input', function () { drag = true; paint(+this.value); });
	$('bar').addEventListener('change', function () { drag = false; go(+this.value); });
	if (!PREVIEW) addEventListener('pagehide', function () { if (body.dataset.state === 'playing') record('left'); });
	paint(0);
})();
