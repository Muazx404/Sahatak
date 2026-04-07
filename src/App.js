import React, { useState } from 'react';
import Login from './Login';
import PatientDashboard from './PatientDashboard';
import DoctorDashboard from './DoctorDashboard';

function App() {
  const [user, setUser] = useState(null);

  // Key change: chatHistory is now an object { patientId: [messages] }
  const [chatHistory, setChatHistory] = useState({
    // Initial welcome message for everyone
    'system': [{ sender: 'System', text: 'Welcome to Sahatak Secure Messaging.', time: '10:00 AM' }]
  });

  const handleSendMessage = (roomId, newMessage) => {
    setChatHistory(prev => ({
      ...prev,
      [roomId]: [...(prev[roomId] || []), newMessage]
    }));
  };

  if (!user) return <Login setUser={setUser} />;

  if (user.type === 'patient') {
    return (
      <PatientDashboard 
        user={user} 
        chatHistory={chatHistory[user.id] || []} // Only give messages for THIS patient
        onSendMessage={(msg) => handleSendMessage(user.id, msg)} 
      />
    );
  }

  if (user.type === 'doctor') {
    return (
      <DoctorDashboard 
        user={user} 
        chatHistory={chatHistory} 
        onSendMessage={handleSendMessage} 
      />
    );
  }

  return null;
}

export default App;
