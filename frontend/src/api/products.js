const API = "http://localhost:5000/api/products";

/* GET PRODUCTS */

export const fetchProductsAPI = async () => {

  const res = await fetch(API);

  return res.json();

};

/* ADD PRODUCT */

export const addProductAPI = async (product) => {

  const token = localStorage.getItem("adminToken");

  const res = await fetch(API,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify(product)
  });

  return res.json();

};

/* UPDATE PRODUCT */

export const updateProductAPI = async (id,data)=>{

  const token = localStorage.getItem("adminToken");

  const res = await fetch(`${API}/${id}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify(data)
  });

  return res.json();

};

/* DELETE PRODUCT */

export const deleteProductAPI = async (id)=>{

  const token = localStorage.getItem("adminToken");

  await fetch(`${API}/${id}`,{
    method:"DELETE",
    headers:{
      Authorization:`Bearer ${token}`
    }
  });

};