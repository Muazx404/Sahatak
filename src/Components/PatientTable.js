import React from 'react';

// REMOVED the ChatSystem import from here because 
// the table doesn't need to render the chat, it only needs to trigger it.

function PatientTable({ patients, onOpenChat }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa', textAlign: 'left' }}>
            <th style={{ padding: '12px', borderBottom: '2px solid #dee2e6' }}>Name</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #dee2e6' }}>Disease</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #dee2e6' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{patient.name}</td>
              <td style={{ padding: '12px' }}>{patient.disease}</td>
              <td style={{ padding: '12px' }}>
                <button 
                  onClick={() => onOpenChat(patient)}
                  style={{ 
                    padding: '6px 12px', 
                    backgroundColor: '#3498db', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer' 
                  }}
                >
                  Message
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientTable;
