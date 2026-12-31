// Start a clinic pilot, for the live site too: the list "When would you like to go live?" and the session lengths.
(function () {
	'use strict';
	// The next three months from today, then the last choice ("Later") as it is
	var list = document.querySelector('select[data-months]');
	if (list) {
		var o = list.options, now = new Date(), names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
		for (var i = 1; i < 4; i++) { var m = new Date(now.getFullYear(), now.getMonth() + i, 1); o[i].text = o[i].value = names[m.getMonth()] + ' ' + m.getFullYear(); }
	}
	// The two lists as designed, with icons (a <span>, because the site resets every <button> in a widget). The real <select> stays under it: the form, its check and Contact Form 7 use that one
	document.querySelectorAll('.cp-form select').forEach(function (sel, n) {
		var wrap = document.createElement('span'), btn = document.createElement('span'), ul = document.createElement('ul'), at = -1, typed = '', timer, name = sel.closest('label').firstChild.textContent.trim();
		wrap.className = 'cp-pick cp-pick--' + sel.name; btn.tabIndex = 0; btn.className = 'cp-pick-btn'; ul.className = 'cp-pick-list'; ul.id = 'cp-list-' + n; ul.hidden = true;
		btn.setAttribute('role', 'combobox'); btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', ul.id); ul.setAttribute('role', 'listbox'); ul.setAttribute('aria-label', name);
		[].slice.call(sel.options, 1).forEach(function (o, i) { var li = document.createElement('li'); li.id = ul.id + '-' + i; li.setAttribute('role', 'option'); li.dataset.i = i + 1; li.textContent = o.text; ul.appendChild(li); });
		var items = [].slice.call(ul.children);
		sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel); wrap.appendChild(btn); wrap.appendChild(ul); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
		function show() { var i = sel.selectedIndex; btn.textContent = sel.options[i].text; btn.setAttribute('aria-label', name + ': ' + sel.options[i].text); btn.classList.toggle('is-set', i > 0); btn.dataset.i = i; items.forEach(function (li, k) { li.setAttribute('aria-selected', String(k + 1 === i)); }); }
		function move(k) { at = Math.max(0, Math.min(items.length - 1, k)); items.forEach(function (li, j) { li.classList.toggle('is-at', j === at); }); btn.setAttribute('aria-activedescendant', items[at].id); items[at].scrollIntoView({ block: 'nearest' }); }
		function open(v) { ul.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if (v) move(Math.max(0, sel.selectedIndex - 1)); else btn.removeAttribute('aria-activedescendant'); }
		function pick(k) { sel.selectedIndex = k + 1; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); open(false); btn.focus(); }
		btn.addEventListener('click', function (e) { e.preventDefault(); open(ul.hidden); });
		btn.addEventListener('keydown', function (e) {
			var k = e.key, shut = ul.hidden;
			if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (shut) open(true); else move(at + (k === 'ArrowDown' ? 1 : -1)); }
			else if (!shut && (k === 'Home' || k === 'End')) { e.preventDefault(); move(k === 'Home' ? 0 : items.length - 1); }
			else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (shut) open(true); else pick(at); }
			else if (!shut && k === 'Escape') { e.preventDefault(); open(false); }
			else if (k === 'Tab') open(false);
			else if (k.length === 1 && /\S/.test(k)) { clearTimeout(timer); typed += k.toLowerCase(); timer = setTimeout(function () { typed = ''; }, 700); var f = items.findIndex(function (li) { return li.textContent.toLowerCase().indexOf(typed) === 0; }); if (f > -1) { if (shut) open(true); move(f); } }
		});
		ul.addEventListener('click', function (e) { e.preventDefault(); var li = e.target.closest('li'); if (li) pick(+li.dataset.i - 1); });
		ul.addEventListener('mousemove', function (e) { var li = e.target.closest('li'); if (li && items.indexOf(li) !== at) { items.forEach(function (x) { x.classList.remove('is-at'); }); at = items.indexOf(li); li.classList.add('is-at'); btn.setAttribute('aria-activedescendant', li.id); } });
		document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) open(false); });
		sel.addEventListener('change', show); sel.addEventListener('focus', function () { btn.focus(); });
		if (sel.form) sel.form.addEventListener('reset', function () { setTimeout(show); });
		show();
	});
	// At least one session length
	var boxes = document.querySelectorAll('.cp-form input[name^="lengths"]');
	function need() { var any = [].some.call(boxes, function (b) { return b.checked; }); if (boxes[0]) boxes[0].required = !any; }
	[].forEach.call(boxes, function (b) { b.addEventListener('change', need); });
	document.querySelectorAll('.cp-form form').forEach(function (f) { f.addEventListener('reset', function () { setTimeout(need); }); });
	need();
})();
