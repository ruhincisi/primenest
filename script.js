/*==================================================
PRIMENEST
script.js
==================================================*/

"use strict";

/*==================================================
SELECTORS
==================================================*/

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/*==================================================
LOADER
==================================================*/window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(()=>{

            loader.style.display="none";

        },600);

    }

});
window.addEventListener("load", () => {

   const loader = document.getElementById("loader");
    if (!loader) return;

    loader.style.transition = "0.6s";

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.remove();

    }, 600);

});

/*==================================================
SCROLL PROGRESS
==================================================*/

const progressBar = $(".scroll-progress");

window.addEventListener("scroll", () => {

    if (!progressBar) return;

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent =
        (window.scrollY / total) * 100;

    progressBar.style.width =
        percent + "%";

});

/*==================================================
STICKY NAVBAR
==================================================*/

const header = $("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    }

    else {

        header.classList.remove("scrolled");

    }

});

/*==================================================
BACK TO TOP
==================================================*/

const topButton = $(".back-to-top");

window.addEventListener("scroll", () => {

    if (!topButton) return;

    if (window.scrollY > 500) {

        topButton.classList.add("show");

    }

    else {

        topButton.classList.remove("show");

    }

});

if (topButton) {

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*==================================================
SMOOTH SCROLL
==================================================*/

$$('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/*==================================================
REVEAL
==================================================*/

const revealItems = $$(
".property-card,.category-card,.feature-card,.city-card,.agent-card,.testimonial-card,.detail-section,.info-card"
);

const revealObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},{
threshold:.15
});

revealItems.forEach(item=>{

item.classList.add("hidden");

revealObserver.observe(item);

});

/*==================================================
BUTTON RIPPLE
==================================================*/

$$(".primary-btn,.secondary-btn,.detail-btn,.search-btn,.login-btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(

this.clientWidth,

this.clientHeight

);

const radius=diameter/2;

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.left=

e.clientX-

this.getBoundingClientRect().left-

radius+"px";

circle.style.top=

e.clientY-

this.getBoundingClientRect().top-

radius+"px";

circle.classList.add("ripple");

const old=this.querySelector(".ripple");

if(old){

old.remove();

}

this.appendChild(circle);

});

});/*==================================================
NEWSLETTER
==================================================*/

const newsletter = $(".newsletter form");

if(newsletter){

newsletter.addEventListener("submit",e=>{

e.preventDefault();

const email =
newsletter.querySelector("input");

const value = email.value.trim();

const regex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!regex.test(value)){

alert("Geçerli bir e-posta giriniz.");

email.focus();

return;

}

alert("Aboneliğiniz oluşturuldu.");

newsletter.reset();

});

}

/*==================================================
CONTACT FORM
==================================================*/

const contactForm =
$(".contact form");

if(contactForm){

contactForm.addEventListener("submit",e=>{

e.preventDefault();

let valid=true;

contactForm
.querySelectorAll("input,textarea")
.forEach(input=>{

if(input.value.trim()==""){

valid=false;

input.style.borderColor="#ff4b5c";

}else{

input.style.borderColor="#19C2FF";

}

});

if(!valid){

alert("Lütfen tüm alanları doldurun.");

return;

}

alert("Mesajınız gönderildi.");

contactForm.reset();

});

}

/*==================================================
THUMBNAILS
==================================================*/

const mainImage=$("#mainImage");

const thumbs=$$(".thumb");

thumbs.forEach(img=>{

img.addEventListener("click",()=>{

thumbs.forEach(item=>{

item.classList.remove("active");

});

img.classList.add("active");

if(mainImage){

mainImage.src=img.src;

}

});

});

/*==================================================
LIGHTBOX
==================================================*/

const lightbox=$("#lightbox");

const lightboxImage=$("#lightboxImage");

const closeLightbox=$("#closeLightbox");

if(mainImage){

mainImage.addEventListener("click",()=>{

if(!lightbox)return;

lightbox.classList.add("show");

lightboxImage.src=mainImage.src;

});

}

if(closeLightbox){

closeLightbox.addEventListener("click",()=>{

lightbox.classList.remove("show");

});

}

if(lightbox){

lightbox.addEventListener("click",e=>{

if(e.target===lightbox){

lightbox.classList.remove("show");

}

});

}

/*==================================================
IMAGE ZOOM
==================================================*/

$$(".property-image img,.main-image img").forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});

/*==================================================
COUNT UP
==================================================*/

const counters=$$(".counter");

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(!entry.isIntersecting)return;

const el=entry.target;

const target=parseInt(el.dataset.target);

let count=0;

const speed=Math.ceil(target/120);

const timer=setInterval(()=>{

count+=speed;

if(count>=target){

count=target;

clearInterval(timer);

}

el.innerText=new Intl.NumberFormat("tr-TR").format(count);

},20);

counterObserver.unobserve(el);

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});

/*==================================================
ACTIVE NAV
==================================================*/

const current=
window.location.pathname.split("/").pop();

$$(".nav-links a").forEach(link=>{

const href=link.getAttribute("href");

if(href===current){

link.classList.add("active");

}

});/*==================================================
CURSOR GLOW
==================================================*/

const cursor = document.createElement("div");

