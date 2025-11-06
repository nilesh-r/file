import React, { useState } from 'react';
import { Patient } from '../lib/api';
import { getPatientImage } from '../lib/imageUtils';

interface PatientProfileProps {
  patient: Patient | null;
}

const PatientProfile: React.FC<PatientProfileProps> = ({ patient }) => {
  const [showAllInfo, setShowAllInfo] = useState(false);

  if (!patient) return null;

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'August 23, 1996';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getEmergencyContact = () => {
    if (typeof patient.emergencyContact === 'string') {
      return patient.emergencyContact;
    }
    return patient.emergencyContact?.phone || '(415) 555-5678';
  };

  const handleShowAllClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowAllInfo(!showAllInfo);
    if (!showAllInfo) {
      // In a real app, this would expand to show more information
      console.log('Showing all patient information');
    }
  };

  return (
    <div className="patient-profile-card">
      <img 
        src={getPatientImage(patient.name || 'Jessica Taylor', 256)} 
        alt={patient.name || 'Patient'} 
        className="patient-profile-img"
        onError={(e) => {
          // Fallback to generated avatar if image doesn't exist
          const target = e.target as HTMLImageElement;
          const patientName = patient.name || 'Jessica Taylor';
          const encodedName = encodeURIComponent(patientName);
          target.src = `https://ui-avatars.com/api/?name=${encodedName}&background=EC4899&color=fff&size=256&bold=true&font-size=0.4&length=2`;
        }}
      />
      <h1 className="patient-profile-name">
        {patient.name || `${patient.firstName} ${patient.lastName}`}
      </h1>
      <div className="patient-details-list">
        <div className="detail-item">
          <img 
            src="/birth-icon.svg" 
            alt="Date of Birth" 
            style={{ width: '20px', height: '20px', flexShrink: 0 }}
          />
          <span>Date Of Birth: <strong>{formatDate(patient.dateOfBirth)}</strong></span>
        </div>
        <div className="detail-item">
          <img 
            src="/female-icon.svg" 
            alt="Gender" 
            style={{ width: '20px', height: '20px', flexShrink: 0 }}
          />
          <span>Gender: <strong>{patient.gender || 'Female'}</strong></span>
        </div>
        <div className="detail-item">
          <img 
            src="/phone-icon.svg" 
            alt="Phone" 
            style={{ width: '20px', height: '20px', flexShrink: 0 }}
          />
          <span>Contact Info: <strong>{patient.phone || '(415) 555-1234'}</strong></span>
        </div>
        <div className="detail-item">
          <img 
            src="/phone-icon.svg" 
            alt="Phone" 
            style={{ width: '20px', height: '20px', flexShrink: 0 }}
          />
          <span>Emergency Contacts: <strong>{getEmergencyContact()}</strong></span>
        </div>
        <div className="detail-item">
          <img 
            src="/insurance-icon.svg" 
            alt="Insurance" 
            style={{ width: '20px', height: '20px', flexShrink: 0 }}
          />
          <span>Insurance Provider: <strong>{patient.insuranceProvider || 'Sunrise Health Assurance'}</strong></span>
        </div>
        {showAllInfo && (
          <>
            <div className="detail-item">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2L2 6V10C2 13.3137 4.68629 16 8 16H12C15.3137 16 18 13.3137 18 10V6L10 2Z" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>Address: <strong>123 Medical St, San Francisco, CA 94102</strong></span>
            </div>
            <div className="detail-item">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8L10 13L17 8M3 8L10 3L17 8M3 8V16H17V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Email: <strong>jessica.taylor@email.com</strong></span>
            </div>
            <div className="detail-item">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2C6.68629 2 4 4.68629 4 8C4 12 10 18 10 18C10 18 16 12 16 8C16 4.68629 13.3137 2 10 2Z" stroke="currentColor" strokeWidth="2"/>
                <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span>Primary Care Physician: <strong>Dr. Sarah Johnson</strong></span>
            </div>
          </>
        )}
      </div>
      <button 
        className="show-all-btn" 
        onClick={handleShowAllClick}
      >
        {showAllInfo ? 'Hide Additional Information' : 'Show All Information'}
      </button>
    </div>
  );
};

export default PatientProfile;
