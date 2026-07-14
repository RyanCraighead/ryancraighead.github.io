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

    const arcadePlayers = [...document.querySelectorAll("[data-arcade-player]")];
    const getFullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;

    arcadePlayers.forEach((player) => {
        const launchButton = player.querySelector("[data-game-launch]");
        const fullscreenButton = player.querySelector("[data-game-fullscreen]");
        const frame = player.querySelector("[data-game-frame]");
        const status = player.querySelector("[data-player-status]");
        const requestPlayerFullscreen = player.requestFullscreen?.bind(player) || player.webkitRequestFullscreen?.bind(player);
        const exitPlayerFullscreen = document.exitFullscreen?.bind(document) || document.webkitExitFullscreen?.bind(document);

        if (!launchButton || !fullscreenButton || !frame || !status) return;

        let readyTimer;

        const setStatus = (message) => {
            status.textContent = message;
        };

        const setExpandedFallback = (expanded) => {
            arcadePlayers.forEach((candidate) => {
                candidate.classList.remove("is-expanded");
                candidate.closest(".arcade-feature")?.classList.remove("has-expanded-player");
            });
            player.classList.toggle("is-expanded", expanded);
            player.closest(".arcade-feature")?.classList.toggle("has-expanded-player", expanded);
            document.body.classList.toggle("arcade-expanded", expanded);
            syncFullscreenButtons();
            if (expanded) frame.focus();
        };

        const markReady = () => {
            if (!player.classList.contains("is-loading")) return;
            window.clearTimeout(readyTimer);
            player.classList.remove("is-loading");
            player.classList.add("is-playing");
            fullscreenButton.disabled = false;
            setStatus("Live / playing here");
            frame.focus();
        };

        const markFailed = () => {
            window.clearTimeout(readyTimer);
            player.classList.remove("is-loading");
            frame.hidden = true;
            frame.src = "about:blank";
            launchButton.disabled = false;
            setStatus("Couldn’t load — try Reddit");
        };

        window.addEventListener("message", (event) => {
            if (event.origin !== window.location.origin || event.source !== frame.contentWindow) return;
            if (event.data?.type !== "portfolio-game-ready") return;
            markReady();
        });

        frame.addEventListener("load", () => {
            if (player.classList.contains("is-loading")) setStatus("Starting browser build…");
        });

        frame.addEventListener("error", markFailed);

        launchButton.addEventListener("click", () => {
            if (player.classList.contains("is-playing") || player.classList.contains("is-loading")) return;
            player.classList.add("is-loading");
            launchButton.disabled = true;
            frame.hidden = false;
            setStatus("Loading browser build…");
            frame.src = frame.dataset.src;
            readyTimer = window.setTimeout(markFailed, 20000);
        });

        fullscreenButton.setAttribute("aria-pressed", "false");
        fullscreenButton.addEventListener("click", async () => {
            if (player.classList.contains("is-expanded")) {
                setExpandedFallback(false);
                return;
            }

            if (!requestPlayerFullscreen) {
                setExpandedFallback(true);
                return;
            }

            try {
                if (getFullscreenElement() === player) {
                    if (!exitPlayerFullscreen) throw new Error("Fullscreen exit is unavailable");
                    await exitPlayerFullscreen();
                } else {
                    await requestPlayerFullscreen();
                    if (getFullscreenElement() !== player) setExpandedFallback(true);
                }
            } catch (error) {
                if (getFullscreenElement() !== player) {
                    setExpandedFallback(true);
                } else {
                    setStatus("Fullscreen was blocked by the browser");
                }
            }
        });
    });

    const syncFullscreenButtons = () => {
        arcadePlayers.forEach((player) => {
            const button = player.querySelector("[data-game-fullscreen]");
            if (!button) return;
            const isFullscreen = getFullscreenElement() === player || player.classList.contains("is-expanded");
            button.setAttribute("aria-pressed", String(isFullscreen));
            button.firstChild.textContent = isFullscreen ? "Exit fullscreen " : "Enter fullscreen ";
        });
    };

    document.addEventListener("fullscreenchange", syncFullscreenButtons);
    document.addEventListener("webkitfullscreenchange", syncFullscreenButtons);
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        arcadePlayers.forEach((player) => {
            player.classList.remove("is-expanded");
            player.closest(".arcade-feature")?.classList.remove("has-expanded-player");
        });
        document.body.classList.remove("arcade-expanded");
        syncFullscreenButtons();
    });

    document.getElementById("year").textContent = String(new Date().getFullYear());
    document.documentElement.classList.add("js");
}());
