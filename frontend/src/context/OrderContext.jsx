import { createContext, useContext, useEffect, useState } from "react";
import { useProducts } from "./ProductContext";
import { createOrderAPI, fetchOrdersAPI, updateOrderStatusAPI } from "@/api/orders";
import { useAuth } from "./AuthContext";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {

  const { reduceStock } = useProducts();
  const { token } = useAuth();

  const [orders,setOrders] = useState([]);

useEffect(()=>{
  if(token){
    loadOrders();
  }
},[token]);

  const loadOrders = async ()=>{

    try{

      const data = await fetchOrdersAPI(token);

      setOrders(data);

    }catch(err){

      console.error("Orders load error",err);

    }

  };

  const createOrder = async(orderData)=>{

    const newOrder = await createOrderAPI(orderData);

    setOrders(prev => [newOrder,...prev]);

    orderData.items.forEach(item=>{
      reduceStock(item.id,item.quantity);
    });

    return newOrder;

  };

  const updateOrderStatus = async(id,status)=>{

    const updated = await updateOrderStatusAPI(id,status,token);

    setOrders(prev =>
      prev.map(o => o._id === id ? updated : o)
    );

  };

  return(

    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus
      }}
    >

      {children}

    </OrderContext.Provider>

  );

};

export const useOrders = ()=>useContext(OrderContext);