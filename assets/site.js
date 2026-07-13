(function () {
    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");
    const hero = document.getElementById("home");
    const heroArt = document.getElementById("heroArt");
    const main = document.getElementById("main");
    const skipLink = document.querySelector(".skip-link");
    const brand = document.querySelector(".brand");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const closeMenu = (restoreFocus = false) => {
        const wasOpen = siteNav.classList.contains("open");
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
        main.inert = false;
        skipLink.inert = false;
        if (restoreFocus && wasOpen) menuToggle.focus();
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
        main.inert = isOpen;
        skipLink.inert = isOpen;
    });

    siteNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu(true);

        if (event.key !== "Tab" || !siteNav.classList.contains("open")) return;
        const focusable = [brand, menuToggle, ...siteNav.querySelectorAll("a")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) closeMenu();
    });

    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    if (hero && heroArt && !reduceMotion.matches && window.matchMedia("(pointer: fine)").matches) {
        let frame;
        hero.addEventListener("pointermove", (event) => {
            if (frame) cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = hero.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
                const y = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
                heroArt.style.setProperty("--art-x", `${x}px`);
                heroArt.style.setProperty("--art-y", `${y}px`);
            });
        });

        hero.addEventListener("pointerleave", () => {
            heroArt.style.setProperty("--art-x", "0px");
            heroArt.style.setProperty("--art-y", "0px");
        });
    }

    document.getElementById("year").textContent = String(new Date().getFullYear());
    document.documentElement.classList.add("js");
}());
