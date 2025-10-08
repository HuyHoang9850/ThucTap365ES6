import React, { useRef, useState, ReactElement } from "react";
import { User } from "./types";
import UserCard from "./components/UserCard";
import UserForm from "./components/UserForm";
import RegisterForm from "./components/RegisterForm";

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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#fafafa",
        padding: "40px 20px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>
        React TypeScript & Hook Form Demo
      </h1>

      {/* Nút chuyển trang */}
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
            fontWeight: 500,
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
            fontWeight: 500,
          }}
        >
          📝 Form Đăng ký
        </button>
      </div>

      {/* Container chính */}
      <div
        style={{
          width: "100%",
          maxWidth: 600,
          background: "white",
          padding: 24,
          borderRadius: 12,
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {page === "user" ? (
          <div>
            <h2 style={{ marginBottom: 16 }}>Quản lý Users (React + TypeScript)</h2>

            {/* Form thêm user */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <UserForm onAdd={handleAdd} />
            </div>

            {/* Danh sách user */}
            <div style={{ marginTop: 24, display: "grid", gap: 12 }}>
              {users.map((u) => (
                <UserCard key={u.id} user={u} onDelete={handleDelete} />
              ))}
            </div>
          </div>
        ) : (
          <div>
            <h2 style={{ marginBottom: 16 }}>Form Đăng ký (React Hook Form + Yup)</h2>

            {/* Form đăng ký */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RegisterForm />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
