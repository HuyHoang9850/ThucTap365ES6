import React from "react";
import { Link } from "react-router-dom";

export default function UserList({ users = [], onDelete }) {
  if (!users || users.length === 0) {
    return <p className="muted">Chưa có người dùng nào.</p>;
  }

  return (
    <div className="grid">
      {users.map((u) => (
        <div className="card" key={u.id}>
          <div className="card-body">
            <h3 className="card-title">{u.ten}</h3>
            <p className="card-text"><strong>Email:</strong> {u.email}</p>
            <p className="card-text"><strong>Điện thoại:</strong> {u.dienThoai}</p>
          </div>
          <div className="card-actions">
            <Link to={`/users/edit/${u.id}`}>
              <button className="btn primary">Sửa</button>
            </Link>
            <button className="btn danger" onClick={() => onDelete(u.id)}>
              Xóa
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
