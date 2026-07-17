// FPSLab — Scroll Animations (IntersectionObserver)

export function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve stagger parents to allow re-animation
          if (!entry.target.classList.contains('stagger-children')) {
            observer.unobserve(entry.target);
          }
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  document.querySelectorAll('.animate-on-scroll, .stagger-children').forEach(el => {
    observer.observe(el);
  });
  
  return observer;
}

export function refreshScrollAnimations() {
  // Re-initialize for dynamically added elements
  setTimeout(() => initScrollAnimations(), 50);
}
