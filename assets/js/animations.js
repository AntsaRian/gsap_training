// Initialisation de GSAP et ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function animateCSS(elOrSelector, animationName, callback) {
    const node = (typeof elOrSelector === 'string')
        ? document.querySelector(elOrSelector)
        : elOrSelector;

    if (!node) {
        // Element introuvable : échouer silencieusement ou logguer
        console.warn("animateCSS: element not found", elOrSelector);
        if (typeof callback === "function") callback();
        return Promise.reject("element not found");
    }

    // Retourne une Promise pour pouvoir utiliser .then(...) si besoin
    return new Promise((resolve) => {
        node.classList.add("animate__animated", animationName);

        function handleAnimationEnd(event) {
        node.classList.remove("animate__animated", animationName);
        node.removeEventListener("animationend", handleAnimationEnd);
        if (typeof callback === "function") callback(event);
        resolve(event);
        }

        node.addEventListener("animationend", handleAnimationEnd);
    });
}

document.addEventListener("DOMContentLoaded", function() {
  animateCSS('#hero-content', 'animate__lightSpeedInLeft');
});

const button = document.querySelector("#cta-button");

button.addEventListener("mouseenter", () => {
animateCSS("#cta-button", "animate__bounceIn");
});

// ========================================
// GSAP ANIMATIONS - TRAINING SITE
// ========================================

// ========================================
// NAVIGATION
// ========================================
// TODO: Animer l'apparition du header au scroll
// TODO: Animer le menu burger (ouverture/fermeture)
// TODO: Smooth scroll vers les sections

// Header qui apparaît/disparaît au scroll
let lastScroll = 0;

gsap.to('.header', {
  yPercent: -100,
  paused: true,
  duration: 0.3,
  ease: "power2.inOut"
});

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > lastScroll && currentScroll > 100) {
    // Scroll vers le bas - cacher le header
    gsap.to('.header', { yPercent: -100, duration: 0.3 });
  } else {
    // Scroll vers le haut - montrer le header
    gsap.to('.header', { yPercent: 0, duration: 0.3 });
  }
  
  lastScroll = currentScroll;
});


// ========================================
// HERO SECTION
// ========================================
// TODO: Animer le titre (reveal from bottom)
// TODO: Animer le sous-titre (fade in + slide)
// TODO: Animer le bouton CTA (scale + bounce)
// TODO: Animer les formes géométriques (floating animation)

gsap.fromTo(".hero-shape", 
  { y: -20, skewX: -30 }, 
  { 
    y: 20,
    skewX: -30,
    duration: 2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    stagger: 0.8   // petit décalage entre chaque shape
  }
);


// ========================================
// STATS SECTION
// ========================================
// TODO: Counter animation pour les chiffres
// TODO: Reveal animation au scroll (stagger les items)

gsap.fromTo(".stats-section", 
    { scale: 0.9, opacity: 0.9 },
    { 
        scale: 1.2,
        opacity: 1,
        duration: 1.2,
        ease: "power1.in",
        scrollTrigger: {
            start: "top 90%",
            scrub: true,
            trigger: ".stats-section",
            toggleActions: "play none reverse reverse"
        } 
    }
);

document.querySelectorAll('.stat-number').forEach((el) => {
const target = parseInt(el.dataset.target, 10);
const suffix = el.dataset.suffix || '';
if (isNaN(target)) return; // ignore if no numeric target

const obj = { val: 0 };

gsap.to(obj, {
    val: target,
    duration: 2,
    ease: "power3.out",
    scrollTrigger: {
    trigger: el,
    start: "top 90%",
    toggleActions: "play none restart none",
    },
    onUpdate: () => {
    el.textContent = Math.round(obj.val).toLocaleString('fr-FR') + suffix;
    }
});
});

// ========================================
// FEATURES SECTION
// ========================================
// TODO: Reveal cards avec stagger
// TODO: Hover animations (scale, shadow)
// TODO: Parallax effect sur les cards

gsap.to(".section-title", {
  scrollTrigger: {
    trigger: ".stats-section",
    start: "top 90%",
    toggleActions: "play none reverse reverse",
    onEnter: () => animateCSS(".section-title", "animate__zoomIn"),
    onLeaveBack: () => animateCSS(".section-title", "animate__zoomOut")
  }
});

