import { useState } from "react";
import { useProductStore } from "../store/productStore";

const ProductManager = () => {
  const { products, addProduct, removeProduct, updatePrice } = useProductStore();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editPrice, setEditPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) return alert("Nhập đầy đủ thông tin!");
    addProduct(name, Number(price));
    setName("");
    setPrice("");
  };

  const handleEdit = (id: number, currentPrice: number) => {
    setEditingId(id);
    setEditPrice(currentPrice.toString());
  };

  const handleSave = (id: number) => {
    if (!editPrice) return alert("Giá không được để trống!");
    updatePrice(id, Number(editPrice));
    setEditingId(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f9fafb",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          width: "420px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Quản lý sản phẩm By Huy Hoang</h2>

        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Tên sản phẩm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              marginBottom: "10px",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="number"
            placeholder="Giá tiền (VND)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <button
          onClick={handleAdd}
          style={{
            width: "100%",
            padding: "10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ➕ Thêm sản phẩm
        </button>

        <ul style={{ marginTop: "25px", textAlign: "left", padding: 0 }}>
          {products.map((p) => (
            <li
              key={p.id}
              style={{
                listStyle: "none",
                marginBottom: "10px",
                padding: "8px 10px",
                background: "#f3f4f6",
                borderRadius: "6px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <b>{p.name}</b> –{" "}
                {editingId === p.id ? (
                  <input
                    type="number"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    style={{
                      width: "80px",
                      borderRadius: "4px",
                      padding: "2px 4px",
                      border: "1px solid #ccc",
                    }}
                  />
                ) : (
                  <span>{p.price.toLocaleString()}đ</span>
                )}
              </div>

              <div style={{ display: "flex", gap: "6px" }}>
                {editingId === p.id ? (
                  <>
                    <button
                      onClick={() => handleSave(p.id)}
                      style={{
                        background: "#10b981",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        padding: "4px 8px",
                        cursor: "pointer",
                      }}
                    >
                      💾
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      style={{
                        background: "#9ca3af",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        padding: "4px 8px",
                        cursor: "pointer",
                      }}
                    >
                      ✖
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(p.id, p.price)}
                      style={{
                        background: "#3b82f6",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        padding: "4px 8px",
                        cursor: "pointer",
                      }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => removeProduct(p.id)}
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        padding: "4px 8px",
                        cursor: "pointer",
                      }}
                    >
                      🗑
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductManager;
