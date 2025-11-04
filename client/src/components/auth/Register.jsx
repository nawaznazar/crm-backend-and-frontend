import React from "react";
import { useState } from "react";
import axios from "../../api/axiosClient.js";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await axios.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      nav("/");
    } catch (e) {
      setErr(e?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ display:"grid", gap:12 }}>
      <h2>Register</h2>
      <input placeholder="Full name"
             value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
      <input placeholder="Email" type="email"
             value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
      <input placeholder="Password" type="password"
             value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
      {err && <small style={{color:"crimson"}}>{err}</small>}
      <button>Create account</button>
      <small>Already have an account? <Link to="/login">Login</Link></small>
    </form>
  );
}
