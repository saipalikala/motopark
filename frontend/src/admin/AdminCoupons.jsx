import { useEffect, useState } from "react";

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState({
    code: "",
    discount: "",
    expiry: "",
    active: true,
  });

  useEffect(() => {
    setCoupons(JSON.parse(localStorage.getItem("coupons")) || []);
  }, []);

  const saveCoupons = (updated) => {
    localStorage.setItem("coupons", JSON.stringify(updated));
    setCoupons(updated);
  };

  const handleAdd = () => {
    const newCoupon = { ...form, id: Date.now() };
    saveCoupons([...coupons, newCoupon]);
    setForm({ code: "", discount: "", expiry: "", active: true });
  };

  const handleDelete = (id) => {
    saveCoupons(coupons.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h2>Coupon Manager</h2>

      <div className="admin-form-grid">
        <input placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })} />

        <input placeholder="Discount %"
          value={form.discount}
          onChange={(e) => setForm({ ...form, discount: e.target.value })} />

        <input type="date"
          value={form.expiry}
          onChange={(e) => setForm({ ...form, expiry: e.target.value })} />

        <button onClick={handleAdd}>Add Coupon</button>
      </div>

      {coupons.map((c) => (
        <div key={c.id} className="admin-row">
          <span>{c.code}</span>
          <span>{c.discount}%</span>
          <span>{c.expiry}</span>
          <button onClick={() => handleDelete(c.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default AdminCoupons;