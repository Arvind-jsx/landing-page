let btn = document.querySelector("button")
let body = document.querySelector("body")
let li = document.querySelectorAll("li")
let homePage = document.querySelector(".stories")
let homebtn = document.querySelector("#home")
let scrhPage = document.querySelector(".scrh")
let scrhBtn = document.querySelector("#search")
let explorePage = document.querySelector(".Explore")
let expBtn = document.querySelector("#exp")
let msgBtn = document.querySelector("#msgbtn")
let msgPage = document.querySelector(".msg")
let ProfileBtn = document.querySelector("#pro")
let profilePage = document.querySelector(".profle")
let color = "white"

btn.addEventListener("click", () => {
    if (color === "white") {
        color = "colorfull"
        body.style.backgroundImage = "url(img/bg.jpeg)"
        btn.setAttribute("id", "btn2")
    } else {
        color = "white"
        body.style.backgroundImage = "none"
        btn.setAttribute("id", "btn")
    }
})

// li.forEach((l) => {
//     l.addEventListener("mouseover", () => {
//         let utter = new SpeechSynthesisUtterance(l.innerText); // speak li text
//         speechSynthesis.speak(utter);            
//     });
// });


scrhBtn.addEventListener("click", () => {

    homePage.style.display = "none"
    scrhPage.style.display = "flex"
    scrhBtn.style.background = "#e6f1f0"
    homebtn.style.background = "none"
    explorePage.style.display = "none"
    expBtn.style.background = "none"
    msgBtn.style.background = "none"
    msgPage.style.display = "none"
    profilePage.style.display = "none"
    ProfileBtn.style.background = "none"


})
homebtn.addEventListener("click", () => {

    scrhPage.style.display = "none"
    homePage.style.display = "flex"
    homebtn.style.background = "#e6f1f0"
    scrhBtn.style.background = "none"
    explorePage.style.display = "none"
    expBtn.style.background = "none"
    msgBtn.style.background = "none"
    msgPage.style.display = "none"
    profilePage.style.display = "none"
    ProfileBtn.style.background = "none"
})

expBtn.addEventListener("click", () => {

    homePage.style.display = "none"
    scrhPage.style.display = "none"
    explorePage.style.display = "grid"
    expBtn.style.background = "#e6f1f0"
    scrhBtn.style.background = "none"
    homebtn.style.background = "none"
    msgBtn.style.background = "none"
    msgPage.style.display = "none"
    profilePage.style.display = "none"
    ProfileBtn.style.background = "none"

})

msgBtn.addEventListener("click", () => {
    homePage.style.display = "none"
    scrhPage.style.display = "none"
    explorePage.style.display = "none"
    expBtn.style.background = "none"
    scrhBtn.style.background = "none"
    homebtn.style.background = "none"
    msgPage.style.display = "flex"
    msgBtn.style.background = "#e6f1f0"
    profilePage.style.display = "none"
    ProfileBtn.style.background = "none"


})

ProfileBtn.addEventListener("click", () => {
    homePage.style.display = "none"
    scrhPage.style.display = "none"
    explorePage.style.display = "none"
    expBtn.style.background = "none"
    scrhBtn.style.background = "none"
    homebtn.style.background = "none"
    profilePage.style.display = "flex"
    msgPage.style.display = "none"
    msgBtn.style.background = "none"
    ProfileBtn.style.background = "#e6f1f0"
})









