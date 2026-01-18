

let vaqt = document.querySelector("#hours");
let daqiqa = document.querySelector("#minute");
let soniya = document.querySelector("#second");

function saat() {
    let date = new Date();

    let vremya = String(date.getHours()).padStart(2, '0');
    let min = String(date.getMinutes()).padStart(2, '0');
    let sekund = String(date.getSeconds()).padStart(2, '0');

    vaqt.textContent = vremya;
    daqiqa.textContent = min;
    soniya.textContent = sekund;
}

setInterval(saat, 1000);
