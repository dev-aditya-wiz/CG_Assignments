const box = document.getElementById("box");
const button = document.getElementById("toggleBtn");
let isToggled = false;

button.addEventListener("click", () => {
    isToggled = !isToggled;

    if (isToggled) {
        box.innerHTML = "Sticky Note: Coral";
        box.style.backgroundColor = "lightcoral";
    } else {
        box.innerHTML = "Sticky Note: Light Blue";
        box.style.backgroundColor = "lightblue";
    }
});
