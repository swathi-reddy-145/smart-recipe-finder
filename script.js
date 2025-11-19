let searchInput = document.getElementById("searchInput");
let recipeCards = document.querySelectorAll(".recipe-card");

searchInput.addEventListener("keyup", function () {
    let input = searchInput.value.toLowerCase().split(" ");

    recipeCards.forEach(card => {
        let ingredients = card.getAttribute("data-ingredients").toLowerCase();

        let match = input.every(word => ingredients.includes(word));

        if (match) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
