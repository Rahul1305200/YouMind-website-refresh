// Bespoke 2.1, sequence mock-up (TeamHub 195). Follows the build plan, working draft 3 (30 Dec 2026), and Yassine's screens of 29 Dec.
// Nothing is saved or sent. Grey boxes mark words that Keith or Yassine still write.
(function () {
	'use strict';
	var $ = function (id) { return document.getElementById(id); };
	var LOGO = '<header><img src="assets/logo.png" alt="YouMind"></header>';
	var I = {
		play: '<svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true"><path d="M7 4.5v13l10.5-6.5z"/></svg>',
		pause: '<svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true"><path d="M6 4.5h3.6v13H6zM12.4 4.5H16v13h-3.6z"/></svg>',
		small: '<svg width="14" height="14" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true"><path d="M7 4.5v13l10.5-6.5z"/></svg>',
		man: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="7.5" r="3.6"/><path d="M4.5 18c.6-3.4 3.2-5 6.5-5s5.9 1.6 6.5 5"/></svg>',
		mic: '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="8" y="3" width="6" height="10" rx="3"/><path d="M5 10.5a6 6 0 0 0 12 0M11 16.5V19"/></svg>',
		go: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5"/></svg>'
	};

	// The sessions and which practice each one carries: Keith's prototype of 30 Dec, page 9 of the plan. Yassine corrects this table.
	var SESS = [
		{ id: 'quiet', name: 'Quiet Room', min: 40, line: 'Settling the nervous system', how: 'lying down', prac: 'exhale' },
		{ id: 'shore', name: 'Far Shore', min: 51, line: 'Easing into deeper rest', how: 'for bedtime', prac: 'pulse', sleep: true },
		{ id: 'sky', name: 'Open Sky', min: 35, line: 'When the mind feels overloaded', how: 'when your head is full', prac: 'reset' },
		{ id: 'inter', name: 'Interlude', min: 15, line: 'A 15-minute break in the day', how: 'any time' },
		{ id: 'day', name: 'Daybreak', min: 31, line: 'When emotions run high', how: 'sitting or lying down', prac: 'exhale' },
		{ id: 'refuel', name: 'Refuel', min: 61, line: 'Recovery after effort', how: 'lying down' }
	];
	var PRAC = {
		exhale: { name: 'Long exhale', min: 1, tag: 'For calm', lead: 'Breathe in for 4 and out for 6, with the circle.', care: 'Stay comfortable and sit or lie down. If you feel light-headed, breathe normally for a while.' },
		pulse: { name: 'Slow pulse', min: 3, tag: 'For sleep', lead: 'Lie down and breathe with the pulse. It starts at your pace and slows down. Your sleep session starts when it ends.', care: 'Breathe gently, through your nose if you can. If you feel light-headed, breathe normally for a while.' },
		reset: { name: 'Reset', min: 2, tag: 'For a busy mind', lead: 'Give your mind’s eye one small thing to do. Turn the shape in your head and tap the one that matches. There is no score.', care: 'For everyday loops and a busy head. It does not replace care from a professional.' }
	};

	var STEPS = [
		{ t: 'Check-in, profile ready', d: 'Day 0', v: 'checkin', h: 'The profile is ready', p: 'The person finishes the check-in and picks a time for the first session.',
			r: ['The email address is checked as they type.', 'One last question: “When will you have your first session?”', 'The email “Your profile is ready” goes out as soon as the profile is published.', 'Its button signs the person in. No password.', 'Not clicked by 19:00 their time? One more email the same evening.'], s: 'Check-in and email are live today. New: the address check and the signed button in stage 1, the question in stage 2.', n: 'Keith: the consent line and the words of the same-evening email.' },
		{ t: 'First open', d: 'Day 1', v: 'home', h: 'One tap, and the player is there', p: 'The email opens this screen. No password, nothing to look for.',
			r: ['The person picks the session. A tap on one loads it into the player.', 'Three short guides at most, chosen from the person’s own sounds.', 'Then “How to make the most of YouMind”.', 'Profile and Dashboard still ask for the password, once per device.'], s: 'New, after Yassine’s screen of 29 December. Stage 2, The loop.', n: 'Yassine: one line under each session, and the new short guides.' },
		{ t: 'A practice in the player', d: 'Day 1', v: 'practice', h: 'A short practice, right beside play', p: 'One minute of breathing before the sound. Tap it on the phone.',
			r: ['The button shows only on a session that carries a practice. Try Interlude: it has none.', 'Far Shore is a sleep session: after its practice the sound starts by itself.', 'The practice is recorded on its own. It never counts as a session.'], s: 'New. Stage 3, Practices.', n: 'Yassine: which practices, how long each one runs, and what triggers it. The table here is Keith’s proposal.' },
		{ t: 'After each session', d: 'Day 1 on', v: 'feel', h: 'One tap to say how it felt', p: 'Then they pick the time of the next session.',
			r: ['“How do you feel now?” Five answers, one tap.', 'A message that fits the answer, with the count towards 10.', 'The next session, set with one more tap.', 'A session counts once half of the track has played.', 'After a sleep session: no question at night. It asks “How did you sleep?” at the next open.'], s: 'New. Stage 2, The loop.', n: 'Yassine: a message for each answer, the answers for sleep, and the hours behind “Tonight” and “Tomorrow morning”.' },
		{ t: 'Back in one tap', d: 'Day 2 on', v: 'lock', h: 'At 9 at night, a reminder', p: 'One tap on it, and their session is open.',
			r: ['How it reminds: an email at the time they chose. A calendar entry too, if they added one.', 'How it opens: signed in, with their last session ready to play.', 'How it is kept: later, an icon on the Home Screen. Notifications are asked for only after the second session.'], s: 'Email and calendar: stage 2. Home Screen icon and notifications: stage 4, after four weeks of clean numbers.', n: 'Our team: test the Home Screen icon and notifications on iPhone.' },
		{ t: 'A word from Yassine', d: 'Session 5 and 10', v: 'five', h: 'A word from Yassine', p: 'A real voice message after session 5, and again after session 10.',
			r: ['It takes the place of the usual message. It is not an extra screen.', 'Ten marks, not a streak: a missed day costs nothing.', 'No number on the screen can go down.'], s: 'New. Stage 2, The loop.', n: 'Yassine: the two voice messages.' },
		{ t: 'When someone goes quiet', d: 'If quiet', v: 'q1', h: 'If they go quiet', p: 'One message, then a different one, then silence.',
			r: ['Never pressed play, 48 hours after the first email: “What stopped you?”', 'No session for 48 hours, after at least one: “We are here”.', 'No session for 5 days: “Keep going”. Then nothing.', 'Every email has one button and an unsubscribe link.'], s: 'New. Stage 2, The loop.', n: 'Keith: “What stopped you” and “We are here”. Yassine: “Keep going”.' },
		{ t: 'The check-in again', d: 'Session 10', v: 'ten', h: 'Ten sessions, then a new check-in', p: 'They see what has changed, and get a new protocol.',
			r: ['The same voice check-in, about a minute of speaking.', 'Their before and after, with one headline.', 'A new protocol, and a new count to 10.'], s: 'New. The day-14 email stays off.', n: 'Still open: what a person who stays under 10 is told. The plan says to wait for the data.' }
	];

	var S, timer = 0, view = '';
	function reset() { S = { count: 0, cur: SESS[0], pos: 0, play: false, feel: '', when: 'Tonight', cal: false, sleep: false, counted: false, first: '' }; }
	reset();
	var two = function (n) { return ('0' + n).slice(-2); };
	var clock = function (m) { return Math.floor(m) + ':' + two(Math.floor((m % 1) * 60)); };
	var HOURS = { 'Tonight': '21:00', 'Tomorrow morning': '08:00', 'Tomorrow evening': '21:00' };
	var btn = function (cls, go, label, extra) { return '<button type="button" class="' + cls + '" data-go="' + go + '"' + (extra || '') + '>' + label + '</button>'; };

	function player() {
		var c = S.cur, p = PRAC[c.prac], on = S.play || S.pos > 0;
		return '<section class="pl" aria-label="Player"><h2>' + c.name + '</h2><div class="sub">' + c.min + ' min · ' + c.how + '</div>'
			+ '<div class="ctl"><button type="button" class="play" data-go="toggle" aria-label="' + (S.play ? 'Pause' : 'Play') + '">' + (S.play ? I.pause : I.play) + '</button>'
			+ (on ? '<div class="skip"><button type="button" data-go="back10">−10</button><button type="button" data-go="fwd10">+10</button></div>'
				: p ? '<button type="button" class="prac' + (view === 'practice' ? ' is-hint' : '') + '" data-go="intro"><i></i><span><b>' + p.name + '</b><small>' + p.min + ' min first</small></span></button>' : '')
			+ '</div><div class="bar"><i id="fill" style="width:' + S.pos / c.min * 100 + '%"></i></div><div class="time"><span id="pos">' + clock(S.pos) + '</span><span>' + c.min + ':00</span></div>'
			+ (on ? btn('end', 'end', 'End session') : '') + '</section>';
	}
	function home(sheet, banner) {
		return '<div class="scr"><div class="hd">YouMind<span>' + S.count + ' of 10</span></div>'
			+ (banner ? '<button type="button" class="ban" data-go="again"><i>' + I.mic + '</i><span><b>Your check-in is ready</b><small>See how you have changed</small></span></button>' : '')
			+ player() + '<h3 class="sec">Your sessions</h3>'
			+ SESS.map(function (s) { return '<button type="button" class="row' + (s === S.cur ? ' is-on' : '') + '" data-go="pick" data-id="' + s.id + '"><span><b>' + s.name + '</b><small>' + s.line + '</small></span><small>' + s.min + ' min</small></button>'; }).join('')
			+ '<h3 class="sec">For you this week</h3><div class="vids">' + [1, 2, 3].map(function () { return '<i>' + I.play + '</i>'; }).join('') + '</div></div>'
			+ '<div class="tabs" aria-hidden="true"><b>Sessions</b><span>Guidance</span><span>Dashboard</span><span>Support</span></div>' + (sheet ? '<div class="dim"></div><section class="sheet">' + sheet + '</section>' : '');
	}
	var opts = function (list, go) { return list.map(function (t) { return btn('opt', go, t, ' data-t="' + t + '"'); }).join(''); };
	var TIMES = ['Tonight', 'Tomorrow morning', 'Tomorrow evening', 'I will choose later'];
	var todo = function (t) { return '<p class="todo">' + t + '</p>'; };
	var ten = function () { var o = ''; for (var i = 0; i < 10; i++) o += '<i' + (i < S.count ? ' class="on"' : '') + '></i>'; return '<div class="ten" aria-hidden="true">' + o + '</div><p>' + S.count + ' of 10 sessions</p>'; };
	function mail(h, body, cta, go) { return '<div class="scr mail">' + LOGO + '<div class="in"><h2>' + h + '</h2>' + body + (cta ? btn('big', go, cta) : '') + '<small>Unsubscribe</small></div></div>'; }
	var shut = '<button type="button" class="x" data-go="shut" aria-label="Close">×</button>';
	function note(go, h, t) { return '<button type="button" class="ntf" data-go="' + go + '"><i><img src="assets/youmind-logo-1.webp" alt=""></i><span><b>' + h + '</b><span>' + t + '</span></span></button>'; }
	function wave() { var o = ''; [30, 60, 90, 50, 75, 100, 65, 40, 85, 55, 95, 70, 35, 60, 45, 25].forEach(function (h) { o += '<i style="--h:' + h + '%"></i>'; }); return '<span aria-hidden="true">' + o + '</span>'; }

	var V = {
		checkin: function () { return '<div class="scr page"><h2>When will you have your first session?</h2>' + opts(TIMES, 'first') + '</div>'; },
		ready: function () { return mail('Congratulations, Jack. Your profile has been created.', '<p>Take a few minutes with it, at your own pace.</p>', 'View my profile', 'open'); },
		home: function () { return home(); },
		practice: function () { return home(); },
		intro: function () { var p = PRAC[S.cur.prac]; return '<div class="dark">' + shut + '<div class="mid"><h2>' + p.name + '</h2><p>' + p.lead + '</p><small>' + p.care + '</small></div>' + btn('big', 'begin', 'Begin · ' + p.min + ' min') + '</div>'; },
		run: function () { var p = PRAC[S.cur.prac]; if (S.cur.prac === 'reset') return '<div class="dark">' + shut + '<div class="mid"><h2>Turning shapes</h2><p>They play here, as in Keith’s prototype.</p></div>' + btn('big', 'pdone', 'Finish') + '</div>'; return '<div class="dark">' + shut + '<div class="mid"><div class="orb" id="orb"></div><div class="cue" id="cue">Breathe in</div><div class="left" id="left">' + p.min + ':00</div></div>' + btn('txt', 'pdone', 'End now') + '</div>'; },
		pdone: function () { return '<div class="dark">' + shut + '<div class="mid"><h2>Done.</h2></div>' + btn('big', 'start', 'Start ' + S.cur.name) + btn('txt', 'shut', 'Not now') + '</div>'; },
		feel: function () { return home('<h2>How do you feel now?</h2>' + opts(['Much calmer', 'A little calmer', 'Same', 'A little more tense', 'Much more tense'], 'felt')); },
		slept: function () { return home('<h2>How did you sleep?</h2>' + todo('Yassine writes the answers.') + btn('big', 'felt', 'Go on', ' data-t="sleep"')); },
		msg: function () { return home((/calmer/.test(S.feel) && S.count === 1 && S.counted ? '<h2>Calmer after your first session.</h2>' : '<h2>Thank you.</h2>' + todo('Yassine writes a message for this answer.')) + ten() + btn('big', 'next', 'Done')); },
		five: function () { return home('<h2>A word from Yassine</h2><div class="voice"><i>' + I.play + '</i>' + wave() + '</div>' + ten() + btn('big', S.count >= 10 ? 'toten' : 'next', 'Done')); },
		next: function () { return home('<h2>When is your next session?</h2>' + opts(TIMES, 'when')); },
		saved: function () { return home('<h2>' + S.when + ' at ' + HOURS[S.when] + '</h2><p>' + (S.cal ? 'Added to your calendar.' : 'We will send you a reminder.') + '</p>' + btn('big', 'wait', 'Done') + (S.cal ? '' : btn('txt', 'cal', 'Add to my calendar'))); },
		lock: function () { return '<div class="dark lock"><div class="day">' + S.when + '</div><div class="clock">' + (HOURS[S.when] || '21:00') + '</div>' + note('remind', 'Your session', S.cur.name + ', ' + S.cur.min + ' min') + (S.cal ? note('open', 'Calendar', 'Tap to listen') : '') + '</div>'; },
		remind: function () { return mail('Jack, your session is ready.', '<p>' + S.cur.name + ', ' + S.cur.min + ' min.</p>', 'Open my session', 'open'); },
		morning: function () { return '<div class="dark lock"><div class="day">The next morning</div><div class="clock">07:30</div>' + note('slept', 'Open YouMind', 'No question was asked at night') + '</div>'; },
		q1: function () { return mail('Jack, what stopped you?', '<div style="height:10px"></div>' + opts(['I have not had time', 'I was not sure how to start', 'I could not open my page', 'Something else'], 'q2')); },
		q2: function () { return mail('We are here', todo('Keith writes this email.'), 'Open my session', 'q3'); },
		q3: function () { return mail('Jack, keep going.', '<p>The big changes are still ahead of you. Your session is one tap away.</p>', 'Open my session', 'silence'); },
		silence: function () { return '<div class="dark"><div class="mid"><h2>Then nothing.</h2><p>No more emails. The portal stays open for them.</p></div>' + btn('big', 'open', 'If they come back') + '</div>'; },
		ten: function () { return home('', true); },
		again: function () { return '<div class="scr page is-mid"><h2>Tell us how you are now</h2><p>About a minute of speaking.</p><div class="mic">' + I.mic + '</div>' + btn('big', 'change', 'I am done') + '</div>'; },
		change: function () { return '<div class="scr page"><h2>Then and now</h2><div class="ba"><div>First check-in<i></i></div><div>Today<i></i></div></div>' + todo('One headline goes here, from the two check-ins.') + btn('big', 'fresh', 'See my new protocol') + '</div>'; }
	};
	var STEP_OF = { checkin: 0, ready: 0, home: 1, practice: 2, intro: 2, run: 2, pdone: 2, feel: 3, slept: 3, msg: 3, next: 3, saved: 3, morning: 3, lock: 4, remind: 4, five: 5, q1: 6, q2: 6, q3: 6, silence: 6, ten: 7, again: 7, change: 7 };

	var step = 0;
	function live(t) { $('live').textContent = t || ''; }
	function show(v, keepStep) {
		view = v; clearInterval(timer);
		if (!keepStep) setStep(STEP_OF[v]);
		$('phone').innerHTML = V[v]();
		if (v === 'run' && S.cur.prac !== 'reset') breathe();
		if (S.play) run();
	}
	function setStep(n) {
		step = n; var s = STEPS[n];
		$('count').textContent = (n + 1) + ' of 8'; $('title').textContent = s.h; $('line').textContent = s.p;
		$('prev').hidden = !n; $('next').textContent = n < 7 ? 'Next' : 'Start again'; document.body.classList.toggle('is-night', n === 4);
		document.querySelectorAll('#path button').forEach(function (b, i) { b.classList.toggle('is-done', i < n); if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
		$('noteBody').innerHTML = '<h2>' + (n + 1) + '. ' + s.t + '</h2><h3>The rules</h3><ul>' + s.r.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><h3>When we build it</h3><p>' + s.s + '</p><h3>Still needed</h3><p>' + s.n + '</p>';
	}
	// The phone keeps its real shape and is scaled to the height of the window
	function fit() { document.documentElement.style.setProperty('--k', Math.max(0.6, Math.min(1.15, (innerHeight - 58) / 740)).toFixed(3)); }
	addEventListener('resize', fit); fit();
	// Each step can be opened by itself, so it sets the person to the right moment first
	function jump(n) {
		reset(); live('');
		if (n === 3) { S.count = 1; S.counted = true; S.pos = 40; }
		if (n === 4) S.count = 1;
		if (n === 5) { S.count = 5; S.counted = true; S.pos = 40; }
		if (n === 6) S.count = 0;
		if (n === 7) S.count = 10;
		show(STEPS[n].v);
	}
	// The session: 2 minutes of the track pass in each second
	function run() {
		clearInterval(timer);
		timer = setInterval(function () {
			var was = S.pos; S.pos = Math.min(S.cur.min, S.pos + 0.5); paint();
			if (was < S.cur.min / 2 && S.pos >= S.cur.min / 2) live('Half of the track has played. This session counts.');
			if (S.pos >= S.cur.min) { S.play = false; end(); }
		}, 250);
	}
	function paint() { var f = $('fill'); if (!f) return; f.style.width = S.pos / S.cur.min * 100 + '%'; $('pos').textContent = clock(S.pos); }
	function start() { S.play = true; if (S.pos >= S.cur.min) S.pos = 0; if (!S.pos) S.pos = 0.5; live(S.pos < S.cur.min / 2 ? 'Playing. In this demo 2 minutes pass each second.' : ''); show('home', view === 'practice' || step === 2); }
	function end() {
		var half = S.pos >= S.cur.min / 2; S.play = false; S.counted = half; if (half) S.count = Math.min(10, S.count + 1);
		live(half ? 'Counted: ' + S.count + ' of 10.' : 'Less than half was played. It is recorded, and the count stays at ' + S.count + '.');
		S.sleep = !!S.cur.sleep; show(S.sleep ? 'morning' : 'feel');
	}
	// In 4, out 6. The slow pulse and the reset show the same moment here; their full versions are in Keith's prototype
	function breathe() {
		var t0 = Date.now(), total = PRAC[S.cur.prac].min * 60, o = $('orb'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
		timer = setInterval(function () {
			var t = (Date.now() - t0) / 1000, k = t % 10, up = k < 4, a = up ? k / 4 : 1 - (k - 4) / 6; a = 0.5 - 0.5 * Math.cos(Math.PI * a);
			if (!still) o.style.transform = 'scale(' + (0.72 + 0.42 * a) + ')';
			$('cue').textContent = up ? 'Breathe in' : 'Breathe out'; var l = Math.max(0, Math.ceil(total - t)); $('left').textContent = Math.floor(l / 60) + ':' + two(l % 60) + ' left';
			if (t >= total) A.pdone();
		}, 60);
	}
	var stop = function () { S.play = false; S.pos = 0; };
	var A = {
		first: function (b) { S.first = b.dataset.t; live(S.first === 'I will choose later' ? '' : 'The first reminder is set: ' + S.first.toLowerCase() + '.'); show('ready'); },
		open: function () { stop(); live('Signed in with one tap. No password asked.'); show(S.count >= 10 ? 'ten' : 'home'); },
		toggle: function () { if (S.play) { S.play = false; live('Paused.'); show('home', step === 2); } else start(); },
		back10: function () { S.pos = Math.max(0, S.pos - 1 / 6); paint(); }, fwd10: function () { S.pos = Math.min(S.cur.min, S.pos + 1 / 6); paint(); },
		pick: function (b) { stop(); S.cur = SESS.filter(function (s) { return s.id === b.dataset.id; })[0]; live(S.cur.prac ? 'Loaded. This one carries a practice: ' + PRAC[S.cur.prac].name + '.' : 'Loaded. This one has no practice, so no button shows.'); show(step === 2 ? 'practice' : step === 7 ? 'ten' : 'home', step === 7); },
		intro: function () { S.play = false; live(''); show('intro'); }, begin: function () { show('run'); },
		shut: function () { live('Back in the player.'); show('practice'); },
		pdone: function () { if (S.cur.sleep) { S.pos = 0; live(S.cur.name + ' starts by itself. The practice is recorded, not counted.'); S.play = true; S.pos = 0.5; show('home', true); } else { live('The practice is recorded. It does not count as a session.'); show('pdone'); } },
		start: function () { S.pos = 0; start(); }, end: end,
		felt: function (b) { S.feel = b.dataset.t; show(S.counted && (S.count === 5 || S.count === 10) ? 'five' : 'msg'); },
		next: function () { show('next'); }, toten: function () { live(''); stop(); show('ten'); },
		when: function (b) { S.when = b.dataset.t; if (HOURS[S.when]) show('saved'); else { S.when = 'Tonight'; live('No time chosen, so no reminder is sent.'); stop(); show('home'); } },
		cal: function () { S.cal = true; show('saved'); }, wait: function () { stop(); live('At the time they chose.'); show('lock'); },
		slept: function () { S.pos = 0; show('slept'); }, home: function () { stop(); live(''); show('home'); },
		fresh: function () { reset(); live('A new protocol, and a new count to 10.'); show('home'); }
	};
	document.addEventListener('click', function (e) {
		var j = e.target.closest('[data-step]'); if (j) { jump(+j.dataset.step); return; }
		var b = e.target.closest('[data-go]'); if (!b) return; var k = b.dataset.go;
		if (A[k]) A[k](b); else { live(k === 'q2' ? '48 hours without a session.' : k === 'q3' ? '5 days without a session.' : ''); show(k); }
	});
	$('path').innerHTML = STEPS.map(function (s, i) { return '<button type="button" data-step="' + i + '" aria-label="Step ' + (i + 1) + ': ' + s.t + '" title="' + s.t + '"></button>'; }).join('');
	$('next').onclick = function () { jump((step + 1) % 8); }; $('prev').onclick = function () { jump(step - 1); };
	$('openNotes').onclick = function () { $('notes').showModal(); }; $('shutNotes').onclick = function () { $('notes').close(); };
	$('notes').addEventListener('click', function (e) { if (e.target === this) this.close(); });
	jump(Math.max(0, Math.min(7, (parseInt(location.hash.replace('#step-', ''), 10) || 1) - 1)));
})();
