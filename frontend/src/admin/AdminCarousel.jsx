import { useCarousel } from "@/context/CarouselContext";
import { useState } from "react";
import "./AdminCarousel.css";

const AdminCarousel = () => {
  const { slides, addSlide, deleteSlide } = useCarousel();

  const [form, setForm] = useState({
    image: "",
    title: "",
    subtitle: "",
    route: "",
  });

  /* IMAGE UPLOAD */
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    if (!form.image || !form.title) {
      alert("Image and Title required");
      return;
    }

    addSlide(form);

    setForm({
      image: "",
      title: "",
      subtitle: "",
      route: "",
    });
  };

  return (
    <div className="carousel-admin">

      <h2>Homepage Carousel</h2>

      {/* FORM */}
      <div className="carousel-form">

        <div className="image-upload">
          {form.image ? (
            <img src={form.image} alt="preview" />
          ) : (
            <label className="upload-box">
              Upload Image
              <input type="file" onChange={handleImage} hidden />
            </label>
          )}
        </div>

        <input
          placeholder="Slide Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          placeholder="Subtitle"
          value={form.subtitle}
          onChange={(e) =>
            setForm({ ...form, subtitle: e.target.value })
          }
        />

        <input
          placeholder="Route (/helmets)"
          value={form.route}
          onChange={(e) =>
            setForm({ ...form, route: e.target.value })
          }
        />

        <button onClick={handleAdd} className="add-slide">
          Add Slide
        </button>

      </div>

      {/* EXISTING SLIDES */}
      <div className="carousel-grid">

        {slides.map((slide) => (
          <div key={slide.id} className="carousel-card">

            <img src={slide.image} alt={slide.title} />

            <div className="carousel-info">
              <h4>{slide.title}</h4>
              <p>{slide.subtitle}</p>
              <span>{slide.route}</span>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteSlide(slide.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default AdminCarousel;