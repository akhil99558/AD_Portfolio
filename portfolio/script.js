document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Render Dynamic Content from data.js ---

  const expContainer = document.querySelector('.experience-container');
  if (expContainer && typeof portfolioData !== 'undefined') {
    expContainer.innerHTML = ''; 
    portfolioData.experience.forEach(exp => {
      const card = `
        <div class="experience-card parallelogram" tabindex="0">
          <div class="card-content">
            <div class="card-header">
              <h3>${exp.title}</h3>
              <span class="company">${exp.company}</span>
            </div>
            <div class="card-body">
              <p class="date">${exp.date}</p>
              <p>${exp.description}</p>
            </div>
          </div>
        </div>
      `;
      expContainer.insertAdjacentHTML('beforeend', card);
    });
  }

  const renderCarousel = (selector, dataArray, renderCallback) => {
    const container = document.querySelector(`[data-carousel="${selector}"] .carousel-track`);
    if (container && typeof portfolioData !== 'undefined') {
      container.innerHTML = '';
      dataArray.forEach((item, index) => {
        const isCurrent = index === 0 ? 'current-slide' : '';
        const slide = `
          <li class="carousel-slide ${isCurrent}">
            <div class="parallelogram fill-height">
               ${renderCallback(item)}
            </div>
          </li>
        `;
        container.insertAdjacentHTML('beforeend', slide);
      });
    }
  };

  if (typeof portfolioData !== 'undefined') {
    renderCarousel('projects', portfolioData.projects, item => `
      <div class="card-content image-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="slide-info">${item.title}</div>
      </div>
    `);

    renderCarousel('blog', portfolioData.blog, item => `
      <div class="card-content text-centric">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <a href="${item.link}" class="read-more">Read Article</a>
      </div>
    `);

    renderCarousel('interests', portfolioData.interests, item => `
      <div class="card-content image-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="slide-info">${item.title}</div>
      </div>
    `);
  }

  // --- 2. Initialize Carousels ---

  const carousels = document.querySelectorAll('.carousel-container');

  carousels.forEach(container => {
    const track = container.querySelector('.carousel-track');
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const nextBtn = container.querySelector('.next-btn');
    const prevBtn = container.querySelector('.prev-btn');

    if(slides.length === 0) return;

    const setSlidePositions = () => {
      const slideWidth = slides[0].getBoundingClientRect().width;
      
      slides.forEach((slide, index) => {
        slide.style.left = slideWidth * index + 'px';
      });
      
      const currentSlide = track.querySelector('.current-slide') || slides[0];
      if (!currentSlide.classList.contains('current-slide')) {
         currentSlide.classList.add('current-slide');
      }
      
      track.style.transition = 'none';
      track.style.transform = 'translateX(-' + currentSlide.style.left + ')';
      
      track.offsetHeight;
      track.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    };

    // Timeout ensures images and DOM are parsed before bounding calculation
    setTimeout(setSlidePositions, 100);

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
        
        if (!prevSlide) {
          prevSlide = slides[slides.length - 1];
        }
        moveToSlide(currentSlide, prevSlide);
      });
    }
  });

  // --- 3. Smooth scroll logic ---
  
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
