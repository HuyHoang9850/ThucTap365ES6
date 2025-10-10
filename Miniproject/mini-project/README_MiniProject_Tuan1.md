# 🧩 Mini Project Tuần 1 – Thực Tập React & ES6

## 👨‍💻 Thông tin chung
**Sinh viên thực hiện:** Nguyễn Huy Hoàng  
**Tuần:** 1 (30/09 – 04/10)  
**Mục tiêu:** Ôn tập và áp dụng các kiến thức **JS ES6+, React Hooks, React Router DOM, Axios** qua một mini project hoàn chỉnh.

---

## 🚀 Công nghệ sử dụng
- **ReactJS (CRA)** – Xây dựng giao diện người dùng  
- **JavaScript ES6+** – Sử dụng cú pháp hiện đại (arrow function, async/await, destructuring, v.v.)  
- **React Hooks** – Quản lý state, effect, tối ưu render  
- **React Router DOM** – Tạo và điều hướng giữa các trang  
- **Axios** – Gọi API tiếng Việt (JSON Server hoặc public API)  
- **CSS module / inline style** – Thiết kế giao diện hiện đại, thân thiện

---

## 🧱 Cấu trúc thư mục

```
src/
├── components/        # Các component tái sử dụng (Button, Card, Loader, ...)
├── pages/             # Các trang chính: Home, About, Users, NotFound
├── services/          # File cấu hình Axios và các hàm gọi API
├── App.js             # Khai báo Router và layout chung
└── index.js           # Điểm khởi động React
```

---

## ✨ Chức năng chính
### 🔹 **1. ES6+**
- Dùng `let/const`, `arrow function`, `template literals`
- Dùng `destructuring`, `spread/rest`, `default params`
- Xử lý async/await khi gọi API

### 🔹 **2. React Hooks**
- `useState`, `useEffect` quản lý dữ liệu
- `useRef`, `useMemo`, `useCallback` tối ưu hiệu năng
- Custom Hook `useUsers` riêng để quản lý API người dùng

### 🔹 **3. React Router DOM**
- Điều hướng giữa các trang: **Home**, **Danh sách người dùng**, **Giới thiệu**
- Sử dụng `useNavigate`, `useParams`
- Trang lỗi 404 (NotFound)

### 🔹 **4. Axios**
- Gọi API tiếng Việt (ví dụ: `https://jsonplaceholder.typicode.com/users`)
- Thêm, sửa, xóa người dùng
- Loading + Error handling thân thiện

---

## 💻 Cách chạy project

### 1️⃣ Cài đặt dependencies
```bash
npm install
```

### 2️⃣ Chạy dự án ở môi trường local
```bash
npm start
```

### 3️⃣ Build để deploy
```bash
npm run build
```

### 4️⃣ Deploy lên Vercel
- Truy cập [https://vercel.com](https://vercel.com)
- Kết nối GitHub repo này
- Deploy branch `miniproject-tuan1`

---

## 🌐 Link deploy
👉 **Demo Vercel:** _[Đang cập nhật sau khi deploy...]_

---

## 📅 Tổng kết
Tuần 1 mình đã:
- Nắm chắc lại các cú pháp **ES6+**
- Thành thạo **React Hook cơ bản & nâng cao**
- Hiểu cách **tạo route, gọi API thực tế**
- Hoàn thành **Mini Project đầu tiên bằng React**

---

### 🏁 Ghi chú
Dự án này thuộc chương trình thực tập **ThucTap365 – ReactJS**.  
Mục tiêu chính: Ứng dụng lý thuyết học được vào dự án nhỏ hoàn chỉnh, chuẩn bị cho các project tuần sau.

---

✍️ *Nguyễn Huy Hoàng – 2025*
