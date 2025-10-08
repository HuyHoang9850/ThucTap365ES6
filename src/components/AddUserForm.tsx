import React, { useState, useEffect } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
};

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "user">("user");
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) setUsers(JSON.parse(storedUsers));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return alert("Vui lòng nhập đầy đủ thông tin");

    const newUser: User = {
      id: Date.now(),
      name,
      email,
      role,
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setName("");
    setEmail("");
    setRole("user");
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "40px auto",
        padding: 24,
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        background: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20, color: "#2563eb" }}>
        Đăng ký người dùng
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          placeholder="Tên người dùng"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 14,
          }}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 14,
          }}
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as "admin" | "user")}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 14,
            background: "#fff",
          }}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          style={{
            padding: 10,
            borderRadius: 6,
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#1d4ed8")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#2563eb")}
        >
          Đăng ký
        </button>
      </form>

      {users.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <h3 style={{ borderBottom: "1px solid #ccc", paddingBottom: 6 }}>Danh sách người dùng</h3>
          <ul style={{ paddingLeft: 16, marginTop: 12 }}>
            {users.map((user) => (
              <li key={user.id} style={{ marginBottom: 6 }}>
                <strong>{user.name}</strong> ({user.email}) - <em>{user.role}</em>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
