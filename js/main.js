document.addEventListener("DOMContentLoaded", () => {

    /* ---------- 1. Reveal on scroll ---------- */
    const revealItems = [
        [".purpose-box",      ".purpose-box",      0.1],
        [".track-report-box", ".track-report-img", 0.2]
    ];

    revealItems.forEach(([watchSel, targetSel, threshold]) => {
        const watched = document.querySelector(watchSel);
        const target = document.querySelector(targetSel);
        if (!watched || !target) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold });

        observer.observe(watched);
    });

    /* ---------- 2. Highlight the nav link of the current section ---------- */
    const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
    const sections = [...navLinks]
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    const setActive = (id) => {
        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
    };

    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
        });
    }, {
        // Counts a section as "current" while it crosses the middle of the screen
        rootMargin: "-40% 0px -55% 0px"
    });

    sections.forEach((section) => spy.observe(section));

    /* ---------- 3. Close the mobile menu after tapping a link ---------- */
    const menu = document.getElementById("navbarResponsive");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (menu && menu.classList.contains("show") && window.jQuery) {
                window.jQuery(menu).collapse("hide");
            }
        });
    });

});