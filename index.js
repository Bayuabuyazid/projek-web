(() => {
    "use strict";

    const header = document.querySelector("header");
    const backToTop = document.createElement("button");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    backToTop.className = "back-to-top";
    backToTop.type = "button";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.setAttribute("aria-hidden", "true");
    backToTop.tabIndex = -1;
    backToTop.textContent = "↑";
    document.body.append(backToTop);

    const normalizePath = (path) => {
        const normalized = path.toLowerCase();
        return normalized.endsWith("/") ? `${normalized}index.html` : normalized;
    };

    document.querySelectorAll('.menu a[href]').forEach((link) => {
        const linkPath = new URL(link.href, window.location.href).pathname;
        const currentPath = window.location.pathname;

        if (normalizePath(linkPath) === normalizePath(currentPath)) {
            link.setAttribute("aria-current", "page");
        }
    });

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
        link.relList.add("noopener");
    });

    const updateScrollState = () => {
        const isScrolled = window.scrollY > 12;
        const showBackToTop = window.scrollY > 400;

        header?.classList.toggle("is-scrolled", isScrolled);
        backToTop.classList.toggle("is-visible", showBackToTop);
        backToTop.tabIndex = showBackToTop ? 0 : -1;
        backToTop.setAttribute("aria-hidden", String(!showBackToTop));
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    });

    if ("IntersectionObserver" in window && !reducedMotion.matches) {
        const revealElements = document.querySelectorAll(
            ".hero, .roadmap, .about, .vision-mission, .token, .team, .contact, " +
            ".team-member, .roadmap-item, .token-item, .social-card, .contact-card"
        );

        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -32px 0px"
        });

        revealElements.forEach((element) => {
            element.classList.add("js-reveal");
            observer.observe(element);
        });
    }

    const year = document.querySelector(".footer p");
    if (year) {
        year.textContent = year.textContent.replace(/\b\d{4}\b/, new Date().getFullYear());
    }
})();