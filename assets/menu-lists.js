// The menu lists also open with the keyboard and with a tap on "Resources", and close with Escape or a tap outside. Load it after the header's own script.
document.querySelectorAll('.ymct-header [data-ymct-mega-trigger]').forEach(function (item) {
	var say = function (name) { item.dispatchEvent(new MouseEvent(name)); };
	item.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) say('mouseenter'); });
	item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) say('mouseleave'); });
	item.addEventListener('click', function (e) { if (e.target.closest('button.ymct-nav-link--btn')) { e.stopPropagation(); say('mouseenter'); } }, true);
	item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { item.querySelector('.ymct-nav-link--btn').focus(); say('mouseleave'); } });
	document.addEventListener('pointerdown', function (e) { if (!item.contains(e.target)) say('mouseleave'); });
});
