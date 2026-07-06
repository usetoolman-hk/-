console.log("panel.js loaded");

document.querySelectorAll(".toggle-btn").forEach(button => {

    button.addEventListener("click", () => {

        const content =
            button.parentElement.nextElementSibling;

        if (content.style.display === "block") {

            content.style.display = "none";
            button.textContent = "▼";

        } else {

            content.style.display = "block";
            button.textContent = "▲";

        }

    });

});