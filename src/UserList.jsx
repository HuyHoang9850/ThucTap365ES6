import React, { useState, useEffect } from "react";
import "./UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = [
      { id: 1, name: "Nguyễn Văn A", email: "vana@example.com" },
      { id: 2, name: "Trần Thị B", email: "thib@example.com" },
      { id: 3, name: "Lê Văn C", email: "vanc@example.com" }
    ];
    setTimeout(() => {
      setUsers(data);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>Danh sách User</h2>
      <ul>
        {users.map(({ id, name, email }) => (
          <li key={id}>
            {name} - {email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
