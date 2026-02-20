import React from 'react';
import styles from '../../../App.module.css';

const UserCard = ({ user, onDelete }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <div className={styles.userName}>{user.name}</div>
        <div className={styles.userRole}>{user.role}</div>
        <div className={styles.userWorkType}>{user.workType}</div>
      </div>
      <button className={styles.danger} onClick={() => onDelete(user.id)}>
        Delete
      </button>
    </div>
  );
};

export default UserCard;