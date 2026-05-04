document.addEventListener('DOMContentLoaded', function() {
      const track = document.querySelector('.carousel-track');
      const slides = document.querySelectorAll('.carousel-slide');
      const prevBtn = document.querySelector('.carousel-btn.prev');
      const nextBtn = document.querySelector('.carousel-btn.next');
      const dots = document.querySelectorAll('.dot');
      let currentIndex = 0;
      const slideCount = slides.length;
      let autoSlideInterval;

      function updateCarousel(index) {
        if (index < 0) index = slideCount - 1;
        if (index >= slideCount) index = 0;
        currentIndex = index;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });
      }

      function nextSlide() {
        updateCarousel(currentIndex + 1);
      }

      function prevSlide() {
        updateCarousel(currentIndex - 1);
      }

      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
      });
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
      });

      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          updateCarousel(index);
          resetAutoSlide();
        });
      });

      function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
      }
      function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
      }
      startAutoSlide();

      const carousel = document.querySelector('.carousel-container');
      carousel.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
      });
      carousel.addEventListener('mouseleave', () => {
        startAutoSlide();
      });
    });