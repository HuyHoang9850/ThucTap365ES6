import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useUsers from "../hooks/useUsers";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, editUser } = useUsers();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    const u = users.find((x) => String(x.id) === String(id));
    if (u) setInitial(u);
  }, [id, users]);

  if (!initial) return <p className="container">Không tìm thấy người dùng.</p>;

  const handleSubmit = async (payload) => {
    const res = await editUser(initial.id, payload);
    if (res.success) {
      alert("Cập nhật thành công.");
      navigate("/users");
    } else {
      alert("Cập nhật thất bại.");
    }
  };

  return (
    <div className="container" style={{ paddingTop: 20 }}>
      <UserForm initial={initial} onSubmit={handleSubmit} />
    </div>
  );
}
