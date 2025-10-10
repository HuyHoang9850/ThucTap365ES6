import React, { useState } from "react";
import useUsers from "../hooks/useUsers";
import UserList from "../components/UserList";
import UserForm from "../components/UserForm";
import { useNavigate, useParams } from "react-router-dom";

export default function Users() {
  const { users, loading, error, addUser, deleteUser } = useUsers();
  const [filter, setFilter] = useState("");
  const [adding, setAdding] = useState(false);

  const filtered = users.filter(
    (u) =>
      u.ten.toLowerCase().includes(filter.toLowerCase()) ||
      u.email.toLowerCase().includes(filter.toLowerCase())
  );

  const handleAdd = async (payload) => {
    const res = await addUser(payload);
    if (res.success) {
      alert("Thêm người dùng thành công.");
      setAdding(false);
    } else {
      alert("Thêm thất bại.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa?")) return;
    const res = await deleteUser(id);
    if (res.success) {
      alert("Đã xóa.");
    } else {
      alert("Xóa thất bại.");
    }
  };

  if (loading) return <p className="container">Đang tải...</p>;
  if (error) return <p className="container error">{error}</p>;

  return (
    <div className="container page-flex">
      <div className="left">
        <div className="panel">
          <div className="panel-head">
            <h2>Người dùng</h2>
            <div>
              <button className="btn outline" onClick={() => setAdding((s) => !s)}>
                {adding ? "Đóng" : "Thêm người dùng"}
              </button>
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            <input
              placeholder="Tìm theo tên hoặc email..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          {adding && (
            <div style={{ marginTop: 12 }}>
              <UserForm onSubmit={handleAdd} />
            </div>
          )}

          <div style={{ marginTop: 14 }}>
            <UserList users={filtered} onDelete={handleDelete} />
          </div>
        </div>
      </div>

      <div className="right">
        <div className="panel">
          <h3>Gợi ý</h3>
          <p className="muted">
            - Click <strong>Sửa</strong> để chỉnh thông tin (bạn sẽ vào trang sửa).<br />
            - Thêm/xóa sẽ cập nhật cache localStorage để giữ khi reload.
          </p>
        </div>
      </div>
    </div>
  );
}
