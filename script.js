const pages = document.querySelectorAll(".page");
let current = 0;

// Tombol buka
document.getElementById("openBtn").onclick = () => {
    document.getElementById("bgm").play();

    pages[current].classList.remove("active");
    current = 1;
    pages[current].classList.add("active");

    typeText();
};

// Efek mengetik
const text =
"Hai Putri Aisya ❤️\n\nWebsite ini aku buat khusus buat kamu.\nSemoga kamu selalu bahagia dan tetap jadi orang yang paling spesial buat Dika.\n\nAku sayang kamu 🤍";

let i = 0;

function typeText() {
    let typing = document.getElementById("typing");

    let timer = setInterval(() => {

        typing.innerHTML += text.charAt(i);

        i++;

        if (i >= text.length) {
            clearInterval(timer);
        }

    }, 40);
}

// Pindah halaman
function nextPage(id) {

    pages.forEach(p => p.classList.remove("active"));

    pages[id].classList.add("active");

}

// Slideshow
const photos = [
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg"
];

let slide = 0;

setInterval(()=>{

let img = document.getElementById("slideImage");

if(img){

slide++;

if(slide>=photos.length){

slide=0;

}

img.src=photos[slide];

}

},2500);

// Tombol kabur
document.querySelectorAll(".bad").forEach(btn=>{

btn.addEventListener("touchstart",move);

btn.addEventListener("mouseover",move);

});

function move(e){

const btn=e.target;

btn.style.position="absolute";

btn.style.left=Math.random()*70+"%";

btn.style.top=Math.random()*70+"%";

}

// Jawaban benar
let index=2;

document.querySelectorAll(".good").forEach(btn=>{

btn.onclick=()=>{

createLove();

index++;

if(index<pages.length){

nextPage(index);

}

}

});

// Love animation
function createLove(){

for(let i=0;i<25;i++){

let love=document.createElement("span");

love.innerHTML="💖";

love.style.left=Math.random()*100+"%";

love.style.animationDuration=(Math.random()*4+4)+"s";

document.querySelector(".hearts").appendChild(love);

setTimeout(()=>{

love.remove();

},8000);

}

}

// WhatsApp
const nomor="628xxxxxxxxxx";

const pesan=
"Hai Sayang ❤️%0AAku baru selesai melihat website yang kamu buat.%0AAku sayang kamu 🥰";

document.getElementById("waBtn").href=
"https://wa.me/"+nomor+"?text="+pesan;

function checkWord(){

let word=document
.getElementById("answer")
.value
.toUpperCase();

if(word=="SAYANG"){

alert("Yeayy ❤️ Kamu benar!");

createLove();

nextPage(7);

}else{

alert("Yah masih salah 🥹");

}

}