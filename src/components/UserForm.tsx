import React, { useState, useRef } from "react";
import { User } from "../types";

type Props = {
  onAdd: (userData: Omit<User, "id">) => void;
};

export default function UserForm({ onAdd }: Props) {
  const [form, setForm] = useState<Omit<User, "id">>({
    name: "",
    email: "",
    role: "user",
  });

  const renderCount = useRef(0);
  renderCount.current += 1;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert("Tên không được để trống");
      return;
    }
    onAdd(form);
    setForm({ name: "", email: "", role: "user" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 400,
        marginBottom: 16,
      }}
    >
      <strong style={{ color: "#9333ea" }}>🔁 Render count: {renderCount.current}</strong>

      <input
        name="name"
        placeholder="Tên"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>
      <button
        type="submit"
        style={{
          background: "#4f46e5",
          color: "white",
          border: "none",
          borderRadius: 8,
          padding: "6px 12px",
          cursor: "pointer",
        }}
      >
        Thêm
      </button>
    </form>
  );
}
