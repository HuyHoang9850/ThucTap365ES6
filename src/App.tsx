import React, { useState } from "react";
import { UserProvider, useUsers } from "./context/UserContext";
import UserCard from "./components/UserCard";
import UserForm from "./components/UserForm";
import RegisterForm from "./components/RegisterForm";

function AppContent() {
  const { state, dispatch } = useUsers();
  const [page, setPage] = useState<"user" | "register">("user");

  const handleAdd = (userData: any) => dispatch({ type: "ADD_USER", payload: userData });
  const handleDelete = (id: number) => dispatch({ type: "DELETE_USER", payload: id });

  return (
    <div
      style={{
        width: "90%",
        maxWidth: 800,
        margin: "30px auto",
        background: "#fff",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 0 10px #ddd",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#1e3a8a" }}>
        React TypeScript + Hook Form + Context API
      </h1>

      <div style={{ display: "flex", justifyContent: "center", gap: 10, margin: "20px 0" }}>
        <button
          onClick={() => setPage("user")}
          style={{
            padding: "8px 16px",
            background: page === "user" ? "#4f46e5" : "#e5e7eb",
            color: page === "user" ? "#fff" : "#000",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          👥 Quản lý Users
        </button>
        <button
          onClick={() => setPage("register")}
          style={{
            padding: "8px 16px",
            background: page === "register" ? "#4f46e5" : "#e5e7eb",
            color: page === "register" ? "#fff" : "#000",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          📝 Đăng ký
        </button>
      </div>

      {page === "user" ? (
        <div>
          <UserForm onAdd={handleAdd} />
          <div style={{ display: "grid", gap: 12 }}>
            {state.users.map((u) => (
              <UserCard key={u.id} user={u} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      ) : (
        <RegisterForm />
      )}
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}
