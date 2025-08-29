document.querySelectorAll('.increase').forEach(button => {
    button.addEventListener('click', function () {
        let quantity = this.previousElementSibling;
        quantity.innerText = parseInt(quantity.innerText) + 1;
    });
});

document.querySelectorAll('.decrease').forEach(button => {
    button.addEventListener('click', function () {
        let quantity = this.nextElementSibling;
        if (parseInt(quantity.innerText) > 1) {
            quantity.innerText = parseInt(quantity.innerText) - 1;
        }
    });
});
