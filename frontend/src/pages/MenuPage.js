import React, {useEffect, useState} from "react";
import {useDebounce} from "../hooks/useDebounce";

export default function MenuPage(){
  const [items,setItems]=useState([]);
  const [search,setSearch]=useState("");
  const debounced = useDebounce(search,300);

  useEffect(()=>{
    async function fetchData(){
      let url="http://localhost:5000/api/menu";
      if(debounced) url += "/search?q="+debounced;
      const res=await fetch(url);
      const data=await res.json();
      setItems(data);
    }
    fetchData();
  },[debounced]);

  async function toggleAvailability(id){
    // Optimistic update
    setItems(prev=>prev.map(it=>it._id===id?{...it,isAvailable:!it.isAvailable}:it));
    try{
      await fetch("http://localhost:5000/api/menu/"+id+"/availability",{method:"PATCH"});
    }catch(err){
      alert("Failed! Reverting");
    }
  }

  return (
    <div>
      <h2>Menu Management</h2>
      <input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
      <ul>
        {items.map(it=>(
          <li key={it._id}>
            {it.name} - ₹{it.price} 
            <button onClick={()=>toggleAvailability(it._id)}>
              {it.isAvailable?"Available":"Unavailable"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
