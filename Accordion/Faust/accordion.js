function toggleAccordion(button){
const bodies = document.querySelectorAll(".accordion-body")
const body = button.nextElementSibling;

bodies.forEach(item => {
    if (item !== body){
        item.classList.remove("open");
    }
});

    body.classList.toggle("open");
}