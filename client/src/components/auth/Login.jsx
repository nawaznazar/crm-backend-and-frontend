import React from "react";
import { useState } from "react";
import axios from "../../api/axiosClient.js";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email:"", password:"" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await axios.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      nav("/");
    } catch (e) {
      setErr(e?.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ display:"grid", gap:12 }}>
      <h2>Login</h2>
      <input placeholder="Email" type="email"
             value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
      <input placeholder="Password" type="password"
             value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
      {err && <small style={{color:"crimson"}}>{err}</small>}
      <button>Sign in</button>
      <small>New here? <Link to="/register">Create account</Link></small>
    </form>
  );
}
