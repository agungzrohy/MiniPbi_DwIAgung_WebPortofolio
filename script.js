// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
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
    navLinks.classList.remove("active");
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

// Intersection Observer for scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.id === "skills") {
          animateSkillBars();
        }
        entry.target.classList.add("animated");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

// Observe sections
document.querySelectorAll("section").forEach((section) => {
  observer.observe(section);
});
