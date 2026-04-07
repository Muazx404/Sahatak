import React from 'react';

function Charts({ measurements }) {
  return (
    <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
      <h4>Health Trends</h4>
      <div style={{ height: '200px', border: '2px dashed #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        [ Chart Visualization for {measurements.length} records ]
      </div>
      <p style={{ fontSize: '12px' }}>Graphic representation of Glucose and Blood Pressure</p>
    </div>
  );
}

export default Charts;
