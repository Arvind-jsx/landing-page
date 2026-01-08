let btn = document.querySelectorAll(".btn")
let gameplayer = true;
let rest = document.querySelector("#restart")
let h2 = document.querySelector("h2")
let box = document.querySelector(".box")


rest.addEventListener("click", () => {
    btn.forEach((btns) => {
        btns.innerText = ""
        btns.disabled = false
          h2.innerText = ""
            box.style.display = "flex";
    })
})

btn.forEach((btns) => {
    btns.addEventListener("click", () => {
        if (gameplayer === true) {
            gameplayer = false
            btns.innerText = "O"
            btns.style.color = "yellow"
            btns.disabled = true
        } else {
            gameplayer = true
            btns.innerText = "X"
              btns.style.color = "white"
            btns.disabled = true
        }
        winner()
        

    })

})
const winPatterns = [
    [0, 1, 2],  
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]  
];

const winner = () => {
    for (let win of winPatterns) {
        let p1 = btn[win[0]].innerText
        let p2 = btn[win[1]].innerText
        let p3 = btn[win[2]].innerText
        if (p1 != "" && p2 != "" && p3 != "") {
            if (p1 === p2 && p2 === p3) {
                console.log(`winner ${p1}`)
                h2.innerText = `WOW THE WINNER IS  =  ${p1}`
                disall();
                box.style.display = "none";
              
            }
        }
    }

}



function disall() {
    btn.forEach(b => b.disabled = true);
}