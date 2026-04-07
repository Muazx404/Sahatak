import React, { useState } from 'react';

function AddPatient({ doctorId, onAdd }) {
  const [patientData, setPatientData] = useState({
    id: '',
    name: '',
    age: '',
    disease: 'Diabetes'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientData.id || !patientData.name || !patientData.age) {
      return alert("Please fill all fields");
    }

    // Prepare the new patient object
    const newPatient = {
      ...patientData,
      age: Number(patientData.age),
      doctor_id: doctorId
    };

    onAdd(newPatient);
    
    // Reset form
    setPatientData({ id: '', name: '', age: '', disease: 'Diabetes' });
    alert("New Patient Added successfully!");
  };

  return (
    <div style={{ background: '#f0f7ff', padding: '15px', borderRadius: '8px', border: '1px solid #cce5ff', marginBottom: '20px' }}>
      <h4>👤 Add New Patient</h4>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>Patient ID</label>
          <input 
            placeholder="p031" 
            value={patientData.id}
            onChange={e => setPatientData({...patientData, id: e.target.value})}
            style={{ padding: '8px', width: '80px' }}
          />
        </div>
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>Full Name</label>
          <input 
            placeholder="Name" 
            value={patientData.name}
            onChange={e => setPatientData({...patientData, name: e.target.value})}
            style={{ padding: '8px' }}
          />
        </div>
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>Age</label>
          <input 
            type="number" 
            placeholder="Age" 
            value={patientData.age}
            onChange={e => setPatientData({...patientData, age: e.target.value})}
            style={{ padding: '8px', width: '60px' }}
          />
        </div>
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>Condition</label>
          <select 
            value={patientData.disease}
            onChange={e => setPatientData({...patientData, disease: e.target.value})}
            style={{ padding: '8px' }}
          >
            <option value="Diabetes">Diabetes</option>
            <option value="Hypertension">Hypertension</option>
            <option value="Heart Disease">Heart Disease</option>
          </select>
        </div>
        <button type="submit" style={{ background: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }}>
          Add Patient
        </button>
      </form>
    </div>
  );
}

export default AddPatient;
