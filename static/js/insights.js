"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const $ = id => document.getElementById(id);
    const grid = $("dispatch-grid");
    const sort = $("library-sort");
    const pagination = $("library-pagination");
    const pageSize = $("articles-per-page");
    const numbers = $("pagination-numbers");
    const previous = $("pagination-previous");
    const next = $("pagination-next");
    const viewButtons = document.querySelectorAll(".library-view-button");
    const searchForm = $("library-search-form");
    const searchInput = $("library-search-input");

    // Search input cleanup
    searchForm?.addEventListener("submit", () => {
        searchInput.value = searchInput.value.trim();
    });

    // Restore article position after filtering or searching
    const params = new URLSearchParams(window.location.search);

    if (window.location.hash === "#article-library" ||
        params.has("topic") || params.has("q")) {

        const scrollToResults = () => {
            const filtered = params.get("topic") || params.get("q");

            const target = filtered
                ? $("dispatch-collection") || $("library-empty-state")
                : $("article-library");

            if (!target) return;

            target.scrollIntoView({
                behavior: "instant",
                block: "start"
            });
        };

        if (document.readyState === "complete") {
            requestAnimationFrame(scrollToResults);
        } else {
            window.addEventListener("load", () => {
                requestAnimationFrame(scrollToResults);
            }, { once: true });
        }
    }

    // Empty search results
    if (!grid) {
        if (sort) sort.disabled = true;
        viewButtons.forEach(button => button.disabled = true);
        return;
    }

    const articles = Array.from(grid.querySelectorAll(".library-article"));
    let currentPage = 1;
    let perPage = 12;
    let orderedArticles = [...articles];

    // Sorting
    function sortArticles() {
        const numeric = (article, key) => Number(article.dataset[key]) || 0;
        const date = article => Date.parse(article.dataset.date) || 0;

        const comparators = {
            latest: (a, b) => date(b) - date(a),
            oldest: (a, b) => date(a) - date(b),
            views: (a, b) => numeric(b, "views") - numeric(a, "views"),
            reads: (a, b) => numeric(b, "reads") - numeric(a, "reads"),
            shortest: (a, b) => numeric(a, "readingTime") - numeric(b, "readingTime"),
            longest: (a, b) => numeric(b, "readingTime") - numeric(a, "readingTime")
        };

        orderedArticles = [...articles].sort(
            comparators[sort.value] || comparators.latest
        );

        const fragment = document.createDocumentFragment();
        orderedArticles.forEach(article => fragment.appendChild(article));
        grid.appendChild(fragment);

        currentPage = 1;
        renderPage();
    }

    // Pagination
    function totalPages() {
        return Math.max(1, Math.ceil(orderedArticles.length / perPage));
    }

    function renderPage() {
        currentPage = Math.min(Math.max(currentPage, 1), totalPages());

        const start = (currentPage - 1) * perPage;
        const end = Math.min(start + perPage, orderedArticles.length);

        orderedArticles.forEach((article, index) => {
            article.hidden = index < start || index >= end;
        });

        $("pagination-start").textContent = orderedArticles.length ? start + 1 : 0;
        $("pagination-end").textContent = end;
        $("pagination-total").textContent = orderedArticles.length;

        previous.disabled = currentPage === 1;
        next.disabled = currentPage === totalPages();
        pagination.hidden = false;

        renderPageNumbers();
    }

    function renderPageNumbers() {
        numbers.replaceChildren();

        for (let page = 1; page <= totalPages(); page++) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "pagination-number";
            button.textContent = page;
            button.dataset.page = page;
            button.setAttribute("aria-label", `Page ${page}`);

            if (page === currentPage) {
                button.classList.add("is-active");
                button.setAttribute("aria-current", "page");
            }

            button.addEventListener("click", () => changePage(page, true));
            numbers.appendChild(button);
        }
    }

    function changePage(page, focusNumber = false) {
        if (page < 1 || page > totalPages()) return;

        currentPage = page;
        renderPage();

        if (focusNumber) {
            numbers.querySelector('[aria-current="page"]')?.focus({
                preventScroll: true
            });
        }

        $("dispatch-collection").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            block: "start"
        });
    }

    previous.addEventListener("click", () => changePage(currentPage - 1));
    next.addEventListener("click", () => changePage(currentPage + 1));

    pageSize.addEventListener("change", () => {
        perPage = pageSize.value === "all"
            ? Math.max(1, articles.length)
            : Number(pageSize.value) || 12;

        currentPage = 1;
        renderPage();
    });

    sort.addEventListener("change", sortArticles);

    // Grid and list views
    function setLayout(layout) {
        layout = layout === "list" ? "list" : "grid";
        grid.dataset.layout = layout;

        viewButtons.forEach(button => {
            const active = button.dataset.view === layout;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        try {
            localStorage.setItem("m2-insights-layout", layout);
        } catch {}
    }

    viewButtons.forEach(button => {
        button.addEventListener("click", () => setLayout(button.dataset.view));
    });

    let savedLayout = "grid";

    try {
        savedLayout = localStorage.getItem("m2-insights-layout") || "grid";
    } catch {}

    setLayout(savedLayout);
    sortArticles();

    // Scroll reveal
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if ("IntersectionObserver" in window && !reducedMotion.matches) {
        const elements = document.querySelectorAll(
            ".journal-overview-introduction, .journal-statistics, " +
            ".library-section-header, .library-featured-section, " +
            ".insights-territories-introduction, .insights-territories-list, " +
            ".journal-closing-content"
        );

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        elements.forEach(element => {
            element.classList.add("insights-reveal");
            observer.observe(element);
        });

        document.body.classList.add("reveal-enabled");
    }

    console.info("M2Analytics Insights initialized.");
});