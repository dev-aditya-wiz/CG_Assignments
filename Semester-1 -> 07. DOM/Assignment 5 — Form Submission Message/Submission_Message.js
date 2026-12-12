const form = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    message.innerHTML = `Thank you, <strong>${name}</strong>, for submitting the form!`;
    nameInput.value = "";
});
