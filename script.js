const filterButtons = document.querySelectorAll(".filter-button");
const cards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selected = button.dataset.filter;

        filterButtons.forEach((button) => {
            button.classList.toggle("is-active", button === button);
        });

        cards.forEach((card) => {
            const show = selected === "all" || card.dataset.category === selected;
            card.hidden = !show;
        });
    });
});