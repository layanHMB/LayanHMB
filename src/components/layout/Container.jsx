
import React from 'react';
import styles from '../../App.module.css';

export const Container = ({ children }) => {
  return (
    <div className={styles.appWrapper}>
      <div className={styles.container}>
        {children}
      </div>
    </div>
  );
};