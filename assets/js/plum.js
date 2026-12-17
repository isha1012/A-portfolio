/* Plum Pop theme: light/dark toggle, current-page nav, motion reel controls */
(function () {
	var root = document.documentElement;
	var KEY = 'pp-theme';

	function store(value) {
		try { localStorage.setItem(KEY, value); } catch (e) {}
	}

	function setTheme(theme) {
		root.setAttribute('data-theme', theme);
		var btn = document.querySelector('.pp-theme-toggle');
		if (btn) {
			var dark = theme === 'dark';
			btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
			var label = btn.querySelector('.pp-theme-label');
			if (label) label.textContent = dark ? 'Light mode' : 'Dark mode';
		}
	}

	document.addEventListener('DOMContentLoaded', function () {
		// Theme toggle (inserted at the top of the sidebar on every page)
		var sidebarInner = document.querySelector('#sidebar > .inner');
		if (sidebarInner && !document.querySelector('.pp-theme-toggle')) {
			var wrap = document.createElement('div');
			wrap.className = 'pp-toggle-wrap';
			wrap.innerHTML =
				'<button type="button" class="pp-theme-toggle" aria-pressed="false">' +
				'<svg class="pp-moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
				'<svg class="pp-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
				'<span class="pp-theme-label">Dark mode</span></button>';
			sidebarInner.insertBefore(wrap, sidebarInner.firstChild);
			wrap.querySelector('button').addEventListener('click', function () {
				var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
				setTheme(next);
				store(next);
			});
		}
		setTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

		// Mark the current page in the side menu
		var here = location.pathname.split('/').pop() || 'index.html';
		document.querySelectorAll('#menu a[href]').forEach(function (a) {
			var target = a.getAttribute('href').split('#')[0];
			if (target === here) a.setAttribute('aria-current', 'page');
		});

		// Gentle reveal as sections scroll into view
		var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var revealEls = document.querySelectorAll('.pp-reveal');
		if (!reduce && 'IntersectionObserver' in window && revealEls.length) {
			root.classList.add('pp-reveal-ready');
			var io = new IntersectionObserver(function (entries) {
				entries.forEach(function (e) {
					if (e.isIntersecting) { e.target.classList.add('pp-in'); io.unobserve(e.target); }
				});
			}, { rootMargin: '0px 0px -10% 0px' });
			revealEls.forEach(function (el) { io.observe(el); });
		}

		// Motion reel: pause/play button, and start paused for reduced motion
		var reel = document.querySelector('.pp-reel video');
		var reelBtn = document.querySelector('.pp-reel-btn');
		if (reel && reelBtn) {
			var setPaused = function (paused) {
				if (paused) { reel.pause(); }
				else { var p = reel.play(); if (p && p.catch) p.catch(function () {}); }
				reelBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
				reelBtn.setAttribute('aria-label', paused ? 'Play motion reel' : 'Pause motion reel');
			};
			reelBtn.addEventListener('click', function () { setPaused(!reel.paused ? true : false); });
			var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
			var applyMq = function () { if (mq.matches) setPaused(true); };
			applyMq();
			if (mq.addEventListener) mq.addEventListener('change', applyMq);
		}
	});
})();
