// Find every link inside <nav>, PLUS any footer link that starts with "#" (internal page links)
// This lets footer Quick Links (About/Events/Contact) trigger the same page-switching as the nav bar,
// while footer links to mailto:, Instagram, and Discord are correctly left alone since their hrefs don't start with "#"
const navLinks = document.querySelectorAll('nav a, footer a[href^="#"]');

// Find every <section> on the page and store them in a list
const sections = document.querySelectorAll('section');

navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        // Stop the browser's default behavior of jumping to the #id
        event.preventDefault(); 

        // Get the link's href (e.g. "#about") and remove the "#" to get just "about"
        const targetId = this.getAttribute('href').substring(1)

        // Hide every section first
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show only the section whose id matches the clicked link
        document.getElementById(targetId).classList.add('active');

        // highlight whichever nav link was just clicked, un-highlight the rest
        document.querySelectorAll('nav a').forEach(navLink => {
            navLink.classList.remove('current');
        });
        this.classList.add('current');
    });
});

// Greetings Section
const greetings = [
    "Greetings!",              // English
    "欢迎!",                    // Chinese (Mandarin)
    "환영합니다!",                // Korean
    "ようこそ!",                 // Japanese
    "Chào mừng!",              // Vietnamese
    "स्वागत है!",               // Hindi
    "Maligayang pagdating!",   // Filipino/Tagalog
    "ยินดีต้อนรับ!",             // Thai
    "Selamat datang!",         // Indonesian
    "স্বাগতম!",                 // Bengali
    "வரவேற்கிறோம்!",           // Tamil
    "خوش آمدید!",              // Urdu
    "ਜੀ ਆਇਆਂ ਨੂੰ!",             // Punjabi
    "स्वागत छ!",                // Nepali
    "Тавтай морил!",           // Mongolian
    "ကြိုဆိုပါတယ်!",             // Burmese
];

const greetingElement = document.getElementById('greeting');
let greetingIndex = 0;

// Every 2.5 seconds, fade out, swap the text, then fade back in
setInterval(function() {
    greetingElement.style.opacity = 0; // start fading out

    setTimeout(function() {
        // adding 1 and taking % length wraps it back to 0 instead of going out of bounds.
        greetingIndex = (greetingIndex + 1) % greetings.length; // move to next greeting, loop back to 0 at the end
        greetingElement.textContent = greetings[greetingIndex];
        greetingElement.style.opacity = 1; // fade back in
    }, 300); // wait for the fade-out to finish first (matches our 0.3s CSS transition)
}, 2500);

// -----------Carousel Section-----------
const carouselPhotos = [
    "images/carousel/photo1.jpg",
    "images/carousel/photo2.jpg",
    "images/carousel/photo3.jpg",
    "images/carousel/photo4.jpg",
    "images/carousel/photo5.jpg"
];

let carouselIndex = 0;

const carouselImage = document.getElementById('carouselImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showCarouselPhoto(index) {
    carouselImage.style.opacity = 0;   // fade out first

    setTimeout(function() {
        carouselImage.src = carouselPhotos[index];   // swap the photo while it's invisible
        carouselImage.style.opacity = 1;              // fade back in
    }, 300);   // matches the 0.3s transition timing in our CSS
}

function nextPhoto() {
    carouselIndex = (carouselIndex + 1) % carouselPhotos.length;
    showCarouselPhoto(carouselIndex);
}

function prevPhoto() {
    // subtract 1, but if it goes below 0, wrap around to the last photo instead
    carouselIndex = (carouselIndex - 1 + carouselPhotos.length) % carouselPhotos.length;
    showCarouselPhoto(carouselIndex);
}

nextBtn.addEventListener('click', nextPhoto);
prevBtn.addEventListener('click', prevPhoto);

setInterval(nextPhoto, 5000);

// ============ NAV BAR SCROLL EFFECT ============

const siteNav = document.querySelector('nav');

window.addEventListener('scroll', function() {
    if (window.scrollY > 40) {
        // Scrolled down at least 40px — add a class we can style
        siteNav.classList.add('scrolled');
    }
    else {
        siteNav.classList.remove('scrolled');
    }
});

// // ============ SMOOTH FADE BETWEEN PAGES EFFECT ============
// navLinks.forEach(link => {
//     link.addEventListener('click', function (event) {
//         event.preventDefault();

//         const targetId = this.getAttribute('href').substring(1);
//         const targetSection = document.getElementById(targetId);

//         const currentSection  = document.querySelector('section.active');
//         currentSection.style.opacity = 0;

//         setTimeout(function () {
//             sections.forEach(section => {
//                 section.classList.remove('active');
//             });
//             targetSection.classList.add('active');

//             // Fade the new section in
//         targetSection.style.opacity = 0;   // start invisible
//         requestAnimationFrame(function () {
//             targetSection.style.opacity = 1;   // then fade to visible
//         });

//         }, 200); // wait for the fade-out to finish first

//         document.querySelectorAll('nav a').forEach(navLink => {
//             navLink.classList.remove('current');
//         });
//         this.classList.add('current');
//     });
// });