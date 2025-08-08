import React, { useState, useRef, useEffect } from "react";
const slides = [
  {
    id: 1,
    title: "Commercial Interior Buildout",
    location: "Chicago, IL - Wicker Park",
    image:
      "assets/portfolio-carousel/slide-1.jpg",
      path:"/commercialinterior"
  },
  {
    id: 2,
    title: "Residential Flooring & Painting",
    location: "Addison, IL",
    image:
      "assets/portfolio-carousel/slide-2.jpg",
       path:"/paintingflooring"
  },
  {
    id: 3,
    title: "Residential Full Bathroom Remodel",
    location: "Elgin, IL",
    image:
      "assets/portfolio-carousel/slide-4.jpg",
        path:"/residentialremodel"
  },
  {
    id: 4,
    title: "Residential Interior Remodel",
    location: "Chicago, IL - Logan Square",
    image:
      "assets/portfolio-carousel/slide-3.jpg",
        path:"/interiorremodel"
  },
  {
    id: 5,
    title: "Residential Drywall Installation & Painting",
    location: "Chicago, IL - Logan Square",
    image:
      "assets/portfolio-carousel/slide-5.jpg",
        path:"/drywallinstallation"
  },
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    scrollToSlide(currentIndex);
  }, [currentIndex]);

  const scrollToSlide = (index) => {
    const slideWidth =
      window.innerWidth > 1024
        ? window.innerWidth * 0.6
        : window.innerWidth * 0.9;
    carouselRef.current.scrollTo({
      left: slideWidth * index + 24 * index,
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <>
    <div className="relative w-full bg-black text-white py-10">
        <p className="text-[16px] w-full text-center uppercase mb-4" >Our Portfolio</p>
      <h2 className="text-center text-[32px] max-md:text-[28px] max-md:px-3 lg:text-[42px] font-light mb-10">
        Browse our past interior design projects
      </h2>

      <button
        onClick={handlePrev}
        disabled={currentIndex === 0}
        className={`absolute  left-16 max-lg:left-7  bottom-1 text-[28px] -translate-y-1/2  font-extrabold z-10  w-[52px] h-[52px] text-center rounded-full  transition-colors pb-1  bg-gray-800 ${
          currentIndex === 0 ? " text-gray-500" : "text-white hover:bg-gray-900"
        }`}
      >
        &#8678;
      </button>
      <button
        onClick={handleNext}
        disabled={currentIndex === slides.length - 1}
        className={`absolute right-16 bottom-1 max-lg:right-7 text-[28px] -translate-y-1/2  z-10  font-extrabold w-[52px] h-[52px] text-center rounded-full  transition-colors pb-1  bg-gray-800 ${
          currentIndex === slides.length - 1 ? "text-gray-500" : "text-white hover:bg-gray-900"
        }`}
      >
        &#8680;
      </button>

      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-hidden snap-x snap-mandatory px-6  pb-[100px]"
      >
        {slides.map((slide, index) => (
          <a
          href={slide.path}
            key={slide.id}
            className="relative shrink-0 snap-center cursor-pointer w-[60vw] max-lg:w-[90vw] h-[500px] rounded-lg overflow-hidden group transition-transform"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 "
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80  to-transparent flex flex-col justify-end p-6">
              <div className="text-[16px] opacity-70 mb-1">
                {String(index + 1).padStart(2, "0")} &mdash;{" "}
                {String(slides.length).padStart(2, "0")}
              </div>
              <h3 className="text-[48px] lg:text-2xl font-bold max-lg:text-[32px] max-md:text-[28px] mb-1">
                {slide.title}
              </h3>
              <p className="text-[16px] text-gray-300 mb-4">{slide.location}</p>
              <button className="text-[16px] uppercase tracking-wide border-t border-white pt-2 w-fit">
                View Project
              </button>
            </div>
          </a>
        ))}
      </div>
      
    </div>
      <div className="min-h-[300px] bg-black flex max-md:flex-col  items-start pt-16 justify-center">
      <div className="flex max-md:flex-col max-md:justify-center max-md:items-center max-md:space-y-8 max-md:space-x-0 space-x-8 max-md:w-full">
        <button className="bg-white text-black max-md:w-[80%] hover:bg-black hover:text-white border-[2px] hover:border-white px-10 py-[22px] uppercase text-sm tracking-wide">
          Contact
        </button>

        <a href="/portfolio" className="bg-black max-md:text-center text-white max-md:w-[80%] border border-white hover:text-black hover:bg-white px-10 py-[22px] uppercase text-sm tracking-wide">
          Browse Portfolio
        </a>
      </div>
    </div>
    </>
  );
};

export default Carousel;
