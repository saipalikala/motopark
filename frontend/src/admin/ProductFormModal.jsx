import { useState, useEffect } from "react";
import { useProducts } from "@/context/ProductContext";

const ProductFormModal = ({ product, close }) => {
  const { addProduct, updateProduct } = useProducts();

  const [form, setForm] = useState({
    id: "",
    name: "",
    price: "",
    category: "helmets",
    brand: "",
    image: "",
  });

  useEffect(() => {
    if (product) {
      setForm(product);
    }
  }, [product]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!form.name || !form.price) return;

    const formattedProduct = {
      ...form,
      id: product ? form.id : Date.now().toString(),
      price: Number(form.price),
      category: form.category.toLowerCase(),
    };

    if (product) {
      updateProduct(formattedProduct);
    } else {
      addProduct(formattedProduct);
    }

    close();
  };

  return (
    <div className="modal">
      <h2>{product ? "Edit Product" : "Add Product"}</h2>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value })
        }
      />

      <select
        value={form.category}
        onChange={(e) =>
          setForm({ ...form, category: e.target.value })
        }
      >
        <option value="helmets">Helmets</option>
        <option value="jackets">Jackets</option>
        <option value="gloves">Gloves</option>
        <option value="luggage">Luggage</option>
      </select>

      <input
        placeholder="Brand"
        value={form.brand}
        onChange={(e) =>
          setForm({ ...form, brand: e.target.value })
        }
      />

      <input type="file" accept="image/*" onChange={handleImageUpload} />

      {form.image && (
        <img
          src={form.image}
          alt="preview"
          width="120"
          style={{ marginTop: "10px", borderRadius: "10px" }}
        />
      )}

      <button onClick={handleSubmit}>
        {product ? "Update Product" : "Add Product"}
      </button>

      <button onClick={close}>Cancel</button>
    </div>
  );
};

export default ProductFormModal;
