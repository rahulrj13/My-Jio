


document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('overlay');

    menuToggle.addEventListener('click', function() {
        
        if (mobileMenu.classList.contains('translate-x-0')) {
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        } else {
            mobileMenu.classList.remove('-translate-x-full');
            mobileMenu.classList.add('translate-x-0');
            overlay.classList.remove('hidden');
        }
    });

    overlay.addEventListener('click', function() {
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    });
});




const hero = [
  {
    id: 1,
    img: "https://myjiostatic.cdn.jio.com/cms/assets/new-home/2025/matching-number-le.webp",
    desc1: "Love your current <br> mobile number?",
    desc2: "Get a new Jio number matching your current, one for <br> just ₹50",
    btn: "Block your number now",
  },
];
const hero2 = [
  {
    id: 2,
    img: "https://myjiostatic.cdn.jio.com/cms/assets/new-home/2025/april/unlimited-offer-desk.webp",
    desc1: "90-day JioHotstar trial, FREE Wi-Fi",
    desc2: "All yours with Jio Unlimited Offer plans starting at <br> ₹349",
    btn: "Claim offer",
  },
];
const hero3 = [
  {
    id: 3,
    img: "https://myjiostatic.cdn.jio.com/cms/assets/home-2025/JioGames-WhiteText-Product%20Logo.svg",
    desc1: "Here's your free gaming pass",
    desc2: "Time to turn your PC into a gaming machine.",
    btn: "Claim now",
  },
];

let heroImg = document.querySelector(".heroImg");
const allHeroes = [...hero, ...hero2, ...hero3];
let currentSlide = 0;

allHeroes.forEach((item) => {
  heroImg.innerHTML += `
        <div class="hero-slide flex-shrink-0 w-[80%] h-[65vh] bg-cover bg-center relative rounded-2xl overflow-hidden"
             style="background-image: url('${
               item.id === 3
                 ? "https://myjiostatic.cdn.jio.com/cms/assets/jioapps/jiogames/Jio-Games-July-Desktop.webp"
                 : item.img
             }'); transition: transform 1s ease-in-out;">
            <div class="absolute inset-0 ${
              item.id === 2 ? "bg-black/10" : "bg-black/30"
            }">
            </div>
            <div class="relative z-10 pl-10 pt-[160px] ${
              item.id === 2 ? "text-black" : "text-white"
            }">
                ${
                  item.id === 3
                    ? `<img src="${item.img}" class="h-12 mb-4"/>`
                    : ""
                }
                <h1 class="text-3xl chipa font-bold">${item.desc1}</h1>
                <p class="chipa">${item.desc2}</p>
                <button class="bg-blue-600 p-3 chipa rounded-full text-white mt-5">${
                  item.btn
                }</button>
            </div>
        </div>`;
});

const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const currentSlideDisplay = document.querySelector(".current-slide");
const totalSlidesDisplay = document.querySelector(".total-slides");
const slides = document.querySelectorAll(".hero-slide");

totalSlidesDisplay.textContent = slides.length;

function updateSlider() {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(-${currentSlide * 100}%)`;
  });
  currentSlideDisplay.textContent = currentSlide + 1;
}

// Infinite Scroll Logic (Smooth wrap-around)
leftBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
});

rightBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
});

updateSlider();

const slider = document.getElementById("slider");
const phoneBtn = document.getElementById("phoneBtn");
const postpaidBtn = document.getElementById("postpaidBtn");
const phoneInput = document.getElementById("phoneInput");
const postpaidInput = document.getElementById("postpaidInput");
const ptag = document.getElementById("p-tag");

function setActiveButton(activeBtn, inactiveBtn) {
  activeBtn.classList.add("active-btn", "text-black");
  activeBtn.classList.remove("hover:bg-blue-200", "text-gray-500");
  inactiveBtn.classList.remove("active-btn", "text-black");
  inactiveBtn.classList.add("hover:bg-blue-200", "text-gray-500");
}

phoneBtn.addEventListener("click", () => {
  slider.style.left = "4px";
  phoneInput.classList.remove("hidden");
  postpaidInput.classList.add("hidden");
  setActiveButton(phoneBtn, postpaidBtn);

  if (ptag) {
    ptag.style.display = "none";
  }
});

postpaidBtn.addEventListener("click", () => {
  slider.style.left = "calc(50% + 2px)";
  postpaidInput.classList.remove("hidden");
  phoneInput.classList.add("hidden");
  setActiveButton(postpaidBtn, phoneBtn);

  if (ptag) {
    ptag.style.display = "block";
  }
});

const jioNumberInput = document.getElementById("jioNumber");

jioNumberInput.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "");
});
