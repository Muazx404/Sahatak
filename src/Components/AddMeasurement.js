import React, { useState } from 'react';

function AddMeasurement({ patients, onAdd }) {
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [type, setType] = useState('Blood Pressure');
  const [value, setValue] = useState('');      // This will be Systolic
  const [diastolic, setDiastolic] = useState(''); // New state for Diastolic

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value) return alert("Please enter a value");

    let finalValue = value;
    if (type === 'Blood Pressure') {
      if (!diastolic) return alert("Please enter Diastolic value");
      finalValue = `${value}/${diastolic}`; // Combines them into "120/80"
    }

    onAdd({
      patient_id: selectedPatientId,
      type: type,
      value: finalValue,
      date: new Date().toLocaleDateString()
    });

    setValue('');
    setDiastolic('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: '8px', borderRadius: '5px' }}>
        <option value="Blood Pressure">Blood Pressure (mmHg)</option>
        <option value="Glucose">Glucose (mg/dL)</option>
      </select>

      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <input 
          type="number" 
          placeholder={type === 'Blood Pressure' ? "Sys" : "Value"} 
          value={value} 
          onChange={(e) => setValue(e.target.value)}
          style={{ padding: '10px', flex: 1, border: '1px solid #ddd', borderRadius: '5px' }}
        />
        
        {type === 'Blood Pressure' && (
          <>
            <span>/</span>
            <input 
              type="number" 
              placeholder="Dia" 
              value={diastolic} 
              onChange={(e) => setDiastolic(e.target.value)}
              style={{ padding: '10px', flex: 1, border: '1px solid #ddd', borderRadius: '5px' }}
            />
          </>
        )}
      </div>

      <button type="submit" style={{ padding: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
        Save
      </button>
    </form>
  );
}

export default AddMeasurement;