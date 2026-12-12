const heading = document.getElementById("heading");
const button = document.getElementById("styleBtn");

button.addEventListener("click", () => {
    heading.style.color = "white";
    heading.style.fontSize = "42px";
    heading.style.backgroundColor = "teal";
    heading.style.padding = "12px";
});
