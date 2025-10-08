// src/components/UserForm.tsx
import React, { useState } from 'react';
import { User } from '../types';

type UserFormProps = {
  onAdd: (user: Omit<User, 'id'>) => void;
};

const UserForm: React.FC<UserFormProps> = ({ onAdd }) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [role, setRole] = useState<User['role']>('user');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), email: email.trim() || undefined, role });
    setName('');
    setEmail('');
    setRole('user');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, maxWidth: 400 }}>
      <input
        value={name}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
        placeholder="Email (optional)"
      />
      <select value={role} onChange={(e) => setRole(e.target.value as User['role'])}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
};

export default UserForm;
