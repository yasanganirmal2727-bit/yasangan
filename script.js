const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");

let w, h;
let petals = [];
let wind = 0;
let windTarget = 0;

const isMobile = /Mobi|Android/i.test(navigator.userAgent);
const PETAL_COUNT = isMobile ? 40 : 80;

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function createPetals() {
  petals.length = 0;
  for (let i = 0; i < PETAL_COUNT; i++) {
    const depth = Math.random(); // depth = blending layer
    petals.push({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 4 + depth * 6,
      speed: 0.2 + depth * 0.6,
      sway: depth * 1.2,
      alpha: 0.05 + depth * 0.2,
      depth
    });
  }
}

createPetals();

// Soft wind shifts
setInterval(() => {
  windTarget = (Math.random() - 0.5) * (isMobile ? 0.4 : 0.8);
}, 5000);

function drawPetal(p) {
  ctx.beginPath();
  ctx.ellipse(p.x, p.y, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
  ctx.fill();
}

function animate() {
  ctx.clearRect(0, 0, w, h);

  // ✨ Light blend with background
  ctx.globalCompositeOperation = "screen";

  wind += (windTarget - wind) * 0.01;

  for (let p of petals) {
    drawPetal(p);

    p.y += p.speed;
    p.x += wind + Math.sin(p.y * 0.01) * p.sway;

    if (p.y > h + 20) {
      p.y = -20;
      p.x = Math.random() * w;
    }
    if (p.x > w + 20) p.x = -20;
    if (p.x < -20) p.x = w + 20;
  }

  ctx.globalCompositeOperation = "source-over";
  requestAnimationFrame(animate);
}

animate();



const dots = document.querySelectorAll('.dot');

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    // Remove active class from all dots
    dots.forEach(d => d.classList.remove('active'));
    // Add active class to clicked dot
    dot.classList.add('active');
    
    // Logic to change content would go here
    console.log(`Switching to slide ${index + 1}`);
  });
});
























let currentIdx = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let autoSlideInterval;

function showSlide(index) {
  // Loop logic
  if (index >= slides.length) currentIdx = 0;
  else if (index < 0) currentIdx = slides.length - 1;
  else currentIdx = index;

  // Remove active classes
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  // Add active classes to current
  slides[currentIdx].classList.add('active');
  dots[currentIdx].classList.add('active');
}

function changeSlide(step) {
  resetTimer();
  showSlide(currentIdx + step);
}

function setSlide(index) {
  resetTimer();
  showSlide(index);
}

// Automatic transition
function startTimer() {
  autoSlideInterval = setInterval(() => {
    showSlide(currentIdx + 1);
  }, 4000); // Change slide every 4 seconds
}

function resetTimer() {
  clearInterval(autoSlideInterval);
  startTimer();
}

// Start the show
startTimer();











<script>
let slides = document.querySelectorAll(".testimonial-slide");
let dots = document.querySelectorAll(".dot");
let current = 0;
let timer;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    current = index;
}

function changeSlide(direction) {
    current += direction;

    if (current < 0) current = slides.length - 1;
    if (current >= slides.length) current = 0;

    showSlide(current);
    resetAuto();
}

function setSlide(index) {
    showSlide(index);
    resetAuto();
}

function autoSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
}

function resetAuto() {
    clearInterval(timer);
    timer = setInterval(autoSlide, 4000);
}

// Start
timer = setInterval(autoSlide, 4000);
</script>













const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('#next');
const prevBtn = document.querySelector('#prev');
let currentIndex = 0;
const intervalTime = 5000; // 5 seconds
let slideInterval;

const nextSlide = () => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('active');
};

const prevSlide = () => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
};

// Handle Manual Clicks
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
});

// Auto-play Logic
function startSlide() {
    slideInterval = setInterval(nextSlide, intervalTime);
}

function resetTimer() {
    clearInterval(slideInterval);
    startSlide();
}

startSlide();

const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('#next');
const prevBtn = document.querySelector('#prev');
let currentIndex = 0;
const intervalTime = 5000; // 5 seconds
let slideInterval;

const nextSlide = () => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add('active');
};

const prevSlide = () => {
    slides[currentIndex].classList.remove('active');
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
};

// Handle Manual Clicks
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
});

// Auto-play Logic
function startSlide() {
    slideInterval = setInterval(nextSlide, intervalTime);
}

function resetTimer() {
    clearInterval(slideInterval);
    startSlide();
}

startSlide();

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('#next');
    const prevBtn = document.querySelector('#prev');
    
    let currentIndex = 0;
    let slideInterval;
    const intervalTime = 5000; // Time in milliseconds (5 seconds)

    // Function to change slides
    function showSlide(index) {
        // Remove active class from all slides
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Add active class to the target slide
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    }

    // Manual Navigation
    nextBtn.addEventListener('click', () => {
        nextSlide();
        restartAutoPlay(); // Reset timer on click
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        restartAutoPlay(); // Reset timer on click
    });

    // Auto-play Logic
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function restartAutoPlay() {
        clearInterval(slideInterval);
        startAutoPlay();
    }

    // Initialize the slider
    startAutoPlay();
});




const swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 50,      // Slide rotation in degrees
    stretch: 0,       // Pull slides closer together (in px)
    depth: 100,       // Depth offset (Z-axis distance)
    modifier: 1,      // Multiplies the effect
    slideShadows: true, // Enables 3D shadows
  },
  pagination: {
    el: ".swiper-pagination",
  },
});







let index = 0;
const slider = document.querySelector(".slider");
const cards = document.querySelectorAll(".card");

function getCardsPerView(){
    if(window.innerWidth < 600) return 1;
    if(window.innerWidth < 900) return 2;
    return 3;
}

function slide(direction){
    const cardsPerView = getCardsPerView();
    const maxIndex = cards.length - cardsPerView;

    index += direction;

    if(index < 0) index = 0;
    if(index > maxIndex) index = maxIndex;

    const movePercent = (100 / cardsPerView) * index;
    slider.style.transform = `translateX(-${movePercent}%)`;
}

/* Auto play */
setInterval(()=>{
    slide(1);
},3000);

window.addEventListener("resize", ()=> slide(0));









//////////////////



let index = 0;
const slider = document.querySelector(".slider");
const cards = document.querySelectorAll(".card");

function getCardsPerView(){
    if(window.innerWidth < 600) return 1;
    if(window.innerWidth < 900) return 2;
    return 3;
}

function slide(direction){
    const cardsPerView = getCardsPerView();
    const maxIndex = cards.length - cardsPerView;

    index += direction;

    if(index < 0) index = 0;
    if(index > maxIndex) index = maxIndex;

    const movePercent = (100 / cardsPerView) * index;
    slider.style.transform = `translateX(-${movePercent}%)`;
}

/* Auto play */
setInterval(()=>{
    slide(1);
},3000);

window.addEventListener("resize", ()=> slide(0));


let index = 0;
const slider = document.querySelector(".slider");
const cards = document.querySelectorAll(".card");
const dotsBox = document.getElementById("dots");

function getCardsPerView(){
    if(window.innerWidth < 600) return 1;
    if(window.innerWidth < 900) return 2;
    return 3;
}

function createDots(){
    dotsBox.innerHTML = "";
    const pages = Math.ceil(cards.length / getCardsPerView());

    for(let i=0;i<pages;i++){
        const dot = document.createElement("span");
        dot.onclick = ()=> goToSlide(i);
        dotsBox.appendChild(dot);
    }
}

function updateDots(){
    const pages = dotsBox.children;
    [...pages].forEach(dot => dot.classList.remove("active"));
    const currentPage = Math.floor(index / getCardsPerView());
    if(pages[currentPage]) pages[currentPage].classList.add("active");
}

function goToSlide(page){
    index = page * getCardsPerView();
    slide(0);
}

function slide(direction){
    const cardsPerView = getCardsPerView();
    const maxIndex = cards.length - cardsPerView;

    index += direction;

    if(index < 0) index = 0;
    if(index > maxIndex) index = maxIndex;

    const movePercent = (100 / cardsPerView) * index;
    slider.style.transform = `translateX(-${movePercent}%)`;

    updateDots();
}

/* Auto play */
setInterval(()=>{
    slide(1);
},3000);

/* Rebuild on resize */
window.addEventListener("resize", ()=>{
    createDots();
    slide(0);
});

/* Init */
createDots();
updateDots();






    const tabs = document.querySelectorAll('.tab, .tab_active');
    const foodItems = document.querySelectorAll('.food-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active class styling
            tabs.forEach(t => {
                t.classList.remove('tab_active');
                t.classList.add('tab');
            });
            this.classList.add('tab_active');
            this.classList.remove('tab');

            const filter = this.getAttribute('data-filter');

            foodItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block'; // Show item
                } else {
                    item.style.display = 'none';  // Hide item
                }
            });
        });
    });


   
    // Select all the filter buttons and the food images
    const tabs = document.querySelectorAll('.filter-tabs > div');
    const foodItems = document.querySelectorAll('.food-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 1. Update the visual "active" state of the buttons
            tabs.forEach(t => {
                t.classList.remove('tab_active');
                t.classList.add('tab');
            });
            this.classList.add('tab_active');
            this.classList.remove('tab');

            // 2. Get the text of the clicked button (Pizza, Soup, etc.)
            const category = this.querySelector('h3').innerText.toLowerCase().trim();

            // 3. Filter the images
            foodItems.forEach(item => {
                // Get the alt text or a category from the image to compare
                const itemType = item.querySelector('img').getAttribute('alt').toLowerCase();

                if (category === 'all items' || itemType.includes(category)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
