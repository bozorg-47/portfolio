(function () {
    // Section navigation
    const controls = [...document.querySelectorAll(".control")];
    controls.forEach(button => {
        const show = () => {
            document.querySelector(".active-btn").classList.remove("active-btn");
            button.classList.add("active-btn");
            controls.forEach(c => c.removeAttribute("aria-current"));
            button.setAttribute("aria-current", "page");
            document.querySelector(".active").classList.remove("active");
            document.getElementById(button.dataset.id).classList.add("active");
            window.scrollTo(0, 0);
            if (button.dataset.id === "about") countUp();
        };
        button.addEventListener("click", show);
        button.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                show();
            }
        });
    });
    const activeBtn = document.querySelector(".active-btn");
    if (activeBtn) activeBtn.setAttribute("aria-current", "page");

    // Light / dark theme (remembered between visits)
    const themeBtn = document.querySelector(".theme-btn");
    try {
        if (localStorage.getItem("theme") === "light") document.body.classList.add("light-mode");
    } catch (e) { /* storage unavailable, ignore */ }
    const toggleTheme = () => {
        const light = document.body.classList.toggle("light-mode");
        try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
    };
    themeBtn.addEventListener("click", toggleTheme);
    themeBtn.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleTheme();
        }
    });

    // Contact form: opens the visitor's email app with the message filled in
    // (the site is static, so there is no server to receive the form)
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            const data = new FormData(form);
            const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
            window.location.href =
                "mailto:bozorg.shkn9@gmail.com" +
                "?subject=" + encodeURIComponent(data.get("subject")) +
                "&body=" + encodeURIComponent(body);
        });
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Typing animation for the Bozorg_47 handle
    const typed = document.querySelector(".typed");
    if (typed && !reduceMotion) {
        const text = typed.textContent.trim();
        let i = 0, dir = 1;
        const tick = () => {
            typed.textContent = text.slice(0, i);
            if (dir === 1) {
                if (i < text.length) { i++; setTimeout(tick, 110); }
                else { dir = -1; setTimeout(tick, 3500); }
            } else if (i > 0) { i--; setTimeout(tick, 60); }
            else { dir = 1; setTimeout(tick, 700); }
        };
        typed.textContent = "";
        setTimeout(tick, 900);
    }

    // Count-up for the About numbers
    const nums = [...document.querySelectorAll(".large-text")].map(n => ({ n, t: parseInt(n.textContent, 10) }));
    function countUp() {
        if (reduceMotion) return;
        nums.forEach(({ n, t }) => {
            const start = performance.now();
            const step = now => {
                const p = Math.min((now - start) / 1200, 1);
                n.textContent = Math.round(t * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // Background glow gently follows the mouse
    if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
        let raf = null;
        window.addEventListener("mousemove", e => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                const r = document.documentElement.style;
                r.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
                r.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
                raf = null;
            });
        });
    }

    // Swipe left/right to move between pages on touch screens
    let sx = 0, sy = 0;
    document.addEventListener("touchstart", e => {
        sx = e.changedTouches[0].clientX;
        sy = e.changedTouches[0].clientY;
    }, { passive: true });
    document.addEventListener("touchend", e => {
        if (e.target.closest("input, textarea")) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
        const i = controls.findIndex(c => c.classList.contains("active-btn"));
        const next = controls[i + (dx < 0 ? 1 : -1)];
        if (next) next.click();
    }, { passive: true });
})();
