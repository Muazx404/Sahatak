import React, { useState } from 'react';
// Import as a namespace to handle different environment loaders
import * as datasetImport from './data.json';

function Login({ setUser }) {
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    // 1. Unpack the data safely
    const data = datasetImport.default || datasetImport;

    // 2. Safety Check: If 'data' is empty, show error
    if (!data || !data.patients || !data.doctors) {
      setError("System Error: data.JSON not found or empty.");
      console.log("Debug - Data loaded:", data);
      return;
    }

    // 3. Search for Patient
    const patient = data.patients.find(p => p.id === userId);
    if (patient) {
      setUser({ ...patient, type: 'patient' });
      return;
    }

    // 4. Search for Doctor
    const doctor = data.doctors.find(d => d.id === userId);
    if (doctor) {
      setUser({ ...doctor, type: 'doctor' });
      return;
    }

    // 5. If we reach here, ID is wrong
    setError('User ID not found. Try d001');
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#2c3e50' }}>Sahatak</h1>
      <div style={{ background: '#f9f9f9', padding: '30px', borderRadius: '15px', display: 'inline-block', border: '1px solid #ddd' }}>
        <h3>Login</h3>
        <input 
          placeholder="Enter ID (e.g. d001)" 
          value={userId} 
          onChange={e => setUserId(e.target.value)} 
          style={{ padding: '12px', borderRadius: '5px', border: '1px solid #ccc', width: '200px' }}
        />
        <br /><br />
        <button 
          onClick={handleLogin} 
          style={{ padding: '12px 30px', background: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Login
        </button>
        {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}
      </div>
    </div>
  );
}

export default Login;
