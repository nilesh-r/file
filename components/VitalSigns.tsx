import React from 'react';
import { VitalSigns } from '../lib/api';

interface VitalSignsProps {
  vitalSigns: VitalSigns | null;
}

const VitalSignsComponent: React.FC<VitalSignsProps> = ({ vitalSigns }) => {
  if (!vitalSigns) return null;

  return (
    <div className="vital-signs">
      <div className="vital-card respiratory">
        <img 
          src="/respiratory-logo.svg" 
          alt="Respiratory Rate" 
          style={{ width: '48px', height: '48px', marginBottom: '12px' }}
        />
        <div className="vital-value">{vitalSigns.respiratoryRate || 20} bpm</div>
        <div className="vital-label">Respiratory Rate</div>
        <div className="vital-status">{vitalSigns.respiratoryRateStatus || 'Normal'}</div>
      </div>
      <div className="vital-card temperature">
        <img 
          src="/temperature-logo.svg" 
          alt="Temperature" 
          style={{ width: '48px', height: '48px', marginBottom: '12px' }}
        />
        <div className="vital-value">{vitalSigns.temperature || 98.6}°F</div>
        <div className="vital-label">Temperature</div>
        <div className="vital-status">{vitalSigns.temperatureStatus || 'Normal'}</div>
      </div>
      <div className="vital-card heart-rate">
        <img 
          src="/heart-logo.svg" 
          alt="Heart Rate" 
          style={{ width: '48px', height: '48px', marginBottom: '12px' }}
        />
        <div className="vital-value">{vitalSigns.heartRate || 78} bpm</div>
        <div className="vital-label">Heart Rate</div>
        <div className="vital-status">{vitalSigns.heartRateStatus || 'Lower than Average'}</div>
      </div>
    </div>
  );
};

export default VitalSignsComponent;

