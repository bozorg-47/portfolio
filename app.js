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
})();
