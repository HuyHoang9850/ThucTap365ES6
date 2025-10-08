// src/components/UserCard.tsx
import React from 'react';
import { User } from '../types';

type UserCardProps = {
  user: User;
  onDelete?: (id: number) => void;
};

const UserCard: React.FC<UserCardProps> = ({ user, onDelete }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <h3>
        {user.name} {user.role === 'admin' ? '(Admin)' : ''}
      </h3>
      <p>{user.email ?? 'No email'}</p>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => onDelete?.(user.id)}>Delete</button>
      </div>
    </div>
  );
};

export default UserCard;
