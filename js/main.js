 const swiper = new Swiper(".mySwiper", {
        slidesPerView: 6,
        spaceBetween: 10,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        breakpoints: {
          0:    { slidesPerView: 1 },
          768:  { slidesPerView: 3 },
          1024: { slidesPerView: 6 },
        }
      });

