import React from "react";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../api/axiosClient.js";

export default function CustomerView() {
  const { id } = useParams();
  const nav = useNavigate();
  const [c, setC] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(`/customers/${id}`);
        setC(data);
        setForm({ name:data.name, email:data.email||"", phone:data.phone||"", company:data.company||"", notes:data.notes||"" });
      } catch (e) {
        nav("/");
      }
    })();
  }, [id]);

  const save = async () => {
    const { data } = await axios.patch(`/customers/${id}`, form);
    setC(data);
    alert("Updated");
  };

  if (!c) return <p>Loading...</p>;
  return (
    <div style={{ display:"grid", gap:12 }}>
      <h2>Edit Customer</h2>
      <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      <input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
      <input value={form.company} onChange={e=>setForm({...form, company:e.target.value})} />
      <textarea value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} />
      <div style={{ display:"flex", gap:8 }}>
        <button onClick={save}>Save</button>
        <button onClick={()=>nav("/")}>Back</button>
      </div>
    </div>
  );
}
