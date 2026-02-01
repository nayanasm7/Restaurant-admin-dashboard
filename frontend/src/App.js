import React from "react";
import MenuPage from "./pages/MenuPage";
import OrdersPage from "./pages/OrdersPage";

export default function App(){
  return (
    <div style={{padding:20}}>
      <h1>Restaurant Admin Dashboard</h1>
      <MenuPage/>
      <hr/>
      <OrdersPage/>
    </div>
  );
}
