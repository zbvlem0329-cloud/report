const cardAreas = document.querySelectorAll(".card-area");

cardAreas.forEach(cardArea => {
    cardArea.addEventListener('click', function (evt) {
        const temp = evt.currentTarget;
        temp.classList.toggle("flip");

        setTimeout(() => {
            temp.classList.toggle("flip");
        }, 3000);
    });
});
