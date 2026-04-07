import React, { useState } from 'react';
import datasetImport from './data.json';
import { generateAlerts } from './AlertLogic';
import AlertsPanel from './Components/AlertsPanel';
import Charts from './Components/Charts';
import PatientTable from './Components/PatientTable';
import AddMeasurement from './Components/AddMeasurement';
import AddPatient from './Components/AddPatient';
import ChatSystem from './Components/ChatSystem';
import Appointments from './Components/Appointments';

function DoctorDashboard({ user, chatHistory, onSendMessage }) {
  const data = datasetImport.default || datasetImport;
  const [allMeasurements, setAllMeasurements] = useState(data.measurements || []);
  const [allPatients, setAllPatients] = useState(data.patients || []);
  
  // State to track if we are looking at the main dashboard or a specific chat
  const [activeChatPatient, setActiveChatPatient] = useState(null);

  const myPatients = allPatients.filter(p => p.doctor_id === user.id);
  const myMeasurements = allMeasurements.filter(m => 
    myPatients.map(p => p.id).includes(m.patient_id)
  );

  const alerts = generateAlerts(myMeasurements).map(alert => {
    const patient = myPatients.find(p => p.id === alert.patient_id);
    return { ...alert, patientName: patient ? patient.name : 'Unknown Patient' };
  });

  const handleAddMeasurement = (newEntry) => setAllMeasurements(prev => [...prev, newEntry]);
  const handleAddPatient = (newPatient) => setAllPatients(prev => [...prev, newPatient]);

  // IF A CHAT IS ACTIVE, SHOW THE CHAT PAGE
  if (activeChatPatient) {
    return (
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <button 
          onClick={() => setActiveChatPatient(null)} 
          style={{ marginBottom: '20px', padding: '10px', cursor: 'pointer', borderRadius: '5px' }}
        >
          ← Back to Main Dashboard
        </button>
        <ChatSystem 
          currentUser={user} 
          receiverName={activeChatPatient.name}
          messages={chatHistory[activeChatPatient.id] || []} 
          onSendMessage={(msg) => onSendMessage(activeChatPatient.id, msg)} 
        />
      </div>
    );
  }

  // OTHERWISE, SHOW THE FULL ORIGINAL DASHBOARD
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', backgroundColor: '#fdfdfd' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#2c3e50', margin: 0 }}>Dr. {user.name}'s Dashboard</h2>
        <button onClick={() => window.location.reload()} style={{ padding: '8px 16px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px' }}>
          Logout
        </button>
      </header>

      <section style={{ marginBottom: '20px' }}>
        <AlertsPanel alerts={alerts} />
      </section>

      {/* Quick Access Chat List */}
      <section style={{ background: '#ebf5fb', padding: '15px', borderRadius: '10px', marginBottom: '20px' }}>
        <h3 style={{ marginTop: 0 }}>Active Consultations</h3>
        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto' }}>
          {myPatients.map(pt => (
            <button 
              key={pt.id} 
              onClick={() => setActiveChatPatient(pt)}
              style={{ padding: '10px 15px', borderRadius: '20px', border: '1px solid #3498db', backgroundColor: 'white', cursor: 'pointer' }}
            >
              Chat with {pt.name}
            </button>
          ))}
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <AddPatient doctorId={user.id} onAdd={handleAddPatient} />
        <AddMeasurement patients={myPatients} onAdd={handleAddMeasurement} />
      </div>

      <section style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
        <h3>Your Patients</h3>
        <PatientTable patients={myPatients} onOpenChat={setActiveChatPatient} />
      </section>

      <section style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h3>Health Analytics</h3>
        <Charts measurements={myMeasurements} />
      </section>
    </div>
  );
}

export default DoctorDashboard;
