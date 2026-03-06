import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  /* ================= ADD ================= */

  const addToWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some(
        (item) => String(item.id) === String(product.id)
      );
      if (exists) return prev;

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image:
            product.image ||
            product.images?.[0] ||
            "/placeholder.png",
        },
      ];
    });
  };

  /* ================= REMOVE ================= */

  const removeFromWishlist = (id) => {
    setWishlist((prev) =>
      prev.filter((item) => String(item.id) !== String(id))
    );
  };

  /* ================= TOGGLE (NEW) ================= */

  const toggleWishlist = (product) => {
    const exists = wishlist.some(
      (item) => String(item.id) === String(product.id)
    );

    if (exists) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  /* ================= CHECK ================= */

  const isWishlisted = (id) =>
    wishlist.some((item) => String(item.id) === String(id));

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,   // 🔥 added
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);