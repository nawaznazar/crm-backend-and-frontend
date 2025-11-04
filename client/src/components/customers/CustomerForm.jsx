import React from "react";
import { useState } from "react";
import axios from "../../api/axiosClient.js";

export default function CustomerForm({ onSaved }) {
  const [form, setForm] = useState({ name:"", email:"", phone:"", company:"", notes:"" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await axios.post("/customers", form);
      setForm({ name:"", email:"", phone:"", company:"", notes:"" });
      onSaved && onSaved();
    } catch (e) {
      const serverErr = e?.response?.data;
      setErr(serverErr?.message || serverErr?.errors?.[0]?.msg || "Save failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ display:"grid", gap:8 }}>
      <h3>Add Customer</h3>
      <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
      <input placeholder="Email" type="email" value={form.email||""} onChange={e=>setForm({...form, email:e.target.value})} />
      <input placeholder="Phone" value={form.phone||""} onChange={e=>setForm({...form, phone:e.target.value})} />
      <input placeholder="Company" value={form.company||""} onChange={e=>setForm({...form, company:e.target.value})} />
      <textarea placeholder="Notes" value={form.notes||""} onChange={e=>setForm({...form, notes:e.target.value})} />
      {err && <small style={{color:"crimson"}}>{err}</small>}
      <button>Save</button>
    </form>
  );
}
