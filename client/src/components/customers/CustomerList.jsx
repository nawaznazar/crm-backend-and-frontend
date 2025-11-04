import React from "react";
import { useEffect, useState } from "react";
import axios from "../../api/axiosClient.js";
import CustomerForm from "./CustomerForm.jsx";
import { Link } from "react-router-dom";

export default function CustomerList() {
  const [items, setItems] = useState([]);
  const load = async () => {
    const { data } = await axios.get("/customers");
    setItems(data);
  };
  useEffect(() => { load(); }, []);

  return (
    <div style={{ display:"grid", gap:16 }}>
      <CustomerForm onSaved={load}/>
      <ul style={{ display:"grid", gap:8, listStyle:"none", padding:0 }}>
        {items.map(c => (
          <li key={c._id} style={{ border:"1px solid #ddd", padding:12, borderRadius:8 }}>
            <b>{c.name}</b> — {c.email || "—"} — {c.phone || "—"}
            <div style={{ display:"flex", gap:8, marginTop:8 }}>
              <Link to={`/customer/${c._id}`}><button>View</button></Link>
              <button onClick={async()=>{ await axios.delete(`/customers/${c._id}`); load();}}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
