/* ==================================================
   M2ANALYTICS
   HOMEPAGE JAVASCRIPT
================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* ==================================================
       HOMEPAGE VERIFICATION
    ================================================== */

    const homePage = document.querySelector(".home-page");

    if (!homePage) {
        return;
    }


    /* ==================================================
       USER MOTION PREFERENCES
    ================================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let revealObserver = null;


    /* ==================================================
       SCROLL REVEAL ELEMENTS
    ================================================== */

    const revealSelectors = [

        ".overview-introduction",

        ".expedition-statistics",

        ".featured-dispatches .home-section-header",

        ".dispatch-article",

        ".home-territories .home-section-header",

        ".home-territory",

        ".territory-bottom-note",

        ".philosophy-copy",

        ".principles-heading",

        ".principle",

        ".newsletter-content"

    ];

    const revealElements = Array.from(
        homePage.querySelectorAll(
            revealSelectors.join(", ")
        )
    );


    /* ==================================================
       DISABLE REVEAL ANIMATIONS
    ================================================== */

    function disableRevealAnimations() {

        if (revealObserver) {

            revealObserver.disconnect();

            revealObserver = null;

        }

        homePage.classList.remove("reveal-enabled");

        revealElements.forEach(element => {

            element.classList.remove("home-reveal");

            element.classList.remove("is-visible");

        });

    }


    /* ==================================================
       INITIALIZE SCROLL REVEAL
    ================================================== */

    function initializeRevealAnimations() {

        disableRevealAnimations();

        if (reducedMotion.matches) {
            return;
        }

        if (!("IntersectionObserver" in window)) {
            return;
        }

        if (!revealElements.length) {
            return;
        }

        revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add(
                        "is-visible"
                    );

                    observer.unobserve(entry.target);

                });

            },

            {

                root: null,

                rootMargin: "0px 0px 0px 0px",

                threshold: 0.05

            }

        );

        revealElements.forEach(element => {

            element.classList.add("home-reveal");

            const bounds = element.getBoundingClientRect();

            const alreadyReached =
                bounds.top < window.innerHeight;

            if (alreadyReached) {

                element.classList.add("is-visible");

            } else {

                revealObserver.observe(element);

            }

        });

        homePage.classList.add("reveal-enabled");

    }


    /* ==================================================
       KEYBOARD ACCESSIBILITY
    ================================================== */

    homePage.addEventListener("focusin", event => {

        if (!(event.target instanceof Element)) {
            return;
        }

        const revealElement = event.target.closest(
            ".home-reveal"
        );

        if (!revealElement) {
            return;
        }

        revealElement.classList.add("is-visible");

        revealObserver?.unobserve(revealElement);

    });


    /* ==================================================
       MOTION PREFERENCE CHANGES
    ================================================== */

    reducedMotion.addEventListener("change", event => {

        if (event.matches) {

            disableRevealAnimations();

        } else {

            initializeRevealAnimations();

        }

    });


    /* ==================================================
       HOMEPAGE INITIALIZATION
    ================================================== */

    initializeRevealAnimations();


    /* ==================================================
       INITIALIZATION COMPLETE
    ================================================== */

    console.info(
        "[M2Analytics] Homepage initialized."
    );

});


/* ==================================================
   END OF HOMEPAGE JAVASCRIPT
================================================== */