gsap.fromTo(".feature-card",
    {
        y: 500,
        filter: "blur(10px)",
    },
    {
        y: 0,
        filter: "blur(0px)",
        duration: 1.5,
        ease: "power3.Out",
        stagger: 0.1,
        scrollTrigger: {
            start: "top 100%",
            trigger: ".feature-card",
            scrub: 2,
            toggleActions: "play none reverse reverse"
        }
    }
);

// ========================================
// CAROUSEL SECTION
// ========================================
// TODO: Créer la navigation du carousel (prev/next)
// TODO: Auto-play avec pause au hover
// TODO: Animation de transition entre slides
// TODO: Dots navigation avec sync

const images = document.querySelectorAll(".carousel-slide img");
let current = 0;

function nextImage() {
  let currentImg = images[current];
  animateCSS(currentImg, "animate__fadeOut", () => {
    currentImg.classList.remove("active");

    current = (current + 1) % images.length;
    let nextImg = images[current];
    nextImg.classList.add("active");

    animateCSS(nextImg, "animate__fadeIn");
  });
}

function previousImage() {
    let currentImg = images[current];
    animateCSS(currentImg, "animate__fadeOut", () => {
    currentImg.classList.remove("active");
    current = (current - 1 + images.length) % images.length;
    let prevImg = images[current];
    prevImg.classList.add("active");
    animateCSS(prevImg, "animate__fadeIn");
    });
}

document.getElementById("previous_img").addEventListener("click", () => {
    previousImage();
});

document.getElementById("next_img").addEventListener("click", () => {
    nextImage();
});

gsap.fromTo(".carousel-section", 
    { 
        y: -500,
        opacity: 0.3 
    },
    {
        y: 0,
        opacity: 1,
        duration: 2,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
            trigger: ".carousel-section",
            start: "top 90%",
            scrub: 2,
            toggleActions: "play none reverse reverse"
        }

    }
);

// ========================================
// CARDS SECTION
// ========================================
// TODO: Reveal animation avec stagger
// TODO: Hover effects (tilt, scale)
// TODO: Image reveal animation

const cardElements = document.querySelectorAll('.project-card');

gsap.fromTo(cardElements, 
    { opacity: 0},
    {
        opacity: 1,
        duration:1.5,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
            trigger: cardElements,
            start: "top 90%",
            scrub: 2,
            toggleActions: "play none none restart",
            onEnter: () => {
                cardElements.forEach((el, index) => {
                    animateCSS(el, "animate__zoomIn");
                });
            }
        }
    }
);

// ========================================
// ARTICLE SECTION 
// ========================================
// TODO: Parallax scroll sur l'image hero
// TODO: Fade in paragraphes au scroll
// TODO: Animate blockquote (slide from left)
// TODO: Progress bar de lecture
gsap.fromTo(".article-title, .article-meta, .article-image-hero", 
    { 
        y: -500,
        opacity: 0.3 
    },
    {
        y: 0,
        opacity: 1,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".article-title, .article-meta, .article-image-hero",
            start: "top 90%",
            scrub: 2,
            toggleActions: "play none reverse reverse"
        }

    }
);

gsap.to(".astuce_pro", 
    {
        color: "rgb(255, 0, 0)",
        duration: 1.5,
        ease: "power2.inOut",
        scrollTrigger: {
            trigger: ".astuce_pro",
            start: "top 80%",
            end: "bottom 50%",
            toggleActions: "play none restart reverse"
        }
    }
);

gsap.to(".article-highlight",
    {
        borderColor: "rgb(255, 0, 0)",
        duration: 1.5,
        ease: "power2.inOut",
        scrollTrigger: {
            trigger: ".article-highlight",
            start: "top 80%",
            end: "bottom 50%",
            toggleActions: "play none restart reverse"
        }
    }
);

// ========================================
// TESTIMONIALS SECTION
// ========================================
// TODO: Reveal cards avec rotation effect
// TODO: Avatar animation (scale from center)
// TODO: Carousel testimonials (optionnel)

gsap.from("#testimonials_div", {
    duration: 2.5,
    ease: "power1.out",
    stagger: 0.5,
    scrollTrigger: {
        trigger: "#testimonials_div",
        start: "top 90%",
        toggleActions: "play none reverse reverse",
        onEnter: () => animateCSS("#testimonials_div", "animate__slideInRight"),
        onLeaveBack: () => animateCSS("#testimonials_div", "animate__slideOutRight")
    },
});

