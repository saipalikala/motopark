import { NavLink } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const AdminSidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="admin-sidebar">
      <h2>MotoPark Admin</h2>

      <NavLink to="/admin">Dashboard</NavLink>
      <NavLink to="/admin/products">Products</NavLink>

      {/* NEW */}
      <NavLink to="/admin/carousel">Carousel</NavLink>

      <button onClick={logout} className="admin-logout">
        Logout
      </button>
    </aside>
  );
};

export default AdminSidebar;