cursor.className = "cursor-glow";

document.body.appendChild(cursor);

window.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

/*==================================================
LAZY IMAGE
==================================================*/

const lazyImages = $$("img");

const imageObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const img = entry.target;

        img.style.opacity = "1";

        img.style.transform = "scale(1)";

        imageObserver.unobserve(img);

    });

}, {

    threshold: .15

});

lazyImages.forEach(img => {

    img.style.opacity = "0";

    img.style.transform = "scale(.96)";

    img.style.transition = ".7s";

    imageObserver.observe(img);

});

/*==================================================
GRID / LIST VIEW
==================================================*/

const gridButton = $("#gridView");

const listButton = $("#listView");

const propertyGrid = $("#propertyContainer");

if (gridButton && listButton && propertyGrid) {

    gridButton.addEventListener("click", () => {

        propertyGrid.classList.remove("list");

        gridButton.classList.add("active");

        listButton.classList.remove("active");

    });

    listButton.addEventListener("click", () => {

        propertyGrid.classList.add("list");

        listButton.classList.add("active");

        gridButton.classList.remove("active");

    });

}

/*==================================================
SEARCH INPUT EFFECT
==================================================*/

const searchInput = $("#searchInput");

if (searchInput) {

    searchInput.addEventListener("focus", () => {

        searchInput.parentElement.classList.add("focus");

    });

    searchInput.addEventListener("blur", () => {

        searchInput.parentElement.classList.remove("focus");

    });

}

/*==================================================
CARD HOVER
==================================================*/

$$(".property-card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.setProperty("--x", x + "px");

        card.style.setProperty("--y", y + "px");

    });

});

/*==================================================
PARALLAX HERO
==================================================*/

const hero = $(".hero");

window.addEventListener("scroll", () => {

    if (!hero) return;

    hero.style.backgroundPositionY =

        window.scrollY * 0.4 + "px";

});

/*==================================================
MOBILE MENU
==================================================*/

const menuButton = $(".menu-toggle");

const navLinks = $(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        menuButton.classList.toggle("active");

    });

}

/*==================================================
HEADER SHADOW
==================================================*/

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 30) {

        header.style.boxShadow =

            "0 15px 45px rgba(0,0,0,.25)";

    }

    else {

        header.style.boxShadow = "none";

    }

});

/*==================================================
CONSOLE
==================================================*/

console.clear();

console.log(

"%cPrimeNest",

"font-size:24px;color:#19C2FF;font-weight:bold;"

);

console.log(

"%cPremium Real Estate Platform",

"font-size:14px;color:#ffffff;"

);

console.log("script.js loaded...");/*==================================================
PERFORMANCE
==================================================*/

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

/*==================================================
PROPERTY CARD ANIMATION
==================================================*/

$$(".property-card").forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=".6s ease";

    setTimeout(()=>{

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*120);

});

/*==================================================
BUTTON HOVER


/*==================================================
CARD SHADOW EFFECT
==================================================*/

$$(".property-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.boxShadow="0 30px 70px rgba(25,194,255,.18)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow="";

    });

});

/*==================================================
IMAGE FADE
==================================================*/

$$("img").forEach(img=>{

    img.addEventListener("load",()=>{

        img.classList.add("loaded");

    });

});

/*==================================================
SECTION TITLE ANIMATION
==================================================*/

$$(".section-header").forEach(title=>{

    title.style.opacity="0";

    title.style.transform="translateY(40px)";

});

const titleObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

            entry.target.style.transition=".7s";

        }

    });

},{
threshold:.20
});

$$(".section-header").forEach(item=>{

    titleObserver.observe(item);

});

/*==================================================
PROPERTY IMAGE PARALLAX
==================================================*/

$$(".property-image").forEach(image=>{

    image.addEventListener("mousemove",e=>{

        const rect=image.getBoundingClientRect();

        const x=(e.clientX-rect.left)/rect.width-.5;

        const y=(e.clientY-rect.top)/rect.height-.5;

        image.style.transform=

        `rotateX(${y*-6}deg) rotateY(${x*6}deg)`;

    });

    image.addEventListener("mouseleave",()=>{

        image.style.transform="rotateX(0) rotateY(0)";

    });

});

/*==================================================
WINDOW RESIZE
==================================================*/

window.addEventListener("resize",()=>{

    document.documentElement.style.setProperty(

        "--window-width",

        window.innerWidth

    );

});

/*==================================================
KEYBOARD SHORTCUTS
==================================================*/

document.addEventListener("keydown",e=>{

    if(e.key==="Home"){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

});

/*==================================================
DISABLE RIGHT CLICK
(Sadece demo için)
==================================================*/

// document.addEventListener("contextmenu",e=>{

//     e.preventDefault();

// });

/*==================================================
COPYRIGHT
==================================================*/

console.log(
"%cPrimeNest v2.0",
"color:#19C2FF;font-size:20px;font-weight:bold;"
);

console.log(
"%cDeveloped with HTML • CSS • JavaScript",
"color:#ffffff;"
);

console.log(
"%cAll modules loaded successfully.",
"color:#65ff8f;"
);

/*==================================================
END
==================================================*/
document.querySelector(".loader")?.remove();