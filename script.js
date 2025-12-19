const ProductInput = document.querySelector("#input");
const unshiftBtn = document.querySelector("#btn_unshift");
const pushBtn = document.querySelector("#btn_push");
const elList = document.querySelector("li");

const inputdel = document.querySelector("#inputdel");
const btn_del = document.querySelector("#btn_del");


let currentTasks = JSON.parse(localStorage.getItem("currentTasks")) || [];
let allTasks = JSON.parse(localStorage.getItem("allTasks")) || [];


function render() {
    elList.innerHTML = currentTasks.join("<br>");
    localStorage.setItem(
        "currentTasks",
        JSON.stringify(currentTasks)
    );
}


unshiftBtn.addEventListener("click", () => {
    const value = ProductInput.value.trim();
    if (!value) return;

    if (!currentTasks.includes(value)) {
        currentTasks.unshift(value);
        render();
    }

    if (!allTasks.includes(value)) {
        allTasks.push(value);
        localStorage.setItem(
            "allTasks",
            JSON.stringify(allTasks)
        );
    }

    ProductInput.value = "";
});


pushBtn.addEventListener("click", () => {
    const value = ProductInput.value.trim();
    if (!value) return;

    if (!currentTasks.includes(value)) {
        currentTasks.push(value);
        render();
    }

    if (!allTasks.includes(value)) {
        allTasks.push(value);
        localStorage.setItem(
            "allTasks",
            JSON.stringify(allTasks)
        );
    }

    ProductInput.value = "";
});


btn_del.addEventListener("click", () => {
    const value = inputdel.value.trim();
    const index = currentTasks.indexOf(value);

    if (index !== -1) {
        currentTasks.splice(index, 1);
        render();
    } else {
        alert("Mahsulot ro'yxatda yo'q");
    }

    inputdel.value = "";
});


const restoreBtn = document.createElement("button");
restoreBtn.textContent = "restore";
restoreBtn.style.marginTop = "10px";
document.querySelector(".wrapper").append(restoreBtn);

restoreBtn.addEventListener("click", () => {
    currentTasks = [...allTasks];
    render();
});


render();
