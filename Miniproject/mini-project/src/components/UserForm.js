import React, { useState } from "react";
import "../App.css";

const UserForm = ({ addUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Vui lòng nhập đầy đủ họ tên và email!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    addUser(newUser);
    setName("");
    setEmail("");
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h3>Thêm người dùng mới</h3>
      <div className="form-group">
        <label>Họ và tên:</label>
        <input
          type="text"
          placeholder="Nhập họ tên..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          placeholder="Nhập email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button type="submit">Thêm người dùng</button>
    </form>
  );
};

export default UserForm;
