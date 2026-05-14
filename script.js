/* ============================================
   STOLEN CLASSROOMS
   JavaScript: Navigation, Accordion,
   Reveal Animations, Smooth Scroll
   ============================================ */

(function () {
    'use strict';

    /* ============ DOM READY ============ */
    document.addEventListener('DOMContentLoaded', function () {
        initNavbarScroll();
        initAccordion();
        initRevealAnimations();
        initSmoothScroll();
        initMobileNavClose();
    });

    /* ============================================
       NAVBAR: add background on scroll
       ============================================ */
    function initNavbarScroll() {
        const navbar = document.getElementById('mainNav');
        if (!navbar) return;

        function handleScroll() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // initial check
    }

    /* ============================================
       ACCORDION: expand/collapse interview answers
       ============================================ */
    function initAccordion() {
        const triggers = document.querySelectorAll('.accordion-trigger');

        triggers.forEach(function (trigger) {
            trigger.addEventListener('click', function () {
                const targetId = trigger.getAttribute('data-target');
                const content = document.getElementById(targetId);
                if (!content) return;

                const isOpen = trigger.classList.contains('active');

                // Close all open items first (single-open behavior)
                document.querySelectorAll('.accordion-trigger.active').forEach(function (t) {
                    t.classList.remove('active');
                });
                document.querySelectorAll('.accordion-content.open').forEach(function (c) {
                    c.classList.remove('open');
                });

                // Toggle clicked item
                if (!isOpen) {
                    trigger.classList.add('active');
                    content.classList.add('open');
                }
            });
        });
    }

    /* ============================================
       REVEAL ANIMATIONS: fade in on scroll
       Uses IntersectionObserver for performance
       ============================================ */
    function initRevealAnimations() {
        const elements = document.querySelectorAll('.reveal');
        if (elements.length === 0) return;

        // Fallback for older browsers
        if (!('IntersectionObserver' in window)) {
            elements.forEach(function (el) {
                el.classList.add('visible');
            });
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // animate once
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* ============================================
       SMOOTH SCROLL: anchor link offset for navbar
       ============================================ */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(function (link) {
            link.addEventListener('click', function (e) {
                const href = link.getAttribute('href');
                if (href === '#' || href.length < 2) return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                const navbar = document.getElementById('mainNav');
                const offset = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset + 1;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // If the target is the voices section, open the first item
                // a moment after scroll completes to draw the eye.
                if (href === '#voices') {
                    setTimeout(openFirstVoice, 800);
                }
            });
        });
    }

    /* Open the first voice accordion item (helper) */
    function openFirstVoice() {
        const firstTrigger = document.querySelector('.accordion-trigger');
        if (!firstTrigger) return;
        if (firstTrigger.classList.contains('active')) return; // already open
        firstTrigger.click();
    }

    /* ============================================
       MOBILE NAV: collapse menu after clicking a link
       ============================================ */
    function initMobileNavClose() {
        const navLinks = document.querySelectorAll('#navMenu .nav-link');
        const navCollapse = document.getElementById('navMenu');
        if (!navCollapse) return;

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                // Only close if menu is currently expanded (mobile view)
                if (navCollapse.classList.contains('show')) {
                    const toggler = document.querySelector('.navbar-toggler');
                    if (toggler) toggler.click();
                }
            });
        });
    }

})();
