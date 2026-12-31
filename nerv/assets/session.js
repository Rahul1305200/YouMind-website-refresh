// Nerv. x YouMind, one 45-minute session (TeamHub 87). No form, no check-in, no personal data.
(function () {
	'use strict';
	var AUDIO = 'assets/session.mp3';                      // Yassine's file goes here
	var PREVIEW = true;                                    // true: a silent clock runs, for the design review. Set to false when the file is in place
	var ENDS = Date.parse('2027-02-01T00:00:00+05:30');    // access ends on 1 Feb 2027, Sri Lanka time. Take the audio file down that day too
	var LENGTH = 45 * 60;

	// The only thing that is recorded: which session, what happened, when, and how many seconds were played. The developer connects it.
	function record(event) { var data = { session: 'nerv-grounding-45', event: event, at: new Date().toISOString(), seconds: Math.round(now()) }; if (window.sendPlay) window.sendPlay(data); }

	var $ = function (id) { return document.getElementById(id); }, body = document.body, audio = null, clock = 0, tick = 0;
	function now() { return PREVIEW ? clock : audio ? audio.currentTime : 0; }
	function total() { return !PREVIEW && audio && isFinite(audio.duration) && audio.duration > 0 ? audio.duration : LENGTH; }
	function say(h, p) { $('title').textContent = h; $('line').textContent = p; }
	function left() { var m = Math.ceil((total() - now()) / 60); return m > 1 ? m + ' minutes left' : 'One minute left'; }
	function state(s) {
		body.dataset.state = s;
		if (s === 'loading') say('One moment', 'The sound is loading');
		if (s === 'playing') { say('Close your eyes', left()); $('pause').textContent = 'Pause'; }
		if (s === 'paused') { say('Paused', left()); $('pause').textContent = 'Continue'; }
		if (s === 'done') { say('Take your time', 'There is no rush to get up.'); $('how').textContent = ''; $('pause').textContent = 'Listen again'; }
		if (s === 'closed') say('This session has ended', 'Thank you for listening.');
		if (s === 'error') { say('The sound did not load', 'Check your connection, then tap to try again.'); }
		$('skip').hidden = !(PREVIEW && s === 'playing');
	}
	function paint() { document.documentElement.style.setProperty('--p', Math.min(1, now() / total()).toFixed(4)); if (body.dataset.state === 'playing') { var t = left(); if ($('line').textContent !== t) $('line').textContent = t; } }
	function finish() { clearInterval(tick); record('finished'); if (PREVIEW) clock = LENGTH; paint(); state('done'); }

	function play() {
		if (PREVIEW) { clearInterval(tick); tick = setInterval(function () { clock += 1; if (clock >= LENGTH) finish(); else paint(); }, 1000); record('play'); state('playing'); return; }
		if (!audio) {
			audio = new Audio(); audio.preload = 'auto'; audio.src = AUDIO;
			audio.addEventListener('playing', function () { record('play'); state('playing'); });
			audio.addEventListener('pause', function () { if (!audio.ended) { record('pause'); state('paused'); } });
			audio.addEventListener('waiting', function () { $('line').textContent = 'The sound is loading'; });
			audio.addEventListener('timeupdate', paint);
			audio.addEventListener('ended', finish);
			audio.addEventListener('error', function () { audio = null; state('error'); });
			// The name and the buttons on the lock screen: the sound goes on when the phone is locked
			if ('mediaSession' in navigator && window.MediaMetadata) {
				navigator.mediaSession.metadata = new MediaMetadata({ title: 'Your grounding session', artist: 'Nerv. × YouMind' });
				navigator.mediaSession.setActionHandler('play', function () { audio.play(); }); navigator.mediaSession.setActionHandler('pause', function () { audio.pause(); });
			}
		}
		state('loading');
		var p = audio.play(); if (p) p.catch(function () { if (audio) { audio = null; state('error'); } });
	}
	function pause() { if (PREVIEW) { clearInterval(tick); record('pause'); state('paused'); } else audio.pause(); }

	if (Date.now() >= ENDS) { document.documentElement.style.setProperty('--p', 1); state('closed'); return; }
	$('sun').addEventListener('click', play);
	$('pause').addEventListener('click', function () {
		var s = body.dataset.state; if (s === 'playing') return pause();
		if (s === 'done') { clock = 0; if (audio) audio.currentTime = 0; paint(); }
		play();
	});
	$('skip').addEventListener('click', function () { clock = Math.min(LENGTH - 1, clock + 600); paint(); });
	$('skip').hidden = true;
	if (!PREVIEW) addEventListener('pagehide', function () { if (body.dataset.state === 'playing') record('left'); });
})();
