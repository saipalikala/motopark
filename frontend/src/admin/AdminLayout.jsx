import { Navigate, Outlet, Link, useNavigate } from "react-router-dom";
import "./Admin.css";

const AdminLayout = () => {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin");

  if (!isAdmin) return <Navigate to="/admin-login" />;

  const logout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/");
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>MotoPark Admin</h2>

        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/products">Products</Link>
        <Link to="/admin/orders">Orders</Link>
        <Link to="/admin/coupons">Coupons</Link>

        {/* NEW */}
        <Link to="/admin/carousel">Carousel</Link>
        <Link to="/admin/showcase">Showcase</Link>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;