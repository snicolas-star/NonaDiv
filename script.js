/* =========================================
   NONA DIV WEBSITE
   SCRIPT.JS
========================================= */

/* =========================
   MOTIVASI HARIAN
========================= */

const quotes = [

    "Kamu lebih kuat daripada yang kamu kira. 🌸",

    "Hari yang buruk tidak berarti hidup yang buruk. ✨",

    "Teruslah melangkah, meskipun langkahmu kecil. 🌷",

    "Sampai hari ini kamu berhasil melewati semua kesulitanmu. 🤍",

    "Percayalah sedikit lebih banyak pada dirimu hari ini. 🌸",

    "Cerita hidupmu masih terus ditulis. ✨",

    "Beristirahatlah jika perlu, tetapi jangan menyerah. 🌷",

    "Kamu sedang bertumbuh, meskipun terasa lambat. 🤍",

    "Suatu hari nanti kamu akan berterima kasih pada dirimu karena tidak menyerah. 🌸",

    "Hal-hal indah membutuhkan waktu. ✨",

    "Bagian terbaik dari ceritamu masih ada di depan. 🌷",

    "Kamu pantas mendapatkan kebaikan, terutama dari dirimu sendiri. 🤍"

];

function newQuote(){

    const randomIndex =
        Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText =
        quotes[randomIndex];
}

/* =========================
   PENYIMPANAN REFLEKSI
========================= */

const reflectionBox =
    document.getElementById("reflectionText");

window.addEventListener("load", () => {

    const savedReflection =
        localStorage.getItem("nonaReflection");

    if(savedReflection){

        reflectionBox.value =
            savedReflection;

    }

});

function saveReflection(){

    localStorage.setItem(
        "nonaReflection",
        reflectionBox.value
    );

    alert("Ceritamu berhasil disimpan 🌸");

}

/* =========================
   HITUNG MUNDUR ULANG TAHUN
========================= */

function updateCountdown(){

    const now = new Date();

    let nextBirthday =
        new Date(
            now.getFullYear(),
            11,
            9,
            0,
            0,
            0
        );

    if(now > nextBirthday){

        nextBirthday =
            new Date(
                now.getFullYear() + 1,
                11,
                9,
                0,
                0,
                0
            );

    }

    const distance =
        nextBirthday - now;

    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (distance %
            (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (distance %
            (1000 * 60 * 60))
            /
            (1000 * 60)
        );

    const seconds =
        Math.floor(
            (distance %
            (1000 * 60))
            /
            1000
        );

    document.getElementById("days").innerText =
        days;

    document.getElementById("hours").innerText =
        hours;

    document.getElementById("minutes").innerText =
        minutes;

    document.getElementById("seconds").innerText =
        seconds;

}

updateCountdown();

setInterval(
    updateCountdown,
    1000
);

/* =========================
   SIMPAN OTOMATIS REFLEKSI
========================= */

reflectionBox.addEventListener("input", () => {

    localStorage.setItem(
        "nonaReflection",
        reflectionBox.value
    );

});

/* =========================
   FADE IN SAAT WEBSITE DIBUKA
========================= */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});