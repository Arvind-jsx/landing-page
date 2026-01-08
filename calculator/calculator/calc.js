let Show = document.querySelector("#inp")
let Btns = document.querySelectorAll("button")
let clear = document.querySelector("#clear")
let Rslt = document.querySelector("#rslt")

Btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (btn.id !== "rslt" && btn.id !== "clear") {
            Show.value += btn.textContent;
        }
    });
})

clear.addEventListener("click", () => {
    Show.value = " "
})

Rslt.addEventListener("click", () => {
    Show.value = eval(Show.value)
})
