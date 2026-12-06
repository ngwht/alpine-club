(function () {
    var bar = document.querySelector("[data-filters]");
    if (!bar) return;

    var cards = document.querySelectorAll(".catalog__list .card");
    var buttons = bar.querySelectorAll("[data-filter]");
    var green = "#2d5a3d";

    function paint(button, active) {
        button.style.transform = active ? "scale(0.82)" : "";
        button.style.borderColor = active ? green : "";
        button.style.color = active ? green : "";
        button.style.zIndex = active ? "1" : "";
    }

    function apply(level) {
        buttons.forEach(function (button) {
            paint(button, button.getAttribute("data-filter") === level);
        });
        cards.forEach(function (card) {
            var show = level === "all" || card.getAttribute("data-level") === level;
            card.style.display = show ? "" : "none";
        });
    }

    bar.addEventListener("click", function (event) {
        var button = event.target.closest("[data-filter]");
        if (!button) return;
        apply(button.getAttribute("data-filter"));
    });

    apply("all");
})();
