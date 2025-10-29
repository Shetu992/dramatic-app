import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Import required modules
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import your images
import slider1 from "../assets/banner.jpg";
import slider2 from "../assets/banner2.jpg";
import slider3 from "../assets/movie.jpg";
import slider4 from "../assets/squad.webp";
import slider5 from "../assets/Wednesday.webp";

import "../index.css"; // custom style here

export default function ImageCarousel() {
  // Keep all images in an array
  const images = [slider1, slider2, slider3, slider4, slider5];

  return (
    <>
      <div className="w-full ">
        <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000, // 3 seconds
          disableOnInteraction: false,
        }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}

        className="mySwiper w-full h-[60vh] md:h-[70vh] lg:h-[90vh]"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`slider-${index + 1}`}
              className="slider-img w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
    </>
  );
}
