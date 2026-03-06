const API_URL = "http://localhost:5000/api/orders";

/* ================= CREATE ORDER ================= */

export const createOrderAPI = async (orderData) => {

  const res = await fetch(API_URL,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(orderData)
  });

  const data = await res.json();

  if(!res.ok){
    console.error("ORDER ERROR:",data);
    throw new Error(data.message || "Order creation failed");
  }

  return data;

};


/* ================= GET ORDERS (ADMIN) ================= */

export const fetchOrdersAPI = async (token) => {

  const res = await fetch(API_URL,{
    method:"GET",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    }
  });

  const data = await res.json();

  if(!res.ok){
    console.error("FETCH ORDERS ERROR:",data);
    throw new Error(data.message || "Failed to fetch orders");
  }

  return data;

};


/* ================= UPDATE ORDER STATUS ================= */

export const updateOrderStatusAPI = async (id,status,token) => {

  const res = await fetch(`${API_URL}/${id}`,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify({
      orderStatus:status
    })
  });

  const data = await res.json();

  if(!res.ok){
    console.error("UPDATE ORDER ERROR:",data);
    throw new Error(data.message || "Failed to update order");
  }

  return data;

};


/* ================= DASHBOARD STATS ================= */

export const fetchDashboardStatsAPI = async (token) => {

  const res = await fetch(
    "http://localhost:5000/api/orders/dashboard/stats",
    {
      method:"GET",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`
      }
    }
  );

  const data = await res.json();

  if(!res.ok){
    console.error("DASHBOARD ERROR:",data);
    throw new Error(data.message || "Failed to fetch dashboard stats");
  }

  return data;

};