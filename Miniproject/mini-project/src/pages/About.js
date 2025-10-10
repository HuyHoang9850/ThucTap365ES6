import React from "react";

export default function About() {
  return (
    <div className="container">
      <div className="card about">
        <h2>Giới thiệu</h2>
        <p>
          Đây là <strong>Mini Project Tuần 1</strong> — ứng dụng quản lý người dùng để thực hành:
        </p>
        <ul>
          <li>ES6+ (arrow, destructuring, spread, async/await)</li>
          <li>React Hooks (useState, useEffect, custom hook)</li>
          <li>React Router (điều hướng)</li>
          <li>Axios (gọi API CRUD)</li>
        </ul>
        <p className="muted">Copyright: By Huy Hoàng</p>
      </div>
    </div>
  );
}
