import React from 'react';
import BloodPressureChart from './BloodPressureChart';
import VitalSignsComponent from './VitalSigns';
import { BloodPressureData, VitalSigns } from '../lib/api';

interface DiagnosisHistoryProps {
  bloodPressureData: BloodPressureData | null;
  vitalSigns: VitalSigns | null;
}

const DiagnosisHistory: React.FC<DiagnosisHistoryProps> = ({ bloodPressureData, vitalSigns }) => {
  return (
    <div className="diagnosis-section">
      <h2 className="section-title">Diagnosis History</h2>
      <BloodPressureChart bloodPressureData={bloodPressureData} />
      <VitalSignsComponent vitalSigns={vitalSigns} />
    </div>
  );
};

export default DiagnosisHistory;

