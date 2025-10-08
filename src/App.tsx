import React, { useRef, useState, ReactElement } from "react";
import { User } from "./types";
import UserCard from "./components/UserCard";
import UserForm from "./components/UserForm";
import RegisterForm from "./components//RegisterForm";

export default function App(): ReactElement {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Nguyễn Huy Hoàng", email: "hoangna0982@gmail.com", role: "admin" },
    { id: 2, name: "Bùi Thu Thúy", role: "user" },
  ]);

  const nextId = useRef<number>(users.length + 1);
  const [page, setPage] = useState<"user" | "register">("user");

  const handleAdd = (userData: Omit<User, "id">) => {
    const newUser: User = { id: nextId.current++, ...userData };
    setUsers((prev) => [...prev, newUser]);
  };

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>React TypeScript & Hook Form Demo</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 24 }}>
        <button
          onClick={() => setPage("user")}
          style={{
            padding: "8px 16px",
            background: page === "user" ? "#4f46e5" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          🧑 Quản lý Users
        </button>

        <button
          onClick={() => setPage("register")}
          style={{
            padding: "8px 16px",
            background: page === "register" ? "#4f46e5" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          📝 Form Đăng ký
        </button>
      </div>

      {page === "user" ? (
        <div>
          <h2>Quản lý Users (React + TypeScript)</h2>
          <UserForm onAdd={handleAdd} />
          <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
            {users.map((u) => (
              <UserCard key={u.id} user={u} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2>Form Đăng ký (React Hook Form + Yup)</h2>
          <RegisterForm />
        </div>
      )}
    </div>
  );
}
