let bottone0 = document.querySelector("#bottone0")
let bottone1 = document.querySelector("#bottone1")
let bottone2 = document.querySelector("#bottone2")
let btn1 = document.querySelector(".btn1")
let btn2 = document.querySelector(".btn2")
let p = document.querySelectorAll("p")
let check = false
bottone0.addEventListener(`click`,function () {
    
    p.forEach(paragrafo => {
        if (!check) {
            p.forEach(paragrafo => {
                let colcasuale = generaColoreCasuale();   
                paragrafo.style.color = colcasuale;
            });
        } else {
            p.forEach(paragrafo => {
                paragrafo.style.color = "black";
            });
        };
    });
    check = !check;

});


function generaColoreCasuale() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`};
    bottone1.addEventListener(`click`,function () {
        p.forEach(paragrafo=>{
            paragrafo.classList.toggle("btn1")
        });
    });
    bottone2.addEventListener(`click`,function () {
        p.forEach(paragrafo=>{
            paragrafo.classList.toggle("btn2")
        });
    });
    