// ========================================
// NEWSLETTER SECTION
// ========================================
// TODO: Reveal animation (zoom in)
// TODO: Input focus animations
// TODO: Submit button interaction

gsap.from("#newsletter_div", {
    duration: 2.5,
    ease: "power1.out",
    stagger: 0.5,
    scrollTrigger: {
        trigger: "#newsletter_div",
        start: "top 90%",
        toggleActions: "play none reverse reverse",
        onEnter: () => animateCSS("#newsletter_div", "animate__slideInDown"),
        onLeaveBack: () => animateCSS("#newsletter_div", "animate__slideInUp")
    },
});

// ========================================
// CONTACT SECTION
// ========================================
// TODO: Form reveal animation
// TODO: Input animations (focus effects)
// TODO: Contact info stagger reveal

gsap.from("#section-title_contact", {
    duration: 2.5,
    ease: "power1.out",
    stagger: 0.5,
    scrollTrigger: {
        trigger: "#section-title_contact",
        start: "top 90%",
        toggleActions: "play none reverse reverse",
        onEnter: () => animateCSS("#section-title_contact", "animate__slideInDown"),
        onLeaveBack: () => animateCSS("#section-title_contact", "animate__slideInUp")
    },
});

gsap.fromTo(".contact-grid", 
    {
        y: 500,
        opacity: 0.3
    },
    {
        duration: 1.5,
        opacity: 1,
        y: 0,
        ease: "power2.out",
        stagger: 0.3,
        scrollTrigger: {
            trigger: ".contact-grid",
            start: "top 100%",
            toggleActions: "play none none reverse"
        }
    }
);

// ========================================
// FOOTER
// ========================================
// TODO: Reveal animation pour les colonnes
// TODO: Hover animations sur les liens


gsap.fromTo("#footer_div", 
    {
        filter: "blur(4px)",
    },
    {
        filter: "blur(0px)",
        duration: 1,
        ease: "power3.Out",
        stagger: 0.3,
        scrollTrigger: {
            start: "top 80%",
            trigger: "#footer_div",
            toggleActions: "play none reverse reverse"
        }
    }
);

// ========================================
// SCROLL ANIMATIONS GLOBALES
// ========================================
// TODO: Smooth scroll
// TODO: Parallax backgrounds
// TODO: Scroll progress indicator


// ========================================
// INTERACTIONS & MICRO-ANIMATIONS
// ========================================
// TODO: Mouse follower (optionnel)
// TODO: Cursor custom (optionnel)
// TODO: Page transition (optionnel)


// ========================================
// HELPERS & UTILITIES
// ========================================

// Fonction pour animer les compteurs
function animateCounter(element, target, duration = 2) {
    // TODO: Implémenter l'animation de compteur
}

// Fonction pour le reveal au scroll
function revealOnScroll(selector, options = {}) {
    // TODO: Implémenter le reveal générique
}

// Fonction pour le parallax
function parallaxEffect(selector, speed = 0.5) {
    // TODO: Implémenter l'effet parallax
}


// ========================================
// INIT
// ========================================
// TODO: Appeler toutes les fonctions d'initialisation
// window.addEventListener('DOMContentLoaded', () => {
//     initNavigation();
//     initHero();
//     initStats();
//     // etc...
// });


// ========================================
// CONSEILS & ASTUCES
// ========================================
/*
GSAP Tips:
1. Utilise gsap.to() pour animer vers un état
2. Utilise gsap.from() pour animer depuis un état
3. Utilise gsap.fromTo() pour un contrôle total
4. ScrollTrigger est ton ami pour les animations au scroll
5. Les timelines permettent d'enchaîner facilement
6. Stagger permet d'animer plusieurs éléments avec délai
7. Ease = courbe d'accélération (power2, elastic, bounce...)

Exemples de base:

// Animation simple
gsap.to('.element', {
    x: 100,
    duration: 1,
    ease: 'power2.out'
});

// Avec ScrollTrigger
gsap.from('.element', {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.element',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
});

// Timeline
const tl = gsap.timeline();
tl.from('.title', { y: 50, opacity: 0 })
  .from('.subtitle', { y: 30, opacity: 0 }, '-=0.3')
  .from('.button', { scale: 0, duration: 0.5 });

// Stagger
gsap.from('.cards', {
    y: 100,
    opacity: 0,
    stagger: 0.2,
    duration: 1
});

Bon courage ! 🚀
*/