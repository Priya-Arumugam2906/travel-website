const menuBtn = document.querySelector(".nav-menu-btn");
const navLinks=document.querySelector(".nav-links");
const menuBtnIcon = document.querySelector(".nav-menu-btn i");

menuBtn.onclick=()=>{
    navLinks.classList.toggle('open');

    const isopen=navLinks.classList.contains('open');
    menuBtnIcon.classList=isopen?"fa-solid fa-xmark":"fa-solid fa-bars";
};

navLinks.onclick=()=>{
    navLinks.classList.remove("open");
    menuBtnIcon.classList="fa-solid fa-bars";
};


const scrollRevealOption ={
    distance:"50px",
    origin:"bottom",
    duration:1000,
};
ScrollReveal().reveal(".header-content h1", {
    ...scrollRevealOption,
    
});
ScrollReveal().reveal(".header-content .section-description", {
    ...scrollRevealOption,
    delay:500,
});
ScrollReveal().reveal(".header-content form", {
    ...scrollRevealOption,
    delay:1000,
});

ScrollReveal().reveal(".header-content img", {
    ...scrollRevealOption,
    origin:"left",
    delay:1500,
});
ScrollReveal().reveal(".about-content h2", {
    ...scrollRevealOption,
    delay:500,
});
ScrollReveal().reveal(".about-content .section-description", {
    ...scrollRevealOption,
    delay:1000,
});
ScrollReveal().reveal(".about-content .about-signature", {
    ...scrollRevealOption,
    delay:1500,
});
ScrollReveal().reveal(".tour-card", {
    ...scrollRevealOption,
    interval:500,
});
ScrollReveal().reveal(".destination-card", {
    ...scrollRevealOption,
    interval:500,
});


const swiper = new Swiper(".swiper",{
    loop:true,
});

ScrollReveal().reveal(".blog-card", {
    ...scrollRevealOption,
    interval:500,
});


const banner=document.querySelector(".banner-wrapper");
const bannerImages=Array.from(banner.children);

bannerImages.forEach(item=>{
    const duplicateNode = item.cloneNode(true)
    duplicateNode.setAttribute("aria-hidden",true)
    banner.appendChild(duplicateNode);
})
