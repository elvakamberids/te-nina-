document.addEventListener("DOMContentLoaded", () => {
  initializeScrollAnimations();
  initializeSmoothScroll();
  initializeTestimonials();
});

function initializeScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function initializeSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.focus({ preventScroll: true });
    });
  });
}

function initializeTestimonials() {
  const track = document.querySelector(".testimonial-track");
  if (!track) return;

  const slides = Array.from(track.children);
  if (slides.length < 2) return;

  let activeIndex = 0;
  let interval = setInterval(() => {
    activeIndex = (activeIndex + 1) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
  }, 5000);

  // Pause on hover for accessibility
  const sliderContainer = document.querySelector('.testimonial-slider');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => clearInterval(interval));
    sliderContainer.addEventListener('mouseleave', () => {
      clearInterval(interval);
      interval = setInterval(() => {
        activeIndex = (activeIndex + 1) % slides.length;
        track.style.transform = `translateX(-${activeIndex * 100}%)`;
      }, 5000);
    });
  }
}

function initializeThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  const root = document.body;
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    root.classList.add('dark');
    toggle.textContent = '☀️';
    toggle.setAttribute('aria-label', 'Switch to light mode');
  }

  toggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    toggle.textContent = isDark ? '☀️' : '🌙';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// Mobile nav toggle
function initializeMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-navigation');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initializeScrollAnimations();
  initializeSmoothScroll();
  initializeTestimonials();
  initializeThemeToggle();
  initializeMobileNav();
});
