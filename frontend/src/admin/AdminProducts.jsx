import { useState } from "react";
import { useProducts } from "@/context/ProductContext";
import "./Admin.css";

const CATEGORIES = ["helmets", "jackets", "gloves", "luggage"];
const SIZES = ["S", "M", "L", "XL"];

const AdminProducts = () => {

const { products, addProduct, updateProduct, deleteProduct } = useProducts();

const [editingId,setEditingId] = useState(null);
const [search,setSearch] = useState("");
const [selected,setSelected] = useState([]);
const [previews,setPreviews] = useState([]);

const [form,setForm] = useState({
name:"",
price:"",
category:"helmets",
brand:"",
discount:"",
images:[],
isNew:false,
featured:false,
sizes:{
S:0,
M:0,
L:0,
XL:0
}
});

/* ================= IMAGE UPLOAD ================= */

const handleImageUpload = (files)=>{

const fileArray = Array.from(files);

setForm({
...form,
images:fileArray
});

const previewUrls = fileArray.map(file => URL.createObjectURL(file));

setPreviews(previewUrls);

};

/* ================= SUBMIT ================= */

const handleSubmit = async ()=>{

if(!form.name || !form.price || form.images.length===0)
return alert("Fill required fields");

const totalStock = Object.values(form.sizes).reduce((a,b)=>a+b,0);

const formData = new FormData();

formData.append("name",form.name);
formData.append("price",form.price);
formData.append("category",form.category);
formData.append("brand",form.brand);
formData.append("discount",form.discount);
formData.append("featured",form.featured);
formData.append("isNew",form.isNew);
formData.append("sizes",JSON.stringify(form.sizes));
formData.append("stock",totalStock);

form.images.forEach(file=>{
formData.append("image",file);
});

if(editingId){

await updateProduct(editingId,formData);
setEditingId(null);

}else{

await addProduct(formData);

}

setForm({
name:"",
price:"",
category:"helmets",
brand:"",
discount:"",
images:[],
isNew:false,
featured:false,
sizes:{S:0,M:0,L:0,XL:0}
});

setPreviews([]);

};

/* ================= EDIT ================= */

const handleEdit = (product)=>{

setForm({
name:product.name,
price:product.price,
category:product.category,
brand:product.brand,
discount:product.discount,
images:[],
isNew:product.isNew || false,
featured:product.featured || false,
sizes:product.sizes || {S:0,M:0,L:0,XL:0}
});

setPreviews(product.images || []);
setEditingId(product.id);

};

/* ================= BULK DELETE ================= */

const handleBulkDelete = ()=>{
selected.forEach(id=>deleteProduct(id));
setSelected([]);
};

/* ================= SEARCH ================= */

const filteredProducts = products.filter(p =>
p.name.toLowerCase().includes(search.toLowerCase())
);

return (

<div className="admin-products">

<div className="admin-header">

<h2>Product Management</h2>

<input
className="admin-search"
placeholder="Search products..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

{/* ================= FORM ================= */}

<div className="admin-card">

<h3>{editingId ? "Edit Product" : "Add Product"}</h3>

<div className="admin-form-grid">

<input
placeholder="Product Name"
value={form.name}
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<input
type="number"
placeholder="Price"
value={form.price}
onChange={(e)=>setForm({...form,price:e.target.value})}
/>

<select
value={form.category}
onChange={(e)=>setForm({...form,category:e.target.value})}
>

{CATEGORIES.map(cat=>(
<option key={cat}>{cat}</option>
))}

</select>

<input
placeholder="Brand"
value={form.brand}
onChange={(e)=>setForm({...form,brand:e.target.value})}
/>

<input
type="number"
placeholder="Discount %"
value={form.discount}
onChange={(e)=>setForm({...form,discount:e.target.value})}
/>

{/* ================= FLAGS ================= */}

<div className="admin-checkbox">

<label>

<input
type="checkbox"
checked={form.isNew}
onChange={(e)=>
setForm({...form,isNew:e.target.checked})
}
/>

New Arrival

</label>

<label>

<input
type="checkbox"
checked={form.featured}
onChange={(e)=>
setForm({...form,featured:e.target.checked})
}
/>

Featured Product

</label>

</div>

{/* ================= SIZE STOCK ================= */}

<div className="size-stock">

<h4>Size Stock</h4>

{SIZES.map(size=>(
<div key={size} className="size-row">

<span>{size}</span>

<input
type="number"
min="0"
value={form.sizes[size]}
onChange={(e)=>
setForm({
...form,
sizes:{
...form.sizes,
[size]:Number(e.target.value)
}
})
}
/>

</div>
))}

</div>

{/* ================= IMAGE UPLOAD ================= */}

<div className="image-drop-zone">

<input
type="file"
multiple
onChange={(e)=>handleImageUpload(e.target.files)}
/>

<p>Upload Product Images</p>

<div className="preview-grid">

{previews.map((img,i)=>(
<img key={i} src={img} alt=""/>
))}

</div>

</div>

<button className="primary-btn" onClick={handleSubmit}>

{editingId ? "Update Product" : "Add Product"}

</button>

</div>

</div>

{/* ================= BULK DELETE ================= */}

{selected.length>0 &&(

<button
className="bulk-delete-btn"
onClick={handleBulkDelete}
>

Delete Selected ({selected.length})

</button>

)}

{/* ================= PRODUCT TABLE ================= */}

<div className="admin-card">

<h3>All Products</h3>

<div className="admin-table">

{filteredProducts.map(p=>(

<div key={p.id} className="admin-row">

<input
type="checkbox"
checked={selected.includes(p.id)}
onChange={(e)=>{
if(e.target.checked)
setSelected([...selected,p.id]);
else
setSelected(selected.filter(id=>id!==p.id));
}}
/>

<img src={p.images?.[0]} alt=""/>

<span className="product-name">{p.name}</span>

<span className="product-price">₹{p.price}</span>

<button
className="edit-btn"
onClick={()=>handleEdit(p)}
>
Edit
</button>

<button
className="delete-btn"
onClick={()=>deleteProduct(p.id)}
>
Delete
</button>

</div>

))}

</div>

</div>

</div>

);

};

export default AdminProducts;