const input = document.getElementById("textInput");
const count = document.getElementById("charCount");

input.addEventListener("input", () => {
    const length = input.value.length;
    count.textContent = length;

    if (length > 40) {
        count.style.color = "red";
    } else {
        count.style.color = "black";
    }
});
