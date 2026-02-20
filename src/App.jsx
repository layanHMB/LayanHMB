import React, { useState } from 'react';
import styles from './App.module.css';
import { Container } from './components/layout/container';
import { UserList } from './components/UI/UserList/UserList';

function App() {
  const [data, setData] = useState([
    { id: 1, name: 'Layan Al-Bagami', role: 'Web developer', workType: 'Remote' },
    { id: 2, name: 'Rema Saud', role: 'Software Developer', workType: 'Full-time' },
    { id: 3, name: 'Nora Mohammed', role: 'Network Engineer', workType: 'Part-time' }
  ]);

  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [workTypeInput, setWorkTypeInput] = useState('');

  const handleAdd = () => {
    if (!nameInput.trim() || !roleInput || !workTypeInput) return alert("Fill all fields!");
    const newItem = { id: Date.now(), name: nameInput, role: roleInput, workType: workTypeInput };
    setData([...data, newItem]);
    setNameInput(''); setRoleInput(''); setWorkTypeInput('');
  };

  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id));
  };

  return (
    <Container>
      <header className={styles.headerArea}>
        <h1>Team Directory</h1>
      </header>
      
      <div className={styles.formGroup}>
        <input className={styles.inputField} value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Name" />
        <select className={styles.selectField} value={roleInput} onChange={(e) => setRoleInput(e.target.value)}>
             <option value="" disabled>-- Select Department --</option>
             <option value="Web developer">Web developer</option>
             <option value="Software Developer">Software Developer</option>
             <option value="Network Engineer">Network Engineer</option>
        </select>
        <select className={styles.selectField} value={workTypeInput} onChange={(e) => setWorkTypeInput(e.target.value)}>
             <option value="" disabled>-- Select Work Model --</option>
             <option value="Full-time">Full-time</option>
             <option value="Part-time">Part-time</option>
             <option value="Remote">Remote</option>
        </select>
        <button className={styles.primary} onClick={handleAdd}>Add Member</button>
      </div>

      <UserList users={data} onDelete={handleDelete} />
    </Container>
  );
}

export default App;