import { useEffect, useState } from "react";
import userApi from "../api/userApi";

const STORAGE_KEY = "user_manager_vn_cache";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        setUsers(JSON.parse(cached));
      } catch (e) {
        console.warn("Cache không hợp lệ, sẽ fetch mới.");
      }
    }

    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await userApi.getUsers();
        const data = res.data.map((u) => ({
          id: u.id,
          ten: u.name,
          email: u.email,
          dienThoai: u.phone,
        }));
        setUsers(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (err) {
        setError("Không thể tải dữ liệu từ server.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const addUser = async (user) => {
    try {
      const res = await userApi.createUser({
        name: user.ten,
        email: user.email,
        phone: user.dienThoai,
      });
      const newId = res?.data?.id || Date.now();
      const newUser = { ...user, id: newId };
      const next = [newUser, ...users];
      setUsers(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return { success: true, user: newUser };
    } catch (err) {
      console.error(err);
      return { success: false, error: "Thêm user thất bại" };
    }
  };

  const editUser = async (id, payload) => {
    try {
      await userApi.updateUser(id, {
        name: payload.ten,
        email: payload.email,
        phone: payload.dienThoai,
      });
      const next = users.map((u) => (u.id === id ? { ...u, ...payload } : u));
      setUsers(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: "Cập nhật thất bại" };
    }
  };

  const deleteUser = async (id) => {
    try {
      await userApi.deleteUser(id);
      const next = users.filter((u) => u.id !== id);
      setUsers(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: "Xóa thất bại" };
    }
  };

  return {
    users,
    setUsers,
    loading,
    error,
    addUser,
    editUser,
    deleteUser,
  };
}
