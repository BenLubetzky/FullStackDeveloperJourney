const btn = document.querySelector("button");
const txt = document.querySelector("p");

function updateBtn() {
    if (btn.textContent === "Start machine") {
        btn.textContent = "Stop machine";
        txt.textContent = "The machine has started!";
    } else {
        btn.textContent = "Start machine";
        txt.textContent = "the machine is stopped";
    }
}

btn.addEventListener("click", updateBtn);