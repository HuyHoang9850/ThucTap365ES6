// src/App.tsx
import React, { useRef, useState } from 'react';   // ✅ nhớ import React
import { User } from './types';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';

const initialUsers: User[] = [
  { id: 1, name: 'Nguyễn Văn A', email: 'a@example.com', role: 'admin' },
  { id: 2, name: 'Trần Thị B', role: 'user' },
];

export default function App() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const nextId = useRef<number>(initialUsers.length + 1);

  const handleAdd = (userData: Omit<User, 'id'>) => {
    const newUser: User = { id: nextId.current++, ...userData };
    setUsers((prev) => [...prev, newUser]);
  };

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Quản lý Users (React + TypeScript)</h1>

      <UserForm onAdd={handleAdd} />

      <div style={{ marginTop: 16, display: 'grid', gap: 12 }}>
        {users.map((u) => (
          <UserCard key={u.id} user={u} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
