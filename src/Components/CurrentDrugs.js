import React, { useState } from 'react';

function CurrentDrugs() {
  // Initial demo data
  const [drugs, setDrugs] = useState([
    { name: 'Metformin', dose: '500mg', time: '08:00 AM' },
    { name: 'Lisinopril', dose: '10mg', time: '09:00 PM' }
  ]);

  const [newDrug, setNewDrug] = useState({ name: '', dose: '', time: '' });

  const handleAddDrug = (e) => {
    e.preventDefault();
    if (!newDrug.name || !newDrug.dose || !newDrug.time) return alert("Fill all drug details");
    
    setDrugs([...drugs, newDrug]);
    setNewDrug({ name: '', dose: '', time: '' }); // Reset form
  };

  return (
    <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h3 style={{ color: '#2c3e50', marginTop: 0 }}>💊 Current Medications</h3>
      
      {/* Drug List */}
      <div style={{ marginBottom: '20px' }}>
        {drugs.map((drug, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee' }}>
            <div>
              <strong style={{ color: '#2980b9' }}>{drug.name}</strong>
              <span style={{ marginLeft: '10px', color: '#7f8c8d' }}>({drug.dose})</span>
            </div>
            <div style={{ color: '#e67e22', fontWeight: 'bold' }}>⏰ {drug.time}</div>
          </div>
        ))}
      </div>

      {/* Add Drug Form */}
      <form onSubmit={handleAddDrug} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', background: '#f8f9fa', padding: '15px', borderRadius: '8px' }}>
        <input 
          placeholder="Drug Name" 
          value={newDrug.name} 
          onChange={e => setNewDrug({...newDrug, name: e.target.value})}
          style={{ padding: '8px', flex: 1, minWidth: '120px' }}
        />
        <input 
          placeholder="Dose (e.g. 500mg)" 
          value={newDrug.dose} 
          onChange={e => setNewDrug({...newDrug, dose: e.target.value})}
          style={{ padding: '8px', width: '120px' }}
        />
        <input 
          type="time" 
          value={newDrug.time} 
          onChange={e => setNewDrug({...newDrug, time: e.target.value})}
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ background: '#3498db', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
          + Add Drug
        </button>
      </form>
    </div>
  );
}

export default CurrentDrugs;
