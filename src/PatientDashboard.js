import React, { useState } from 'react';
import datasetImport from './data.json';
import { generateAlerts } from './AlertLogic';
import AlertsPanel from './Components/AlertsPanel';
import Charts from './Components/Charts';
import AddMeasurement from './Components/AddMeasurement';
import CurrentDrugs from './Components/CurrentDrugs';
import ChatSystem from './Components/ChatSystem';
import Appointments from './Components/Appointments';

function PatientDashboard({ user, chatHistory, onSendMessage }) {
  const data = datasetImport.default || datasetImport;
  const [allMeasurements, setAllMeasurements] = useState(data.measurements || []);

  const patientMeasurements = allMeasurements.filter(m => m.patient_id === user.id);
  const alerts = generateAlerts(patientMeasurements);

  const handleAddNewData = (newEntry) => {
    setAllMeasurements([...allMeasurements, newEntry]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ margin: 0 }}>Welcome, {user.name}</h2>
          <p style={{ margin: 0, color: '#666' }}>Condition: <strong>{user.disease}</strong></p>
        </div>
        <button 
          onClick={() => window.location.reload()} 
          style={{ padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Logout
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
        
        {/* Left Column: Actions & Meds */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section style={{ background: 'white', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3>Record Measurement</h3>
            <AddMeasurement patients={[user]} onAdd={handleAddNewData} />
          </section>
          
          <CurrentDrugs />
          
          <ChatSystem currentUser={user} receiverName="Dr. Mohamed"
          messages={chatHistory} onSendMessage={onSendMessage}/>
        </div>

        {/* Right Column: Status & Schedule */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section style={{ background: 'white', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3>Health Alerts</h3>
            <AlertsPanel alerts={alerts} />
          </section>

          <Appointments isDoctor={false} patients={[user]} doctorName="Mohamed" />

          <section style={{ background: 'white', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <h3>Your Charts</h3>
            <Charts measurements={patientMeasurements} />
          </section>
        </div>

      </div>
    </div>
  );
}

export default PatientDashboard;
