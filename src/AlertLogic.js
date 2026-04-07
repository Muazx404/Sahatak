export const generateAlerts = (measurements) => {
  const alerts = [];

  measurements.forEach(m => {
    if (m.type === 'Glucose' && m.value > 200) {
      alerts.push({ patient_id: m.patient_id, message: `High Glucose: ${m.value} mg/dL` });
    }
    
    if (m.type === 'Blood Pressure') {
      // Split "140/90" into two numbers
      const [systolic, diastolic] = m.value.toString().split('/').map(Number);
      if (systolic > 140 || diastolic > 90) {
        alerts.push({ patient_id: m.patient_id, message: `High BP: ${m.value} mmHg` });
      }
    }
  });

  return alerts;
};
