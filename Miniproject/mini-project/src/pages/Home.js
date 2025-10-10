import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero container">
      <div className="hero-card">
        <h1>Quản lý người dùng</h1>
        <div className="hero-actions">
          <Link to="/users"><button className="btn primary large">Xem người dùng</button></Link>
          <Link to="/users"><button className="btn outline">Bắt đầu</button></Link>
        </div>

        <div className="tech">
          <strong>Stack:</strong> React, Axios, React Router, localStorage,
        </div>
      </div>
    </section>
  );
}
