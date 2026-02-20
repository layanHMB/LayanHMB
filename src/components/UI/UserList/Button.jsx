import React from 'react';
import styles from '../App.module.css';

const Button = ({ children, onClick, variant = 'primary' }) => {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
