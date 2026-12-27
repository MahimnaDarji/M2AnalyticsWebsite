"use strict";

document.addEventListener("DOMContentLoaded", () => {
    if (!document.body.classList.contains("topics-page")) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) return;

    // Animate the expedition route
    document.body.classList.add("route-animated");

    // Reveal sections while scrolling
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(
        ".territory-overview-copy, .territory-overview-stats, " +
        ".territory-map-header, .territory-map-card, " +
        ".elevation-guide-header, .elevation-level, " +
        ".milestones-header, .milestone, .topics-closing-content"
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
        element.classList.add("topics-reveal");
        observer.observe(element);
    });

    document.body.classList.add("reveal-enabled");

    console.info("M2Analytics Topics initialized.");
});

/* =========================================
   INTERACTIVE MILESTONE CHECKPOINTS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector(
        "#expedition-milestones"
    );

    if (!section) return;

    const checkpoints = section.querySelectorAll(
        ".milestone-checkpoint"
    );

    const panel = section.querySelector("#milestone-info");
    const index = section.querySelector("#milestone-index");
    const value = section.querySelector("#milestone-value");
    const title = section.querySelector("#milestone-title");
    const description = section.querySelector("#milestone-description");

    if (!panel || !checkpoints.length) return;

    function showCheckpoint(checkpoint) {

        checkpoints.forEach(item => {
            item.classList.remove("is-active");
            item.setAttribute("aria-pressed", "false");
        });

        checkpoint.classList.add("is-active");
        checkpoint.setAttribute("aria-pressed", "true");

        index.textContent =
            "CHECKPOINT / " +
            checkpoint.dataset.checkpoint.padStart(2, "0");

        value.textContent = checkpoint.dataset.value;
        title.textContent = checkpoint.dataset.title;
        description.textContent = checkpoint.dataset.description;

        panel.hidden = true;
        void panel.offsetWidth;
        panel.hidden = false;
    }

    checkpoints.forEach(checkpoint => {

        checkpoint.addEventListener("mouseenter", () => {
            showCheckpoint(checkpoint);
        });

        checkpoint.addEventListener("mouseleave", () => {

            checkpoint.classList.remove("is-active");
            checkpoint.setAttribute("aria-pressed", "false");

            panel.hidden = true;

        });

    });

});
