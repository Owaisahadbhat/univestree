<<<<<<< HEAD
// script.js

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* Close mobile menu */

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });

});

/* Navbar shadow */

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){
    navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
  }

  else{
    navbar.style.boxShadow = "none";
  }

});

/* Scroll reveal */

const revealElements = document.querySelectorAll(
  ".card, .team-card, .service-card, .branding-card, .event-card"
);

revealElements.forEach(el => {

  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.6s ease";

});

function revealOnScroll(){

  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {

    const top = el.getBoundingClientRect().top;

    if(top < triggerBottom){
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* Active navbar links */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute("id");
    }

  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }

  });

=======
// script.js

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* Close mobile menu */

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });

});

/* Navbar shadow */

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){
    navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
  }

  else{
    navbar.style.boxShadow = "none";
  }

});

/* Scroll reveal */

const revealElements = document.querySelectorAll(
  ".card, .team-card, .service-card, .branding-card, .event-card"
);

revealElements.forEach(el => {

  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.6s ease";

});

function revealOnScroll(){

  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {

    const top = el.getBoundingClientRect().top;

    if(top < triggerBottom){
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* Active navbar links */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute("id");
    }

  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }

  });

>>>>>>> b5ecc2ec6f4700f585d0fa3b0d9d8cba5caf4254
});