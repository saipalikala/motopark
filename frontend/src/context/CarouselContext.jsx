import { createContext, useContext, useEffect, useState } from "react";

const CarouselContext = createContext();

const defaultSlides = [
  {
    id: 1,
    image: "/images/carousel/carousel-1.png",
    title: "Premium Helmets",
    subtitle: "Protection. Performance. Presence.",
    route: "/helmets",
  },
  {
    id: 2,
    image: "/images/carousel/carousel-2.png",
    title: "Riding Jackets",
    subtitle: "Engineered for long rides",
    route: "/jackets",
  },
  {
    id: 3,
    image: "/images/carousel/carousel-3.png",
    title: "Riding Gloves",
    subtitle: "Grip with confidence",
    route: "/gloves",
  },
];

export const CarouselProvider = ({ children }) => {
  const [slides, setSlides] = useState(() => {
    const saved = localStorage.getItem("carouselSlides");
    return saved ? JSON.parse(saved) : defaultSlides;
  });

  useEffect(() => {
    localStorage.setItem("carouselSlides", JSON.stringify(slides));
  }, [slides]);

  const addSlide = (slide) => {
    setSlides((prev) => [
      ...prev,
      { ...slide, id: crypto.randomUUID() },
    ]);
  };

  const updateSlide = (updated) => {
    setSlides((prev) =>
      prev.map((s) => (s.id === updated.id ? updated : s))
    );
  };

  const deleteSlide = (id) => {
    setSlides((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <CarouselContext.Provider
      value={{ slides, addSlide, updateSlide, deleteSlide }}
    >
      {children}
    </CarouselContext.Provider>
  );
};

export const useCarousel = () => useContext(CarouselContext);