// ======================================
// BRIGHT FUTURE ACADEMY V2
// ======================================

console.log("Website Loaded Successfully 🚀");

// ======================================
// NAVBAR SCROLL EFFECT
// ======================================

const navbar=document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY>60){

navbar.style.background="rgba(255,255,255,.92)";

navbar.style.boxShadow="0 20px 40px rgba(0,0,0,.12)";

navbar.style.top="10px";

}

else{

navbar.style.background="rgba(255,255,255,.75)";

navbar.style.boxShadow="0 20px 40px rgba(0,0,0,.08)";

navbar.style.top="20px";

}

});

// ======================================
// SCROLL REVEAL
// ======================================

const sections=document.querySelectorAll("section");

const reveal=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

sections.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(60px)";

section.style.transition="all .8s ease";

reveal.observe(section);

});

// ======================================
// COUNTER ANIMATION
// ======================================

const counters=document.querySelectorAll(".counter-box h2");

let started=false;

function startCounter(){

if(started) return;

started=true;

counters.forEach(counter=>{

const text=counter.innerText;

const target=parseInt(text.replace(/\D/g,""));

const suffix=text.replace(/[0-9]/g,"");

let count=0;

const speed=Math.max(10,Math.floor(2000/target));

const update=()=>{

count++;

counter.innerText=count+suffix;

if(count<target){

setTimeout(update,speed);

}

};

update();

});

}

window.addEventListener("scroll",()=>{

const counter=document.querySelector(".counter");

if(!counter) return;

const pos=counter.getBoundingClientRect().top;

if(pos<window.innerHeight-100){

startCounter();

}

});

// ======================================
// GALLERY HOVER
// ======================================

document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("click",()=>{

img.style.transform="scale(1.12)";

img.style.transition=".35s";

setTimeout(()=>{

img.style.transform="scale(1)";

},300);

});

});

// ======================================
// FAQ EFFECT
// ======================================

document.querySelectorAll(".faq-item").forEach(item=>{

item.addEventListener("click",()=>{

item.classList.toggle("active");

});

});

// ======================================
// FORM SUBMIT
// ======================================

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",e=>{

e.preventDefault();

const name=form.querySelector('input[type="text"]').value;

alert("Thank you "+name+"! We received your enquiry.");

form.reset();

});

}

// ======================================
// SOCIAL ICON EFFECT
// ======================================

document.querySelectorAll(".teacher-social i,.social-links a").forEach(icon=>{

icon.addEventListener("mouseenter",()=>{

icon.style.transform="translateY(-6px) rotate(8deg)";

});

icon.addEventListener("mouseleave",()=>{

icon.style.transform="translateY(0) rotate(0deg)";

});

});

// ======================================
// BUTTON RIPPLE EFFECT
// ======================================

document.querySelectorAll(".primary,.secondary,.course-btn,.join").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transition=".3s";

btn.style.transform="translateY(-5px)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0)";

});

});

// ======================================
// LOADED
// ======================================

console.log("All Premium Features Loaded ✅");