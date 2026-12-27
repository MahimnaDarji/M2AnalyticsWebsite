/* =========================================
   M2ANALYTICS ABOUT PAGE JAVASCRIPT
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const aboutPage = document.querySelector(".about-page");

    if (!aboutPage) return;

    /* =====================================
       REDUCED MOTION
    ===================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    /* =====================================
       ANIMATION STYLES
    ===================================== */

    const style = document.createElement("style");

    style.textContent = `
        .about-reveal {
            opacity: 0;
            transform: translateY(22px);
            transition:
                opacity .7s ease,
                transform .7s ease;
        }

        .about-reveal.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        .about-reveal-stagger {
            transition-delay: var(--reveal-delay, 0ms);
        }

        .about-image-reveal {
            clip-path: inset(8% 0 8% 0);
            transition: clip-path .9s ease;
        }

        .about-image-reveal.is-visible {
            clip-path: inset(0);
        }

        @media (prefers-reduced-motion: reduce) {
            .about-reveal,
            .about-image-reveal {
                opacity: 1;
                transform: none;
                clip-path: none;
                transition: none;
            }
        }
    `;

    document.head.appendChild(style);

    /* =====================================
       REVEAL ELEMENTS
    ===================================== */

    const revealSelectors = [
        ".about-story-heading",
        ".about-story-copy",
        ".about-section-heading",
        ".explorer-card",
        ".about-journey-heading",
        ".about-journey-landscape",
        ".about-journey-note",
        ".about-principle",
        ".about-closing-content"
    ];

    const elements = Array.from(
        aboutPage.querySelectorAll(
            revealSelectors.join(",")
        )
    );

    elements.forEach((element, index) => {

        element.classList.add("about-reveal");

        if (
            element.classList.contains("explorer-card") ||
            element.classList.contains("about-principle")
        ) {
            element.classList.add("about-reveal-stagger");

            element.style.setProperty(
                "--reveal-delay",
                `${(index % 3) * 120}ms`
            );
        }

    });

    /* =====================================
       IMAGE REVEALS
    ===================================== */

    const images = aboutPage.querySelectorAll(
        ".explorer-image img, .about-journey-landscape img"
    );

    images.forEach(image => {
        image.classList.add("about-image-reveal");
    });

    /* =====================================
       INTERSECTION OBSERVER
    ===================================== */

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    aboutPage.querySelectorAll(
        ".about-reveal, .about-image-reveal"
    ).forEach(element => {

        observer.observe(element);

    });

});