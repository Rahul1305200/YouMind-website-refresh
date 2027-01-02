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

	// The sessions and which practice each one carries. Which practice goes with which group of sounds is Keith's starting list of 1 January (TeamHub 195). Which group a session belongs to is our example.
	var SESS = [
		{ id: 'quiet', name: 'Quiet Room', min: 40, line: 'Settling the nervous system', how: 'lying down', prac: 'heart' },
		{ id: 'shore', name: 'Far Shore', min: 51, line: 'Easing into deeper rest', how: 'for bedtime', prac: 'slow', sleep: true },
		{ id: 'sky', name: 'Open Sky', min: 35, line: 'When the mind feels overloaded', how: 'when your head is full', prac: 'heart' },
		{ id: 'inter', name: 'Interlude', min: 15, line: 'A 15-minute break in the day', how: 'any time', prac: 'notice' },
		{ id: 'day', name: 'Daybreak', min: 31, line: 'When emotions run high', how: 'sitting or lying down', prac: 'heart' },
		{ id: 'refuel', name: 'Refuel', min: 61, line: 'Recovery after effort', how: 'lying down' }
	];
	// Keith's starting list: one practice for each group. A group that none of the six sessions above belongs to gets an example sound.
	var PAIRS = [['Sleep', 'slow', 'shore'], ['Anxiety and stress', 'heart', 'quiet'], ['Studying and focus', 'box'], ['Energy', 'energise'], ['Athletic', 'well'], ['Healing and recovery', 'heal'], ['Addiction', 'wave'], ['Meditation and breaks', 'notice', 'inter'], ['Visualization', 'picture']];
	var ALL = SESS.concat(PAIRS.filter(function (p) { return !p[2]; }).map(function (p) { p[2] = 'x-' + p[1]; return { id: p[2], name: p[0], min: 30, how: 'example sound', prac: p[1] }; }));
	// Three kinds of practice behind one button. Words and timing are from Yassine's working page, listed by Keith on 1 January.
	// A practice is a list of steps: words, a line under them, seconds, how full the picture is at the start and at the end, and for the square its side.
	var KIND = {
		breath: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2"/>',
		hand: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
		mind: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>'
	}, kindIcon = function (k) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + KIND[k] + '</svg>'; };
	function breaths(outs, out, count) { return [].concat.apply([], outs.map(function (o, i) { var s = count ? 'Breath ' + (i + 1) + ' of ' + outs.length : ''; return [['Breathe in', s, 4, 0, 1], [out, s, o, 1, 0]]; })); }
	function scene(lines) { return lines.map(function (l, i) { return [l[0], l[1], 10, i % 2 ? 0.6 : 0.4, i % 2 ? 0.4 : 0.6]; }); }
	var CARE = 'Breathe gently. If you feel light-headed, breathe normally for a while.';
	var PRAC = {
		slow: { kind: 'breath', name: 'Slow breath', min: '2 min', lead: 'Lying down. The circle grows as you breathe in for 4 and shrinks as you breathe out, starting at 6 and easing to 8.', care: CARE,
			steps: [['Lie down and get comfortable', 'Let the phone rest beside you.', 6, 0, 0]].concat(breaths([6, 6, 7, 7, 8, 8, 8, 8], 'And slowly out', true), [['Stay heavy and still', '', 6, 0, 0]]) },
		heart: { kind: 'hand', name: 'Hand on heart and belly', short: 'Hand on heart', min: '1¼ min', lead: 'One hand on the heart, the other on the belly. Feel the warmth for a few seconds, then breathe slowly, in 4, out 6.', care: CARE,
			steps: [['One hand on your heart', 'The other hand on your belly.', 5, 0, 0], ['Feel the warmth of your hands', 'Let the touch be kind.', 10, 0, 0.5]].concat(breaths([6, 6, 6, 6, 6], 'Breathe out'), [['You are safe here', '', 4, 0, 0.5]]) },
		box: { kind: 'breath', pic: 'box', name: 'Box breath', min: '1 min', lead: 'A dot travels round a square. In for 4, hold for 4, out for 4, hold for 4. Four rounds.', care: CARE,
			steps: [['Sit tall', 'Follow the dot around the square.', 4, 0, 0, -1]].concat([].concat.apply([], [1, 2, 3, 4].map(function (n) { var t = 'Round ' + n + ' of 4'; return [['Breathe in', t, 4, 0, 1, 0], ['Hold', t, 4, 1, 1, 1], ['Breathe out', t, 4, 1, 0, 2], ['Hold', t, 4, 0, 0, 3]]; })), [['Calm and clear', 'Ready to begin.', 4, 0, 0, -1]]) },
		energise: { kind: 'breath', name: 'Energising breath', min: '1 min', lead: 'Twelve quick, deep breaths, then a pause.', care: 'Sit down for this one. Skip it if you feel anxious, are pregnant, or have heart, lung or seizure problems. Stop at once if you feel dizzy or tingly, and breathe normally.', ok: 'I am sitting, and none of these apply',
			steps: [['Sit upright', '', 4, 0, 0]].concat([].concat.apply([], '............'.split('').map(function () { return [['Deep breath in', 'Quick and full', 2, 0, 1], ['Out', 'Quick and full', 1, 1, 0]]; })), [['Breathe all the way out, and pause', 'Only as long as it is comfortable.', 12, 0, 0], ['Breathe normally', '', 8, 0, 0.3], ['Awake and ready', '', 3, 0.3, 0.3]]) },
		well: { kind: 'mind', name: 'See it go well', min: '1¼ min', lead: 'A short guided rehearsal: the place, the body ready, the start, the hard moment met calmly, a good finish.', care: '',
			steps: scene([['Close your eyes when you are ready', ''], ['See the place', 'The light, the sounds, the ground under you.'], ['Your body is warm and ready', 'Feel it settle.'], ['Watch yourself begin', 'Smooth, at your own pace.'], ['The hard moment comes', 'You meet it calmly, and keep going.'], ['See yourself finish well', 'Notice how it feels.'], ['Open your eyes', 'Bring that feeling with you.']]) },
		heal: { kind: 'breath', name: 'Slow breath', min: '1½ min', lead: 'Rest one hand on the place that hurts or needs care, if you like. Then breathe in for 4 and out for 6, with the circle.', care: CARE,
			steps: [['Rest a hand where it needs care', 'Or let both hands rest.', 8, 0, 0]].concat(breaths([6, 6, 6, 6, 6, 6, 6, 6], 'Breathe out', true), [['Let the body do its work', '', 5, 0, 0]]) },
		// Keith's words of 2 January, word for word. Drafts: Yassine signs off the final ones
		wave: { kind: 'mind', pic: 'wave', name: 'Ride the wave', min: '1½ min', lead: 'Picture the urge as a wave. Notice where you feel it, let it rise and peak, and keep breathing as it falls.', care: 'A short pause before your sound. It is not treatment and does not replace care or support.',
			steps: [[12, 0.05, 0.3], [16, 0.3, 0.9], [14, 0.9, 1], [16, 1, 0.45], [14, 0.45, 0.08], [6, 0.08, 0.05]].map(function (x) { return ['An urge rises and falls, like a wave.', ''].concat(x); }) },
		notice: { kind: 'breath', name: 'Mindful breath', min: '1½ min', lead: 'Notice the breath, and come back when the mind wanders.', care: '', end: 'Press play when you are ready.',
			steps: [['Get comfortable.', 'Close your eyes, or rest them on one spot.', 15, 0.3, 0.3], ['Breathe as you normally do.', 'Notice where you feel it: your nose, chest or belly.', 30, 0.3, 0.4], ['If your mind wanders, that is fine.', 'Come back to the next breath.', 30, 0.4, 0.3], ['Three more breaths, at your own pace.', '', 15, 0.3, 0.3]] },
		picture: { kind: 'mind', name: 'Picture it done', min: '1¼ min', lead: 'A short guided scene: see what you want as if it has already happened, with the details and the feeling of it.', care: '',
			steps: scene([['Close your eyes when you are ready', ''], ['Picture what you want', 'As if it has already happened.'], ['Where are you?', 'See the place clearly.'], ['Who is there with you?', ''], ['What do you hear, and feel?', 'Let the details come.'], ['Stay with the feeling', 'It is already yours.'], ['Open your eyes', '']]) }
	};

	var STEPS = [
		{ t: 'Check-in, profile ready', d: 'Day 0', v: 'checkin', h: 'The profile is ready', p: 'The person finishes the check-in and picks a time for the first session.',
			r: ['The email address is checked as they type.', 'One last question: “When will you have your first session?”', 'The email “Your profile is ready” goes out as soon as the profile is published.', 'Its button signs the person in. No password.', 'Not clicked by 19:00 their time? One more email the same evening.'], s: 'Check-in and email are live today. New: the address check and the signed button in stage 1, the question in stage 2.', n: 'Keith: the consent line and the words of the same-evening email.' },
		{ t: 'First open', d: 'Day 1', v: 'home', h: 'One tap, and the player is there', p: 'The email opens this screen. No password, nothing to look for.',
			r: ['The person picks the session. A tap on one loads it into the player.', 'Three short guides at most, chosen from the person’s own sounds.', 'Then “How to make the most of YouMind”.', 'Profile and Dashboard still ask for the password, once per device.'], s: 'New, after Yassine’s screen of 29 December. Stage 2, The loop.', n: 'Yassine: one line under each session, and the new short guides.' },
		{ t: 'A practice in the player', d: 'Day 1', v: 'practice', h: 'One button, three kinds of practice', p: 'The sound decides which one it opens.', kinds: true,
			r: ['The same button for every kind. Only the icon, the name and the length change.', 'It opens over the player and closes back to it.', 'The profile decides whether a person gets practices.', 'After a practice the person presses play on the sound themselves, as on Yassine’s page.', 'One practice per sound. Its group decides which one, and the person does not choose.', 'The list is a setting: Keith and Yassine change it themselves in the admin.', 'Refuel has none: Yassine’s page gives no practice after a workout.', 'The practice is recorded on its own. It never counts as a session.', 'Later: the shuffle, calming sigh, the grip, if-then intention, left-hand squeeze, slow breath for the breaks, and wish, outcome, obstacle, plan. The grip and if-then intention ask a question first, so they need one more screen.'], s: 'New. Stage 3, Practices. Every practice is a list of timed steps, so a new one of the same kind is words and timing.', n: 'The final list, from the call. Yassine signs off Keith’s words for Ride the wave and Mindful breath. To settle on the call: the safety check of Energising breath, and whether the break sound (Interlude) keeps its practice.' },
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
				: p ? '<button type="button" class="prac' + (view === 'practice' ? ' is-hint' : '') + '" data-go="intro"><i>' + kindIcon(p.kind) + '</i><span><b>' + (p.short || p.name) + '</b><small>' + p.min + ' first</small></span></button>' : '')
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
	// The picture for a hand practice: one hand on the heart, one on the belly
	var hand = function (x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><rect x="-20" y="-13" width="42" height="26" rx="13" fill="#d3fff5"/><path d="M4-5h13M4 1h14M4 7h11" stroke="#5fbfae" stroke-width="2" stroke-linecap="round"/><path d="M-8-10c2-9 9-11 13-9" stroke="#d3fff5" stroke-width="8" stroke-linecap="round"/></g>'; };
	var arm = function (d) { return '<path d="' + d + '" stroke="#155c56" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="#3c9a8d" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>'; };
	var BODY = '<svg class="body" viewBox="0 0 220 220" fill="none"><defs><radialGradient id="warmth"><stop stop-color="#eafffa"/><stop offset=".45" stop-color="#7ff0d8" stop-opacity=".75"/><stop offset="1" stop-color="#7ff0d8" stop-opacity="0"/></radialGradient></defs><path d="M28 232c-4-52-2-90 14-110 12-15 36-22 54-26 8 9 20 9 28 0 18 4 42 11 54 26 16 20 18 58 14 110z" fill="#2b8279"/><path d="M97 68h26v26a13 11 0 0 1-26 0z" fill="#3c9a8d"/><circle cx="110" cy="50" r="27" fill="#3c9a8d" stroke="#1c6a62" stroke-width="3"/><circle class="warm" cx="127" cy="130" r="46" fill="url(#warmth)"/><circle class="warm" cx="108" cy="186" r="46" fill="url(#warmth)"/>' + arm('M48 130c-8 18-14 38-12 56 18 5 36 5 52 2') + arm('M172 130c8 14 14 28 13 42-14-4-28-16-40-30') + hand(106, 186, -4) + hand(128, 130, 214) + '</svg>';
	// The square and the wave, as on Yassine's page
	var BOX = '<svg class="sq" viewBox="0 0 200 200" fill="none"><rect x="30" y="30" width="140" height="140" rx="14" stroke="#5f9f97" stroke-width="3"/><circle id="dot" cx="30" cy="170" r="13" fill="#9df3e2"/></svg>';
	var WAVE = '<svg class="sq" viewBox="0 0 200 200" fill="none"><path id="wave" fill="#46c9b2"/><circle id="me" cx="100" r="8" fill="#eafffd"/></svg>';
	function swell(h, t) { var d = 'M0 200', y = 0; for (var x = 0; x <= 200; x += 5) { y = 170 - 120 * h * Math.exp(-Math.pow((x - 100) / 42, 2)) + 3 * Math.sin(x / 14 + t); d += ' L' + x + ' ' + y.toFixed(1); if (x === 100) $('me').setAttribute('cy', (y - 10).toFixed(1)); } $('wave').setAttribute('d', d + ' L200 200Z'); }
	var shut = '<button type="button" class="x" data-go="shut" aria-label="Close">×</button>';
	function note(go, h, t) { return '<button type="button" class="ntf" data-go="' + go + '"><i><img src="assets/youmind-logo-1.webp" alt=""></i><span><b>' + h + '</b><span>' + t + '</span></span></button>'; }
	function wave() { var o = ''; [30, 60, 90, 50, 75, 100, 65, 40, 85, 55, 95, 70, 35, 60, 45, 25].forEach(function (h) { o += '<i style="--h:' + h + '%"></i>'; }); return '<span aria-hidden="true">' + o + '</span>'; }

	var V = {
		checkin: function () { return '<div class="scr page"><h2>When will you have your first session?</h2>' + opts(TIMES, 'first') + '</div>'; },
		ready: function () { return mail('Congratulations, Jack. Your profile has been created.', '<p>Take a few minutes with it, at your own pace.</p>', 'View my profile', 'open'); },
		home: function () { return home(); },
		practice: function () { return home(); },
		intro: function () { var p = PRAC[S.cur.prac]; return '<div class="dark">' + shut + '<div class="mid"><h2>' + p.name + '</h2><p>' + p.lead + '</p>' + (p.todo ? todo(p.todo) : '') + (p.care ? '<small>' + p.care + '</small>' : '') + '</div>' + btn('big', 'begin', p.ok || 'Begin · ' + p.min) + '</div>'; },
		run: function () {
			var p = PRAC[S.cur.prac], pic = p.kind === 'hand' ? BODY : p.pic === 'box' ? BOX : p.pic === 'wave' ? WAVE : '<div class="orb" id="orb"></div>';
			return '<div class="dark">' + shut + '<div class="mid run"><div class="pic" aria-hidden="true">' + pic + '</div><div class="cue" id="cue"></div><p class="under" id="under"></p><div class="left" id="left"></div></div>' + btn('txt', 'pdone', 'End now') + '</div>';
		},
		pdone: function () { return '<div class="dark">' + shut + '<div class="mid"><h2>Done.</h2><p>' + (PRAC[S.cur.prac].end || 'Now press play on your sound.') + '</p></div>' + btn('big', 'start', 'Start ' + S.cur.name) + btn('txt', 'shut', 'Not now') + '</div>'; },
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
	// Step 3: one tap per kind, so nobody has to look for it in the list
	function kinds() {
		$('kinds').hidden = !STEPS[step].kinds; if ($('kinds').hidden) return;
		$('kinds').innerHTML = [['breath', 'Breathing', 'shore'], ['hand', 'Hand', 'quiet'], ['mind', 'Mind', 'x-picture']].map(function (k) { var p = PRAC[S.cur.prac]; return '<button type="button" data-go="pick" data-id="' + k[2] + '" aria-pressed="' + !!(p && p.kind === k[0]) + '">' + kindIcon(k[0]) + k[1] + '</button>'; }).join('') + '<button type="button" data-go="all">All nine</button>';
	}
	function live(t) { $('live').textContent = t || ''; }
	function show(v, keepStep) {
		view = v; clearInterval(timer);
		if (!keepStep) setStep(STEP_OF[v]);
		$('phone').innerHTML = V[v]();
		if (v === 'run') guide();
		kinds();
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
	// One guide runs every practice: it goes through the steps, and the picture follows
	function guide() {
		var P = PRAC[S.cur.prac], t0 = Date.now(), total = P.steps.reduce(function (n, s) { return n + s[2]; }, 0), now = -1, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
		function tickOn() {
			var t = (Date.now() - t0) / 1000, i = 0, at = t; if (t >= total) { A.pdone(); return; }
			while (at >= P.steps[i][2]) { at -= P.steps[i][2]; i++; }
			var s = P.steps[i], a = 0.5 - 0.5 * Math.cos(Math.PI * at / s[2]); a = s[3] + (s[4] - s[3]) * a;
			if (i !== now) { now = i; $('cue').textContent = s[0]; $('under').textContent = s[1]; }
			if ($('orb') && !still) $('orb').style.transform = 'scale(' + (0.72 + 0.42 * a) + ')';
			if ($('dot')) { var e = still ? 1 : at / s[2], q = s[5] < 0 ? [30, 170] : [[30, 170 - 140 * e], [30 + 140 * e, 30], [170, 30 + 140 * e], [170 - 140 * e, 170]][s[5]]; $('dot').setAttribute('cx', q[0]); $('dot').setAttribute('cy', q[1]); }
			if ($('wave')) swell(still ? s[4] : a, still ? 0 : t * 1.4);
			if (P.kind === 'hand') document.querySelectorAll('.warm').forEach(function (w) { w.style.opacity = 0.25 + 0.75 * a; if (!still) w.style.transform = 'scale(' + (0.7 + 0.5 * a) + ')'; });
			var l = Math.max(0, Math.ceil(total - t)); $('left').textContent = Math.floor(l / 60) + ':' + two(l % 60) + ' left';
		}
		tickOn(); timer = setInterval(tickOn, 60);
	}
	var stop = function () { S.play = false; S.pos = 0; };
	var A = {
		first: function (b) { S.first = b.dataset.t; live(S.first === 'I will choose later' ? '' : 'The first reminder is set: ' + S.first.toLowerCase() + '.'); show('ready'); },
		open: function () { stop(); live('Signed in with one tap. No password asked.'); show(S.count >= 10 ? 'ten' : 'home'); },
		toggle: function () { if (S.play) { S.play = false; live('Paused.'); show('home', step === 2); } else start(); },
		back10: function () { S.pos = Math.max(0, S.pos - 1 / 6); paint(); }, fwd10: function () { S.pos = Math.min(S.cur.min, S.pos + 1 / 6); paint(); },
		pick: function (b) { stop(); $('pairs').close(); S.cur = ALL.filter(function (s) { return s.id === b.dataset.id; })[0]; live(S.cur.prac ? 'Loaded. This one carries a practice: ' + PRAC[S.cur.prac].name + '.' : 'Loaded. This one has no practice, so no button shows.'); show(step === 2 ? 'practice' : step === 7 ? 'ten' : 'home', step === 7); },
		intro: function () { S.play = false; live(''); show('intro'); }, begin: function () { show('run'); },
		all: function () { $('pairs').showModal(); },
		shut: function () { live('Back in the player.'); show('practice'); },
		pdone: function () { live('The practice is recorded. It does not count as a session.'); show('pdone'); },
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
	[$('notes'), $('pairs')].forEach(function (d) { d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); });
	$('pairList').innerHTML = PAIRS.map(function (p) { var q = PRAC[p[1]]; return '<button type="button" data-go="pick" data-id="' + p[2] + '">' + kindIcon(q.kind) + '<span>' + p[0] + '</span><b>' + q.name + '</b></button>'; }).join('');
	$('shutPairs').onclick = function () { $('pairs').close(); };
	jump(Math.max(0, Math.min(7, (parseInt(location.hash.replace('#step-', ''), 10) || 1) - 1)));
})();
