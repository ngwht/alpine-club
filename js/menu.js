(function () {
    var headers = document.querySelectorAll(".header");

    headers.forEach(function (header) {
        var burger = header.querySelector(".header__burger");
        var nav = header.querySelector(".nav");
        if (!burger || !nav) return;

        function setOpen(open) {
            nav.classList.toggle("nav--open", open);
            burger.classList.toggle("header__burger--open", open);
            burger.setAttribute("aria-expanded", open ? "true" : "false");
        }

        burger.addEventListener("click", function (event) {
            event.stopPropagation();
            setOpen(!nav.classList.contains("nav--open"));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setOpen(false);
            });
        });

        document.addEventListener("click", function (event) {
            if (!header.contains(event.target)) setOpen(false);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") setOpen(false);
        });
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1024) {
            document.querySelectorAll(".nav--open").forEach(function (nav) {
                nav.classList.remove("nav--open");
            });
            document.querySelectorAll(".header__burger--open").forEach(function (burger) {
                burger.classList.remove("header__burger--open");
                burger.setAttribute("aria-expanded", "false");
            });
        }
    });
})();
