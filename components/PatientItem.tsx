import React, { useState, useEffect, useRef } from 'react';
import { getPatientImage } from '../lib/imageUtils';

interface PatientItemProps {
  patient: {
    name: string;
    gender: string;
    age: number;
    id: string;
  };
  isActive: boolean;
  onSelect?: (patientId: string) => void;
}

const PatientItem: React.FC<PatientItemProps> = ({ patient, isActive, onSelect }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);

  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleAction = (action: string) => {
    setShowMenu(false);
    alert(`${action} action for ${patient.name}`);
  };

  const handleItemClick = () => {
    if (onSelect) {
      onSelect(patient.id);
    }
  };

  return (
    <div 
      className={`patient-item ${isActive ? 'active' : ''}`} 
      data-patient-id={patient.id}
      onClick={handleItemClick}
    >
      <img 
        src={getPatientImage(patient.name, 128)} 
        alt={patient.name} 
        className="patient-avatar"
        onError={(e) => {
          // Fallback to generated avatar if image doesn't exist
          const target = e.target as HTMLImageElement;
          const encodedName = encodeURIComponent(patient.name);
          target.src = `https://ui-avatars.com/api/?name=${encodedName}&background=EC4899&color=fff&size=128&bold=true&font-size=0.4&length=2`;
        }}
      />
      <div className="patient-info">
        <div className="patient-name">{patient.name}</div>
        <div className="patient-details">{patient.gender}, {patient.age}</div>
      </div>
      <div style={{ position: 'relative' }} ref={menuRef}>
        <button 
          className="patient-menu-btn" 
          onClick={handleMenuClick}
          title="Patient options"
        >
          <img 
            src="/more-options-icon.svg" 
            alt="Patient options" 
            style={{ width: '20px', height: '20px' }}
          />
        </button>
        {showMenu && (
          <div style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '12px',
            background: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.08)',
            minWidth: '200px',
            zIndex: 1000,
            overflow: 'hidden',
            animation: 'fadeIn 0.2s ease-out'
          }}>
            <button
              style={{
                width: '100%',
                padding: '14px 18px',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                color: '#1F2937',
                fontWeight: '500',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F9FAFB';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              onClick={() => handleAction('View Details')}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2ZM8 12C5.79086 12 4 10.2091 4 8C4 5.79086 5.79086 4 8 4C10.2091 4 12 5.79086 12 8C12 10.2091 10.2091 12 8 12Z" fill="currentColor"/>
                <path d="M8 6C7.44772 6 7 6.44772 7 7C7 7.55228 7.44772 8 8 8C8.55228 8 9 7.55228 9 7C9 6.44772 8.55228 6 8 6Z" fill="currentColor"/>
                <path d="M8 9C7.44772 9 7 9.44772 7 10V11C7 11.5523 7.44772 12 8 12C8.55228 12 9 11.5523 9 11V10C9 9.44772 8.55228 9 8 9Z" fill="currentColor"/>
              </svg>
              View Details
            </button>
            <div style={{ height: '1px', background: '#F3F4F6', margin: '4px 0' }} />
            <button
              style={{
                width: '100%',
                padding: '14px 18px',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                color: '#1F2937',
                fontWeight: '500',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F9FAFB';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              onClick={() => handleAction('Edit Patient')}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.3333 2.66667C11.5084 2.49156 11.7163 2.35343 11.9441 2.26062C12.1719 2.16781 12.4148 2.12219 12.66 2.12667C12.9052 2.13115 13.1465 2.18563 13.3696 2.28649C13.5927 2.38735 13.7929 2.53231 13.9571 2.71238C14.1213 2.89245 14.2461 3.10381 14.3239 3.33334C14.4017 3.56287 14.4307 3.80584 14.4091 4.04667C14.3875 4.2875 14.3158 4.52098 14.1983 4.73334L6.66667 12.2667L2.66667 13.3333L3.73333 9.33334L11.2667 1.8C11.3667 1.7 11.4833 1.61667 11.6133 1.55334C11.7433 1.49 11.8844 1.44778 12.03 1.42867C12.1756 1.40956 12.3233 1.41378 12.4673 1.44112C12.6113 1.46845 12.7496 1.51856 12.876 1.58934C12.9996 1.65867 13.11 1.74867 13.2033 1.85334L11.3333 2.66667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
              Edit Patient
            </button>
            <div style={{ height: '1px', background: '#F3F4F6', margin: '4px 0' }} />
            <button
              style={{
                width: '100%',
                padding: '14px 18px',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                color: '#1F2937',
                fontWeight: '500',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F9FAFB';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              onClick={() => handleAction('Schedule Appointment')}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.66667" y="3.33333" width="10.6667" height="10.6667" rx="1.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2.66667 6.66667H13.3333M5.33333 2.66667V3.33333M10.6667 2.66667V3.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6.66667 10H9.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Schedule Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientItem;

