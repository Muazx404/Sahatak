import React from 'react';

function AlertsPanel({ alerts }) {
  if (!alerts || alerts.length === 0) return <p>No alerts today.</p>;

  return (
    <div style={{ backgroundColor: '#fff0f0', padding: '10px', borderRadius: '5px' }}>
      <h4 style={{ color: '#d32f2f', margin: '0 0 10px 0' }}>⚠️ Critical Alerts</h4>
      <ul style={{ margin: 0, paddingLeft: '20px' }}>
        {alerts.map((alert, index) => (
          <li key={index} style={{ color: '#b71c1c', marginBottom: '5px' }}>
            <strong>{alert.patientName}:</strong> {alert.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

// THIS IS THE MOST IMPORTANT LINE:
export default AlertsPanel;
