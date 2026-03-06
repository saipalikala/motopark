import { createContext, useContext, useEffect, useState } from "react";
import { products as staticProducts } from "@/data/products";

import {
  fetchProductsAPI,
  addProductAPI,
  updateProductAPI,
  deleteProductAPI,
} from "@/api/products";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

  const [products, setProducts] = useState([]);

  /* ---------- NORMALIZE PRODUCT ---------- */

  const normalizeProduct = (product) => {
    return {
      id: product._id || product.id || crypto.randomUUID(),
      name: product.name || "",
      description: product.description || "",
      price: product.price || 0,
      comparePrice: product.comparePrice || 0,
      category: product.category?.toLowerCase() || "",
      featured: product.featured || false,
      stock: product.stock ?? 10,
      images: product.images || (product.image ? [product.image] : []),
      isArchived: product.isArchived || false,
      createdAt: product.createdAt || new Date().toISOString(),
      ...product,
    };
  };

  /* ---------- FETCH PRODUCTS ---------- */

  const fetchProducts = async () => {
    try {

      const res = await fetchProductsAPI();

      // Support both API shapes
      const dbProducts = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
        ? res.data
        : [];

      const normalizedDB = dbProducts.map(normalizeProduct);

      /* Merge static catalog + database */

      const productMap = new Map(
        staticProducts.map((p) => [p.id, normalizeProduct(p)])
      );

      normalizedDB.forEach((p) => {
        productMap.set(p.id, p);
      });

      setProducts(Array.from(productMap.values()));

    } catch (err) {
      console.error("Error loading products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ---------- ADD PRODUCT ---------- */

  const addProduct = async (product) => {
    try {

      const res = await addProductAPI(product);

      const saved = res?.data || res;

      const newProduct = normalizeProduct(saved);

      setProducts((prev) => [...prev, newProduct]);

    } catch (err) {
      console.error("Add product error", err);
    }
  };

  /* ---------- UPDATE PRODUCT ---------- */

  const updateProduct = async (updatedProduct) => {
    try {

      const res = await updateProductAPI(
        updatedProduct.id,
        updatedProduct
      );

      const updated = res?.data || res;

      const normalized = normalizeProduct(updated);

      setProducts((prev) =>
        prev.map((p) =>
          p.id === normalized.id ? normalized : p
        )
      );

    } catch (err) {
      console.error("Update error", err);
    }
  };

  /* ---------- DELETE PRODUCT ---------- */

  const deleteProduct = async (id) => {
    try {

      await deleteProductAPI(id);

      setProducts((prev) =>
        prev.filter((p) => p.id !== id)
      );

    } catch (err) {
      console.error("Delete error", err);
    }
  };

  /* ---------- REDUCE STOCK ---------- */

  const reduceStock = (id, quantity) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, stock: Math.max(0, p.stock - quantity) }
          : p
      )
    );
  };

  /* ---------- RESET STORE ---------- */

  const resetProducts = () => {

    const normalized = staticProducts.map(normalizeProduct);

    setProducts(normalized);

  };

  return (

    <ProductContext.Provider
      value={{
        products: products.filter((p) => !p.isArchived),
        allProducts: products,
        addProduct,
        updateProduct,
        deleteProduct,
        reduceStock,
        resetProducts,
      }}
    >

      {children}

    </ProductContext.Provider>

  );
};

export const useProducts = () => useContext(ProductContext);