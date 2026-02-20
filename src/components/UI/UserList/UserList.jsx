import React from 'react';
import UserCard from './usercard'; 

export const UserList = ({ users, onDelete }) => {
  return (
    <div style={{ marginTop: '20px' }}>
      {users.map((item) => (
        <UserCard key={item.id} user={item} onDelete={onDelete} />
      ))}
    </div>
  );
};