import React, { useState } from 'react';

function Appointments({ isDoctor, patients, doctorName }) {
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: 'Ahmed Hassan', date: '2026-03-30', time: '10:00', status: 'Confirmed' }
  ]);
  const [booking, setBooking] = useState({ patientId: '', date: '', time: '' });

  const handleBook = (e) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === booking.patientId);
    const newAppt = {
      id: Date.now(),
      patientName: patient ? patient.name : 'Self',
      date: booking.date,
      time: booking.time,
      status: 'Pending'
    };
    setAppointments([...appointments, newAppt]);
    alert("Appointment Requested!");
  };

  return (
    <div style={{ background: 'white', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h3>📅 Appointments</h3>
      
      {!isDoctor && (
        <form onSubmit={handleBook} style={{ marginBottom: '20px', background: '#f0f4f8', padding: '10px', borderRadius: '5px' }}>
          <input type="date" onChange={e => setBooking({...booking, date: e.target.value})} style={{ marginRight: '5px' }} required />
          <input type="time" onChange={e => setBooking({...booking, time: e.target.value})} style={{ marginRight: '5px' }} required />
          <button type="submit" style={{ background: '#27ae60', color: 'white', border: 'none', padding: '5px 10px' }}>Book Appointment</button>
        </form>
      )}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {appointments.map(app => (
          <li key={app.id} style={{ padding: '8px', borderBottom: '1px solid #eee', fontSize: '14px' }}>
            <strong>{app.date} at {app.time}</strong> - {isDoctor ? app.patientName : `Dr. ${doctorName}`} 
            <span style={{ marginLeft: '10px', color: app.status === 'Confirmed' ? 'green' : 'orange' }}>({app.status})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Appointments;
