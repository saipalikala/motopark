import { useState, useEffect } from "react";
import "./Admin.css";

const AdminShowcase = () => {

  const [content, setContent] = useState({
    heroVideo: "",
    heroTitle: "",
    heroSubtitle: "",

    image1: "",
    image1Tag: "",

    image2: "",
    image2Tag: "",

    cinematic: "",
    cinematicTag: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem("showcaseContent");
    if (saved) setContent(JSON.parse(saved));
  }, []);

  const handleUpload = (file, key) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      setContent({ ...content, [key]: reader.result });
    };

    reader.readAsDataURL(file);
  };

  const save = () => {
    localStorage.setItem(
      "showcaseContent",
      JSON.stringify(content)
    );

    alert("Showcase updated");
  };

  return (
    <div className="admin-showcase">

      <h2>Homepage Showcase</h2>

      {/* HERO VIDEO */}
      <div className="admin-card">
        <h3>Hero Video</h3>

        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            handleUpload(e.target.files[0], "heroVideo")
          }
        />

        <input
          placeholder="Hero Title"
          value={content.heroTitle}
          onChange={(e) =>
            setContent({
              ...content,
              heroTitle: e.target.value
            })
          }
        />

        <input
          placeholder="Hero Subtitle"
          value={content.heroSubtitle}
          onChange={(e) =>
            setContent({
              ...content,
              heroSubtitle: e.target.value
            })
          }
        />
      </div>

      {/* IMAGE TILE 1 */}
      <div className="admin-card">
        <h3>Image Tile 1</h3>

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            handleUpload(e.target.files[0], "image1")
          }
        />

        <input
          placeholder="Tag"
          value={content.image1Tag}
          onChange={(e) =>
            setContent({
              ...content,
              image1Tag: e.target.value
            })
          }
        />
      </div>

      {/* IMAGE TILE 2 */}
      <div className="admin-card">
        <h3>Image Tile 2</h3>

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            handleUpload(e.target.files[0], "image2")
          }
        />

        <input
          placeholder="Tag"
          value={content.image2Tag}
          onChange={(e) =>
            setContent({
              ...content,
              image2Tag: e.target.value
            })
          }
        />
      </div>

      {/* CINEMATIC VIDEO */}
      <div className="admin-card">
        <h3>Cinematic Video</h3>

        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            handleUpload(e.target.files[0], "cinematic")
          }
        />

        <input
          placeholder="Tag"
          value={content.cinematicTag}
          onChange={(e) =>
            setContent({
              ...content,
              cinematicTag: e.target.value
            })
          }
        />
      </div>

      <button className="admin-btn" onClick={save}>
        Save Showcase
      </button>

    </div>
  );
};

export default AdminShowcase;