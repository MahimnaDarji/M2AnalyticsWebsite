/* ==================================================
   M2ANALYTICS
   SHARED JAVASCRIPT
================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* ==================================================
       DOM REFERENCES
    ================================================== */

    const body = document.body;

    const header = document.getElementById("site-header");

    const navigation = document.getElementById(
        "primary-navigation"
    );

    const mobileMenuToggle = document.getElementById(
        "mobile-menu-toggle"
    );

    const searchToggle = document.getElementById(
        "search-toggle"
    );

    const searchOverlay = document.getElementById(
        "search-overlay"
    );

    const searchBackdrop = document.getElementById(
        "search-backdrop"
    );

    const searchClose = document.getElementById(
        "search-close"
    );

    const searchInput = document.getElementById(
        "global-search-input"
    );

    const backToTop = document.getElementById(
        "back-to-top"
    );

    const copyrightYear = document.getElementById(
        "copyright-year"
    );

    const mobileBreakpoint = window.matchMedia(
        "(max-width: 1024px)"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let previousFocusedElement = null;


    /* ==================================================
       FIXED HEADER BEHAVIOUR
    ================================================== */

    function updateHeader() {

        if (!header) {
            return;
        }

        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 40
        );

    }

    let scrollUpdatePending = false;

    window.addEventListener("scroll", () => {

        if (scrollUpdatePending) {
            return;
        }

        scrollUpdatePending = true;

        window.requestAnimationFrame(() => {

            updateHeader();

            scrollUpdatePending = false;

        });

    }, { passive: true });

    updateHeader();

    window.addEventListener("pageshow", updateHeader);


    /* ==================================================
       MOBILE NAVIGATION
    ================================================== */

    function isMenuOpen() {

        return mobileMenuToggle?.getAttribute(
            "aria-expanded"
        ) === "true";

    }

    function openMobileMenu() {

        if (!navigation || !mobileMenuToggle) {
            return;
        }

        if (!mobileBreakpoint.matches) {
            return;
        }

        navigation.classList.add("is-open");

        header?.classList.add("is-menu-open");

        body.classList.add("menu-open");

        mobileMenuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        mobileMenuToggle.setAttribute(
            "aria-label",
            "Close navigation"
        );

    }

    function closeMobileMenu(restoreFocus = false) {

        navigation?.classList.remove("is-open");

        header?.classList.remove("is-menu-open");

        body.classList.remove("menu-open");

        mobileMenuToggle?.setAttribute(
            "aria-expanded",
            "false"
        );

        mobileMenuToggle?.setAttribute(
            "aria-label",
            "Open navigation"
        );

        if (restoreFocus) {
            mobileMenuToggle?.focus();
        }

    }

    mobileMenuToggle?.addEventListener("click", () => {

        if (isMenuOpen()) {

            closeMobileMenu();

        } else {

            openMobileMenu();

        }

    });

    navigation?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            closeMobileMenu();

        });

    });

    document.addEventListener("click", event => {

        if (!isMenuOpen()) {
            return;
        }

        if (!header?.contains(event.target)) {

            closeMobileMenu();

        }

    });

    mobileBreakpoint.addEventListener("change", event => {

        if (!event.matches) {

            closeMobileMenu();

        }

    });


    /* ==================================================
       GLOBAL SEARCH OVERLAY
    ================================================== */

    function isSearchOpen() {

        return Boolean(
            searchOverlay && !searchOverlay.hidden
        );

    }

    function openSearch() {

        if (!searchOverlay || isSearchOpen()) {
            return;
        }

        previousFocusedElement = document.activeElement;

        closeMobileMenu();

        searchOverlay.hidden = false;

        body.classList.add("search-open");

        searchToggle?.setAttribute(
            "aria-expanded",
            "true"
        );

        window.requestAnimationFrame(() => {

            if (isSearchOpen()) {

                searchInput?.focus();

            }

        });

    }

    function closeSearch() {

        if (!searchOverlay || !isSearchOpen()) {
            return;
        }

        searchOverlay.hidden = true;

        body.classList.remove("search-open");

        searchToggle?.setAttribute(
            "aria-expanded",
            "false"
        );

        if (
            previousFocusedElement instanceof HTMLElement &&
            previousFocusedElement.isConnected
        ) {

            previousFocusedElement.focus();

        } else {

            searchToggle?.focus();

        }

        previousFocusedElement = null;

    }

    searchToggle?.addEventListener("click", openSearch);

    searchClose?.addEventListener("click", closeSearch);

    searchBackdrop?.addEventListener("click", closeSearch);


    /* ==================================================
       SEARCH KEYBOARD ACCESSIBILITY
    ================================================== */

    function trapSearchFocus(event) {

        if (!isSearchOpen() || event.key !== "Tab") {
            return;
        }

        const focusableElements = Array.from(
            searchOverlay.querySelectorAll(
                'a[href], button:not([disabled]), ' +
                'input:not([disabled]), ' +
                'select:not([disabled]), ' +
                'textarea:not([disabled]), ' +
                '[tabindex]:not([tabindex="-1"])'
            )
        ).filter(element => {

            return element.getClientRects().length > 0;

        });

        if (!focusableElements.length) {
            return;
        }

        const first = focusableElements[0];

        const last = focusableElements[
            focusableElements.length - 1
        ];

        if (
            !searchOverlay.contains(document.activeElement)
        ) {

            event.preventDefault();

            first.focus();

        } else if (
            event.shiftKey &&
            document.activeElement === first
        ) {

            event.preventDefault();

            last.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === last
        ) {

            event.preventDefault();

            first.focus();

        }

    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (isSearchOpen()) {

                event.preventDefault();

                closeSearch();

                return;

            }

            if (isMenuOpen()) {

                event.preventDefault();

                closeMobileMenu(true);

            }

        }

        trapSearchFocus(event);

    });


    /* ==================================================
       SEARCH FORM VALIDATION
    ================================================== */

    const searchForm = document.querySelector(
        ".global-search-form"
    );

    searchForm?.addEventListener("submit", event => {

        if (!searchInput) {
            return;
        }

        const query = searchInput.value.trim();

        if (!query) {

            event.preventDefault();

            searchInput.focus();

            return;

        }

        searchInput.value = query;

    });


    /* ==================================================
       BACK TO SUMMIT
    ================================================== */

    backToTop?.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"

        });

    });


    /* ==================================================
       DYNAMIC COPYRIGHT YEAR
    ================================================== */

    if (copyrightYear) {

        copyrightYear.textContent = String(
            new Date().getFullYear()
        );

    }


    /* ==================================================
       INITIALIZATION COMPLETE
    ================================================== */

    console.info(
        "[M2Analytics] Shared interface initialized."
    );

});
