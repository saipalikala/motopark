import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef, useMemo } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useProducts } from "@/context/ProductContext";
import LoginModal from "@/components/LoginModal";
import Logo from "@/assets/logo-white.png";
import "./Navbar.css";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { products } = useProducts();

  const cartBtnRef = useRef(null);
  const overlayRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  /* ================= COUNTS ================= */

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const wishlistCount = wishlist.length;

  /* ================= SCROLL SHRINK ================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  /* ================= CART PULSE ================= */

  useEffect(() => {

    if (cartCount > 0 && cartBtnRef.current) {

      cartBtnRef.current.classList.add("cart-pulse");

      setTimeout(() => {
        cartBtnRef.current.classList.remove("cart-pulse");
      }, 500);

    }

  }, [cartCount]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  /* ================= USER UPDATE ================= */

  useEffect(() => {

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser) {
      setUser(storedUser);
    }

  }, [loginOpen]);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  const handleOverlayClick = (e) => {
    if (
      overlayRef.current &&
      e.target === overlayRef.current
    ) {
      closeSearch();
    }
  };

  /* ================= SEARCH RESULTS ================= */

  const results = useMemo(() => {

    if (!query) return [];

    return products
      .filter((item) =>
        item.name
          .toLowerCase()
          .includes(query.toLowerCase())
      )
      .slice(0, 8);

  }, [query, products]);

  /* ================= LOGOUT ================= */

  const logout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("userToken");

    setUser(null);

  };

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar-shrink" : ""}`}>
        <div className="nav-container">

          {/* LOGO */}

          <NavLink to="/" className="nav-logo">
            <img src={Logo} alt="MotoPark" />
          </NavLink>

          {/* NAV LINKS */}

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <NavLink to="/" className="nav-item">Home</NavLink>
            <NavLink to="/Helmets" className="nav-item">Helmets</NavLink>
            <NavLink to="/Jackets" className="nav-item">Jackets</NavLink>
            <NavLink to="/Gloves" className="nav-item">Gloves</NavLink>
            <NavLink to="/Luggage" className="nav-item">Luggage</NavLink>
            <NavLink to="/about" className="nav-item">About</NavLink>
            <NavLink to="/contact" className="nav-item">Contact</NavLink>
          </nav>

          {/* ACTION ICONS */}

          <div className="nav-actions">

            <div className="nav-icons">

              {/* SEARCH */}

              <button
                className="icon-btn"
                onClick={() => setSearchOpen(true)}
              >
                <svg viewBox="0 0 24 24" className="nav-icon">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" fill="none"/>
                  <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </button>

              {/* USER */}

{/* USER */}

<div
  className="user-menu"
  onMouseEnter={() => setUserMenuOpen(true)}
  onMouseLeave={() => setUserMenuOpen(false)}
>

  <button
    className="icon-btn"
    onClick={() => {
      if (!user) setLoginOpen(true);
    }}
  >
    <svg viewBox="0 0 24 24" className="nav-icon">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <path d="M4 20c1.5-4 14.5-4 16 0" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    </svg>
  </button>

  {userMenuOpen && user && (

    <div className="user-dropdown">

      <div className="user-name">
        Hi, {user?.name || user?.email}
      </div>

      <button
        onClick={() => navigate("/profile")}
      >
        Account
      </button>

      <button
        onClick={() => navigate("/my-orders")}
      >
        My Orders
      </button>

      <button
        onClick={() => navigate("/wishlist")}
      >
        Wishlist
      </button>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          localStorage.removeItem("userToken");
          setUser(null);
          navigate("/");
        }}
      >
        Logout
      </button>

    </div>

  )}

</div>

              {/* WISHLIST */}

              <button
                className="icon-btn"
                onClick={() => navigate("/Wishlist")}
              >
                <svg viewBox="0 0 24 24" className="nav-icon">
                  <path
                    d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    fill={wishlistCount > 0 ? "currentColor" : "none"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {wishlistCount > 0 && (
                  <span className="icon-badge">
                    {wishlistCount}
                  </span>
                )}

              </button>

              {/* CART */}

              <button
                ref={cartBtnRef}
                className="icon-btn"
                onClick={() => navigate("/cart")}
              >
                <svg viewBox="0 0 24 24" className="nav-icon">
                  <circle cx="9" cy="20" r="1.5" fill="currentColor"/>
                  <circle cx="18" cy="20" r="1.5" fill="currentColor"/>
                  <path
                    d="M3 4h2l2.5 11h11l2-7H6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {cartCount > 0 && (
                  <span className="icon-badge">
                    {cartCount}
                  </span>
                )}

              </button>

            </div>

            {/* HAMBURGER */}

            <div
              className={`hamburger ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

          </div>
        </div>
      </header>

      {/* SEARCH OVERLAY */}

      {searchOpen && (
        <div
          className="search-overlay"
          ref={overlayRef}
          onClick={handleOverlayClick}
        >

          <div className="search-panel">

            <button
              className="search-close"
              onClick={closeSearch}
            >
              ✕
            </button>

            <input
              className="search-overlay-input"
              placeholder="Search premium gear"
              value={query}
              onChange={(e) =>
                setQuery(e.target.value)
              }
              autoFocus
            />

            {query && (
              <div className="search-results">

                {results.length > 0 ? (

                  results.map((item) => (

                    <div
                      key={item.id}
                      className="search-item"
                      onClick={() => {
                        navigate(`/product/${item.id}`);
                        closeSearch();
                      }}
                    >

                      <img
                        src={item.images?.[0]}
                        alt=""
                      />

                      <span>{item.name}</span>

                    </div>

                  ))

                ) : (

                  <p className="no-results">
                    No products found
                  </p>

                )}

              </div>
            )}

          </div>

        </div>
      )}

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  );
};

export default Navbar;