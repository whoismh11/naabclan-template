/*
	By MH11
*/

(function($) {
	"use strict";

	var prefersReducedMotion = window.matchMedia &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// Preloader: hide on load + safety fallback so it never traps the page
	var preloaderHidden = false;
	function hidePreloader() {
		if (preloaderHidden) {
			return;
		}
		preloaderHidden = true;
		var $preloader = $("#preloader");
		if ($preloader.length) {
			if (prefersReducedMotion) {
				$preloader.hide();
			} else {
				$preloader.delay(600).fadeOut();
			}
		}
	}
	$(window).on('load', hidePreloader);
	// Fallback if load event is delayed (slow images/iframes) or fails
	setTimeout(hidePreloader, 3500);

	// Scrollspy (only if Bootstrap scrollspy is available)
	if ($.fn.scrollspy) {
		$('body').scrollspy({
			target: '#nav',
			offset: Math.max(80, $(window).height() / 2)
		});
	}

	function smoothScrollTo(top) {
		if (prefersReducedMotion) {
			window.scrollTo(0, top);
		} else if ('scrollBehavior' in document.documentElement.style) {
			window.scrollTo({ top: top, behavior: 'smooth' });
		} else {
			$('html, body').stop(true).animate({
				scrollTop: top
			}, 600);
		}
	}

	function scrollToTarget($target) {
		if (!$target || !$target.length) {
			return;
		}
		smoothScrollTo($target.offset().top);
	}

	// Close the mobile menu (also resets the dropdown state)
	function closeMobileNav() {
		$('#nav').removeClass('open');
		$('#nav .nav-collapse').attr('aria-expanded', 'false');
		$('.has-dropdown').removeClass('open-drop');
		$('.has-dropdown > a').attr('aria-expanded', 'false');
	}

	// Mobile dropdown: only intercept on small screens so desktop
	// hover + parent-link navigation keeps working. Bound before the
	// smooth-scroll handler and stops its propagation on first tap,
	// so the first tap only opens the submenu (menu stays open);
	// the second tap follows the link and closes the menu.
	$('.has-dropdown > a').on('click', function(e) {
		if (window.innerWidth < 768) {
			var $parent = $(this).parent();
			if (!$parent.hasClass('open-drop')) {
				e.preventDefault();
				e.stopImmediatePropagation();
				$parent.addClass('open-drop');
				$(this).attr('aria-expanded', 'true');
			}
			// Second tap (already open) follows the link normally
		}
	});

	// Smooth scroll for in-page anchors (guard against missing targets)
	$("#nav .main-nav a[href^='#']").on('click', function(e) {
		var hash = this.hash;
		if (!hash || hash.length < 2) {
			return;
		}
		var $target = $(hash);
		// On sub-pages "#about" etc. may not exist as an element id; let default happen then
		if (!$target.length) {
			return;
		}
		e.preventDefault();
		scrollToTarget($target);
		closeMobileNav();
	});

	$('#scrolltop').on('click', function() {
		smoothScrollTo(0);
	});

	// Btn nav collapse (button with aria-expanded, works with keyboard)
	$('#nav .nav-collapse').on('click', function() {
		var $nav = $('#nav');
		$nav.toggleClass('open');
		var isOpen = $nav.hasClass('open');
		$(this).attr('aria-expanded', isOpen ? 'true' : 'false');
	});

	// Close mobile nav with Escape, on link click, or on outside click
	$(document).on('keydown', function(e) {
		if (e.key === 'Escape' && $('#nav').hasClass('open')) {
			closeMobileNav();
			$('#nav .nav-collapse').focus();
		}
	});
	$("#nav .main-nav a").on('click', function() {
		// Non-hash links (page navigation): just close the mobile menu
		if (this.hash === '' || $(this.hash).length === 0) {
			closeMobileNav();
		}
	});
	$(document).on('click', function(e) {
		if (!$(e.target).closest('#nav').length) {
			closeMobileNav();
		}
	});

	// Keep aria-expanded in sync while keyboard focus is inside the dropdown
	$('.has-dropdown').on('focusin', function() {
		$(this).children('a').attr('aria-expanded', 'true');
	}).on('focusout', function(e) {
		if (!$.contains(this, e.relatedTarget)) {
			$(this).children('a').attr('aria-expanded', 'false');
		}
	});

	// On Scroll (throttled with rAF)
	var $nav = $('#nav');
	var $scrolltop = $('#scrolltop');
	var ticking = false;
	function onScroll() {
		ticking = false;
		var wScroll = $(window).scrollTop();

		// Fixed nav
		if (wScroll > 1) {
			$nav.addClass('fixed-nav');
		} else {
			$nav.removeClass('fixed-nav');
		}

		// Back To Top Appear
		if (wScroll > 300) {
			$scrolltop.stop(true, true).fadeIn(200);
		} else {
			$scrolltop.stop(true, true).fadeOut(200);
		}
	}
	$(window).on('scroll', function() {
		if (!ticking) {
			ticking = true;
			window.requestAnimationFrame ? window.requestAnimationFrame(onScroll) : onScroll();
		}
	});
	onScroll();

	// NavBar Bounce: run once, then stop (no leaked interval)
	$(document).ready(function() {
		if (prefersReducedMotion) {
			return;
		}
		var i = 1;
		var stop = 4;
		var timer = setInterval(function() {
			if (i > stop) {
				clearInterval(timer);
				return;
			}
			$('#len' + (i++)).toggleClass('bounce');
		}, 500);
	});
})(jQuery);
