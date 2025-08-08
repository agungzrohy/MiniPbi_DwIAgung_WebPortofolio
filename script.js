// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Initially hide navLinks on mobile
navLinks.style.display = "none";

menuBtn.addEventListener("click", () => {
  if (navLinks.style.display === "flex") {
    navLinks.style.display = "none";
  } else {
    navLinks.style.display = "flex";
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    window.scrollTo({
      top: targetElement.offsetTop - 70,
      behavior: "smooth",
    });

    // Close mobile menu if open
    navLinks.style.display = "none";
  });
});

// Animate skill bars on scroll
const skillBars = document.querySelectorAll(".skill-progress");

function animateSkillBars() {
  skillBars.forEach((bar) => {
    const width = bar.getAttribute("style").match(/\d+/)[0];
    bar.style.width = "0%";

    setTimeout(() => {
      bar.style.width = width + "%";
    }, 100);
  });
}

AOS.init({
  duration: 1000,
  once: false,
  easing: "ease-in-out",
});
