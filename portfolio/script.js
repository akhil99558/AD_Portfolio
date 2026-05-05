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
               ${renderCallback(item, index)}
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
        <div class="slide-info" style="display:flex; flex-direction:column; gap:8px;">
          <span style="font-size: 1.5rem; font-weight: 900; color: var(--accent-color);">${item.title}</span>
          ${item.description ? `<span style="font-size: 1rem; font-weight: normal; color: #fff; text-transform: none; letter-spacing: normal;">${item.description}</span>` : ''}
          ${item.link ? `<a href="${item.link}" target="_blank" style="color: var(--accent-color); font-size: 1rem; letter-spacing: normal; text-transform: none; text-decoration: underline;">View Repository ↗</a>` : ''}
        </div>
      </div>
    `);

    renderCarousel('blog', portfolioData.blog, (item, index) => `
      <div class="card-content text-centric">
        <img src="${item.image}" alt="${item.title}" style="width:100px; height:100px; border-radius:50%; object-fit:cover; margin-bottom:15px; border:3px solid #000;">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <button class="read-more" onclick="openBlogModal(${index})" style="cursor:pointer;">Read Article</button>
      </div>
    `);

    const bentoContainer = document.getElementById('bento-interests');
    if (bentoContainer && portfolioData.interests) {
      bentoContainer.innerHTML = '';
      portfolioData.interests.forEach(item => {
        bentoContainer.insertAdjacentHTML('beforeend', `
          <div class="bento-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="bento-label">${item.title}</div>
          </div>
        `);
      });
    }

    // Render Skills Marquee
    const skillTrack1 = document.getElementById('skills-track-1');
    const skillTrack2 = document.getElementById('skills-track-2');
    if (skillTrack1 && skillTrack2 && portfolioData.skills) {
      const skillsHtml = portfolioData.skills.map(skill => `<span class="skill-item">${skill}</span>`).join('<span class="dot">•</span>');
      skillTrack1.innerHTML = skillsHtml + '<span class="dot">•</span>' + skillsHtml;
      
      const skillsHtmlRev = portfolioData.skills.slice().reverse().map(skill => `<span class="skill-item">${skill}</span>`).join('<span class="dot">•</span>');
      skillTrack2.innerHTML = skillsHtmlRev + '<span class="dot">•</span>' + skillsHtmlRev;
    }
  }

  // --- 2. Initialize Carousels ---

  const carousels = document.querySelectorAll('.carousel-container');

  carousels.forEach(container => {
    const track = container.querySelector('.carousel-track');
    if (!track) return;
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const nextBtn = container.querySelector('.next-btn');
    const prevBtn = container.querySelector('.prev-btn');
    const carouselKey = container.getAttribute('data-carousel');
    const dotsContainer = document.querySelector(`[data-dots="${carouselKey}"]`);

    if(slides.length === 0) return;

    // Build dot indicators
    let dots = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => {
          const currentSlide = track.querySelector('.current-slide');
          if (currentSlide !== slides[i]) moveToSlide(currentSlide, slides[i]);
        });
        dotsContainer.appendChild(dot);
      });
      dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));
    }

    const updateDots = (targetSlide) => {
      const idx = slides.indexOf(targetSlide);
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };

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

      void track.offsetHeight;
      track.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    };

    requestAnimationFrame(() => requestAnimationFrame(setSlidePositions));
    window.addEventListener('resize', setSlidePositions);

    const moveToSlide = (currentSlide, targetSlide) => {
      track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
      currentSlide.classList.remove('current-slide');
      targetSlide.classList.add('current-slide');
      updateDots(targetSlide);
    };

    if(nextBtn) {
      nextBtn.addEventListener('click', () => {
        const currentSlide = track.querySelector('.current-slide');
        let nextSlide = currentSlide.nextElementSibling;
        if (!nextSlide) nextSlide = slides[0];
        moveToSlide(currentSlide, nextSlide);
      });
    }

    if(prevBtn) {
      prevBtn.addEventListener('click', () => {
        const currentSlide = track.querySelector('.current-slide');
        let prevSlide = currentSlide.previousElementSibling;
        if (!prevSlide) prevSlide = slides[slides.length - 1];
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

  // --- 4. Modal Logic ---
  
  window.openBlogModal = function(index) {
    if (typeof portfolioData !== 'undefined' && portfolioData.blog) {
      const blog = portfolioData.blog[index];
      document.getElementById('modal-title').textContent = blog.title;
      document.getElementById('modal-image').src = blog.image;
      document.getElementById('modal-text').textContent = blog.content;
      document.getElementById('blog-modal').classList.add('show');
    }
  };

  const blogModal = document.getElementById('blog-modal');
  const closeModal = () => blogModal && blogModal.classList.remove('show');

  const closeModalBtn = document.querySelector('.close-modal');
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  window.addEventListener('click', (e) => {
    if (e.target === blogModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && blogModal && blogModal.classList.contains('show')) {
      closeModal();
    }
  });

  // --- 5. Mobile Hamburger ---
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('primary-nav');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- 6. Active Nav Link on Scroll (scroll spy) ---
  const sections = document.querySelectorAll('section[id], header[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    sections.forEach(s => spy.observe(s));
  }

  // --- 7. Reveal-on-Scroll ---
  const revealTargets = document.querySelectorAll(
    '.section-title, .experience-card, .bento-item, .carousel-container, .marquee-container, .contact-container'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

});
