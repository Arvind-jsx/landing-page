let userscore = 0
let comscore = 0
const game = document.querySelectorAll(".img")
let you = document.querySelector("#you")
let robot = document.querySelector("#com")
let h2 = document.querySelector("h2")
let body = document.querySelector("body")



const compchoice = (everyid) => {
    const gamepl = ["rock", "paper", "scissors"]
    const ma = Math.floor(Math.random() * 3)
    console.log(gamepl[ma])
    return gamepl[ma]

}



game.forEach((sim) => {
    sim.addEventListener("click", () => {
        const everyid = sim.getAttribute("id")
        console.log(`this was click ${everyid}`)
        const comp = compchoice(everyid)
        if (everyid === comp) {
            console.log("draw")
            h2.innerText = `Its a DRAW`
            h2.style.color = "wheat"
             body.style.backgroundColor = "white"
        } else if (everyid === "rock" && comp === "scissors") {
            console.log("YOU WIN")
            userscore++
            you.innerText = `${userscore}`
            h2.innerText = `YOU WON YOUR ${everyid} BEATS ${comp}`
            body.style.backgroundColor = "green"
            h2.style.color = "white"
        } else if (everyid === "rock" && comp === "paper") {
            console.log("ROBOT win")
            comscore++
            robot.innerText = `${comscore}`
            h2.innerText = `YOU LOOSE ${comp} BEATS YOUR ${everyid}`
            body.style.backgroundColor = "red"
            h2.style.color = "white"
        } else if (everyid === "paper" && comp === "scissors") {
            console.log("ROBOT win")
            comscore++
            robot.innerText = `${comscore}`
            h2.innerText = `YOU LOOSE ${comp} BEATS YOUR ${everyid}`
            body.style.backgroundColor = "red"
            h2.style.color = "white"
        } else if (everyid === "scissors" && comp === "rock") {
            console.log("ROBOT win")
            comscore++
            robot.innerText = `${comscore}`
            h2.innerText = `YOU LOOSE ${comp} BEATS YOUR ${everyid}`
            body.style.backgroundColor = "red"
            h2.style.color = "white"
        } else if (everyid === "paper" && comp === "rock") {
            console.log("YOU win")
             console.log("YOU WIN")
            userscore++
            you.innerText = `${userscore}`
            h2.innerText = `YOU WON YOUR ${everyid} BEATS ${comp}`
            body.style.backgroundColor = "green"
            h2.style.color = "white"
        } else if (everyid === "scissors" && comp === "paper") {
            console.log("YOU win")
             console.log("YOU WIN")
            userscore++
            you.innerText = `${userscore}`
            h2.innerText = `YOU WON YOUR ${everyid} BEATS ${comp}`
            body.style.backgroundColor = "green"
            h2.style.color = "white"
        }

    })
})



