const lenis = new Lenis({
  duration: 0.8,
  easing: t => 1 - Math.pow(1 - t, 4),
  smooth: true,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault() // stop default jump
    const target = document.querySelector(anchor.getAttribute('href'))
    if (target) {
      lenis.scrollTo(target, { offset: 0, duration: 1.2 }) // smooth scroll
    }
  })
})


new Swiper(".swiper", {
  speed: 900,
  grabCursor: true,
  resistanceRatio: 0.65,
  loop: true,

  slidesPerView: 1,
  spaceBetween: 0,

  parallax: true,

  autoplay: {
    delay: 4200,
    disableOnInteraction: false,
  },

  keyboard: {
    enabled: true,
  },

  mousewheel: {
    forceToAxis: true,
    sensitivity: 0.6,
  },

  pagination: {
    el: ".swiper-pagination",
    type: "progressbar",
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

gsap.registerPlugin(ScrollTrigger);

gsap.to(".parallax-1", {
  y: -250,
  ease: "none",
  scrollTrigger: {
    trigger: ".ms-1",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  },
});

gsap.utils.toArray(".hover-mask").forEach(el => {
  const defaultText = el.querySelector(".text-default");
  const hoverText = el.querySelector(".text-hover");

  el.addEventListener("mouseenter", () => {
    gsap.to(defaultText, { y: "-100%", duration: 0.5, ease: "power2.out" });
    gsap.to(hoverText, { y: "0%", duration: 0.5, ease: "power2.out" });
  });

  el.addEventListener("mouseleave", () => {
    gsap.to(defaultText, { y: "0%", duration: 0.5, ease: "power2.out" });
    gsap.to(hoverText, { y: "100%", duration: 0.5, ease: "power2.out" });
  });
});

gsap.utils.toArray(".masked-text").forEach((el) => {
  gsap.to(el.querySelector(".mask-inner"), {
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 80%", // mulai animasi pas element muncul 80% di viewport
      toggleActions: "play none none none"
    }
  });
});

