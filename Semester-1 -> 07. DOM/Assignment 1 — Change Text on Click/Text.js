const paragraph = document.getElementById("text");
const button = document.getElementById("changeBtn");

button.addEventListener("click", () => {
    paragraph.innerHTML = "The text has been <strong>changed</strong>!";
});
