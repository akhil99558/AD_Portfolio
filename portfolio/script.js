document.addEventListener('DOMContentLoaded', () => {

  // Multi-Carousel Logic dynamically handles all elements with .carousel-container
  const carousels = document.querySelectorAll('.carousel-container');

  carousels.forEach(container => {
    const track = container.querySelector('.carousel-track');
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const nextBtn = container.querySelector('.next-btn');
    const prevBtn = container.querySelector('.prev-btn');

    if(slides.length === 0) return;

    const setSlidePositions = () => {
      // Get exact width
      const slideWidth = slides[0].getBoundingClientRect().width;
      
      slides.forEach((slide, index) => {
        slide.style.left = slideWidth * index + 'px';
      });
      
      // Keep proper placement of the currently active slide
      const currentSlide = track.querySelector('.current-slide') || slides[0];
      if (!currentSlide.classList.contains('current-slide')) {
         currentSlide.classList.add('current-slide');
      }
      
      track.style.transition = 'none';
      track.style.transform = 'translateX(-' + currentSlide.style.left + ')';
      
      // Force layout calculation
      track.offsetHeight;
      track.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    };

    setSlidePositions();

    // Recalculate on screen resize
    window.addEventListener('resize', setSlidePositions);

    const moveToSlide = (currentSlide, targetSlide) => {
      track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
      currentSlide.classList.remove('current-slide');
      targetSlide.classList.add('current-slide');
    };

    if(nextBtn) {
      nextBtn.addEventListener('click', () => {
        const currentSlide = track.querySelector('.current-slide');
        let nextSlide = currentSlide.nextElementSibling;
        
        // Loop back to the first slide
        if (!nextSlide) {
          nextSlide = slides[0];
        }
        moveToSlide(currentSlide, nextSlide);
      });
    }

    if(prevBtn) {
      prevBtn.addEventListener('click', () => {
        const currentSlide = track.querySelector('.current-slide');
        let prevSlide = currentSlide.previousElementSibling;
        
        // Loop to the last slide
        if (!prevSlide) {
          prevSlide = slides[slides.length - 1];
        }
        moveToSlide(currentSlide, prevSlide);
      });
    }
  });

  // Smooth scroll logic for local navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      
      if(targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

});
