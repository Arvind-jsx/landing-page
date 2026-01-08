
/* SECTION 1 (ONE) -----------------------> */

let supra_img = document.querySelector("#supra")
let supra_2 = document.querySelector("#supra-2")
let supra_3 = document.querySelector("#supra-3")
let h1 = document.querySelector("#supra-text")
let section_one = document.querySelector(".one")


supra_img.addEventListener("mouseover", () => {
    supra_img.style.transform = "translateX(1010px)"
    supra_2.style.transform = "translateX(540px)"
    h1.style.color = "#ffa200"
    section_one.style.backgroundImage = "url(img/yellowbg.jpg)"
})


supra_2.addEventListener("mouseover", () => {
    supra_2.style.transform = "translateX(1700px)"
    supra_3.style.transform = "translateX(1440px)"
    h1.style.color = "#d11ca4"
    section_one.style.backgroundImage = "url(img/pinkbg.jpg)"


})

supra_3.addEventListener("mouseover", () => {
    supra_3.style.transform = "translateX(-1500px)"
    supra_2.style.transform = "translateX(550px)"
    section_one.style.backgroundImage = "url(img/yellowbg.jpg)"
    h1.style.color = "#ffa200"
    supra_2.addEventListener("mouseover", () => {
        supra_img.style.transform = "translateX(-255px)"
        supra_2.style.transform = "translateX(-540px)"
        supra_3.style.transform = "translateX(-1800px)"
        h1.style.color = "#ff5200"
        section_one.style.backgroundImage = "url(img/bg4.jpg)"


    })
})

// SECTION - 2 (TWO  ----------------------->

let car = document.querySelector("#car")
let YellowBtn = document.querySelector("#yellow-supra")
let PinkBtn = document.querySelector("#pink-supra")
let OrngBtn = document.querySelector("#orange-supra")
let CarName = document.querySelector("#car-heading")
let SectionTwo = document.querySelector(".two")


YellowBtn.addEventListener("click", () => {
    car.classList.add("shrink");
    CarName.classList.remove("grow")
    CarName.classList.add("shrink")
    setTimeout(() => {
        car.src = "img/supra-2.png";
        SectionTwo.style.backgroundImage = "url(img/yellowbg.jpg)"
        CarName.innerText = "YELLOW SUPRA MK4";
        CarName.style.color = "#ffa200";
        CarName.classList.remove("shrink")
        CarName.classList.add("grow")
        car.classList.remove("shrink");
        car.classList.add("grow");
        setTimeout(() => car.classList.remove("grow"), 500);
    }, 500);
});

PinkBtn.addEventListener("click", () => {
    car.classList.add("shrink");
    CarName.classList.remove("grow")
    CarName.classList.add("shrink")
    setTimeout(() => {
        car.src = "img/supra-3.png";
        SectionTwo.style.backgroundImage = "url(img/pinkbg.jpg)"
        CarName.innerText = "PINK SUPRA MK4";
        CarName.style.color = "#d11ca4";
        CarName.classList.remove("shrink")
        CarName.classList.add("grow")
        car.classList.remove("shrink");
        car.classList.add("grow");
        setTimeout(() => car.classList.remove("grow"), 500);
    }, 500);
});

OrngBtn.addEventListener("click", () => {
    car.classList.add("shrink");
    CarName.classList.remove("grow")
    CarName.classList.add("shrink")
    setTimeout(() => {
        car.src = "img/crop-supra (1).png";
        SectionTwo.style.backgroundImage = "url(img/orange.jpg)"
        CarName.innerText = "ORANGE SUPRA MK4";
        CarName.style.color = "rgb(255, 82, 0)";
        CarName.classList.remove("shrink")
        CarName.classList.add("grow")
        car.classList.remove("shrink");
        car.classList.add("grow");
        setTimeout(() => car.classList.remove("grow"), 500);
    }, 500);
});




// SECTION - 3 (THREE) SLIDER ----------------------->

let nextBtn = document.querySelector("#next");
let prevBtn = document.querySelector("#prv");
let sl_img_1 = document.querySelector("#sl-img-1");
let sl_img_2 = document.querySelector("#sl-img-2");
let sl_img_3 = document.querySelector("#sl-img-3");

let p = "one"


nextBtn.addEventListener("click", () => {
    if (p === "one") {
        p = "two"
        sl_img_1.style.transform = "translateX(-600px)"
        sl_img_2.style.transform = "translateX(-600px)"



    } else if (p === "two") {
        p = "three"
        sl_img_2.style.transform = "translateX(-1200px)"
        sl_img_3.style.transform = "translateX(-1200px)"

    } else if (p === "three"){
         p = "one"
        sl_img_3.style.transform = "translateX(800px)"
        sl_img_1.style.transform = "translateX(0px)"
         sl_img_2.style.transform = "translateX(600px)"

    }
        
})


prevBtn.addEventListener("click", () => {
    if (p === "two") {
        p = "one"
        sl_img_2.style.transform = "translateX(600px)"
        sl_img_1.style.transform = "translateX(0px)"


    } else if (p === "three") {
        p = "two"
        sl_img_3.style.transform = "translateX( 1200px)"
        sl_img_2.style.transform = "translateX(-600px)"
    } else if (p === "one"){
         p = "three"
        sl_img_3.style.transform = "translateX(-1200px)"
        sl_img_1.style.transform = "translateX(-600px)"
         sl_img_2.style.transform = "translateX(-1200px)"

    }
})



