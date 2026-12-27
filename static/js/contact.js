"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#contact-message-form");

    if (!form) return;

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    if (!submitButton) return;

    const originalText = submitButton.innerHTML;
    let submitting = false;

    form.addEventListener("submit", event => {

        if (submitting) {
            event.preventDefault();
            return;
        }

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        submitting = true;

        submitButton.disabled = true;
        submitButton.textContent = "Sending message...";

        form.setAttribute("aria-busy", "true");

    });

    window.addEventListener("pageshow", () => {

        submitting = false;
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;

        form.removeAttribute("aria-busy");

    });

});