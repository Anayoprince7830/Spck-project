/* ===== Navigation Toggle ===== */
const menuBar = document.getElementById("menuBar");
const slideBar = document.getElementById("slideBar");

menuBar.addEventListener("click", (e) => {
  e.preventDefault();
  slideBar.classList.toggle("active");

  if (slideBar.classList.contains("active")) {
    menuBar.classList.add("fa-xmark");
    menuBar.classList.remove("fa-bars");
  } else {
    menuBar.classList.add("fa-bars");
    menuBar.classList.remove("fa-xmark");
  }
});

/* ===== Hero Image Slider ===== */
const images = [
  "images/cover.jpeg",
  "images/barbshop2.jpeg",
  "images/barbshop.jpg"
];

let index = 0;
const heroImg = document.getElementById("heroImg");

const change = () => {
  index = (index + 1) % images.length;
  heroImg.src = images[index];
};

setInterval(change, 5000);

/* ===== Comment Slider Buttons (Safe Check Added) ===== */
const scrollBtn = document.getElementById("peoplecomment");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

if (scrollBtn && backBtn && nextBtn) {
  nextBtn.addEventListener("click", () => {
    scrollBtn.scrollTo({
      left: scrollBtn.scrollLeft + 810,
      behavior: "smooth"
    });
  });

  backBtn.addEventListener("click", () => {
    scrollBtn.scrollTo({
      left: scrollBtn.scrollLeft - 810,
      behavior: "smooth"
    });
  });
}

/* ===== Booking Form Submit ===== */
const form = document.querySelector(".booking-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("nameBtn").value.trim();
    const email = document.getElementById("emailBtn").value.trim();
    const phone = document.getElementById("phoneBtn").value.trim();

    if (name === "" || email === "" || phone === "") {
      alert("Please fill all required fields.");
      return;
    }

    alert("Thank you for choosing our brand SkiTee, we will message you through your email/phone.");

    form.reset();
  });
}