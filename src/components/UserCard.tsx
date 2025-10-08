import React from "react";
import { User } from "../types";

interface Props {
  user: User;
  onDelete: (id: number) => void;
}

export default function UserCard({ user, onDelete }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 12,
        background: "#f9fafb",
      }}
    >
      <h3 style={{ margin: "4px 0" }}>{user.name}</h3>
      <p style={{ margin: "4px 0" }}>Email: {user.email || "Không có"}</p>
      <p style={{ margin: "4px 0" }}>Role: {user.role}</p>
      <button
        style={{
          marginTop: 8,
          background: "#dc2626",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          padding: "6px 12px",
          cursor: "pointer",
        }}
        onClick={() => onDelete(user.id)}
      >
        Xóa
      </button>
    </div>
  );
}
