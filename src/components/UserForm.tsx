import React, { useState } from "react";
import { User } from "../types";

interface Props {
  onAdd: (userData: Omit<User, "id">) => void;
}

export default function UserForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "user">("user"); // fix kiểu

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return alert("Vui lòng nhập tên");

    onAdd({ name, email, role }); // giờ TypeScript OK

    setName("");
    setEmail("");
    setRole("user");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: 8,
        marginBottom: 16,
        justifyContent: "center",
      }}
    >
      <input
        placeholder="Tên người dùng"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as "admin" | "user")}
        style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button
        type="submit"
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 6,
          padding: "8px 16px",
          cursor: "pointer",
        }}
      >
        Thêm
      </button>
    </form>
  );
}
