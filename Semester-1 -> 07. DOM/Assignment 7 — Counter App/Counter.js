const countDisplay = document.getElementById("count");
let count = 0;

function updateDisplay() {
    countDisplay.textContent = count;

    if (count > 0) {
        countDisplay.style.color = "green";
    } else if (count < 0) {
        countDisplay.style.color = "red";
    } else {
        countDisplay.style.color = "black";
    }
}

document.getElementById("increaseBtn").addEventListener("click", () => {
    count++;
    updateDisplay();
});

document.getElementById("decreaseBtn").addEventListener("click", () => {
    count--;
    updateDisplay();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    count = 0;
    updateDisplay();
});
