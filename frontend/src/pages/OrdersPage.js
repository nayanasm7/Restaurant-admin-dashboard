import React,{useEffect,useState} from "react";

export default function OrdersPage(){
  const [orders,setOrders]=useState([]);

  useEffect(()=>{
    async function fetchOrders(){
      const res=await fetch("http://localhost:5000/api/orders");
      const data=await res.json();
      setOrders(data);
    }
    fetchOrders();
  },[]);

  return (
    <div>
      <h2>Orders Dashboard</h2>
      <ul>
        {orders.map(o=>(
          <li key={o._id}>
            {o.orderNumber} - {o.status} - ₹{o.totalAmount}
          </li>
        ))}
      </ul>
    </div>
  );
}
