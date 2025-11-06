import React, { useState } from 'react';
import PatientItem from './PatientItem';

const Sidebar: React.FC = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState('jessica-taylor');

  const handleSearchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowSearch(!showSearch);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // In a real app, this would filter patients
    console.log('Searching for:', e.target.value);
  };

  const handlePatientSelect = (patientId: string) => {
    setSelectedPatientId(patientId);
  };

  // Filter patients based on search query
  const allPatients = [
    { name: 'Emily Williams', gender: 'Female', age: 18, id: 'emily-williams' },
    { name: 'Ryan Johnson', gender: 'Male', age: 45, id: 'ryan-johnson' },
    { name: 'Brandon Mitchell', gender: 'Male', age: 36, id: 'brandon-mitchell' },
    { name: 'Jessica Taylor', gender: 'Female', age: 28, id: 'jessica-taylor' },
    { name: 'Samantha Johnson', gender: 'Female', age: 56, id: 'samantha-johnson' },
    { name: 'Ashley Martinez', gender: 'Female', age: 54, id: 'ashley-martinez' },
    { name: 'Olivia Brown', gender: 'Female', age: 32, id: 'olivia-brown' },
    { name: 'Tyler Davis', gender: 'Male', age: 19, id: 'tyler-davis' },
    { name: 'Kevin Anderson', gender: 'Male', age: 30, id: 'kevin-anderson' },
    { name: 'Dylan Thompson', gender: 'Male', age: 36, id: 'dylan-thompson' },
    { name: 'Nathan Evans', gender: 'Male', age: 58, id: 'nathan-evans' },
    { name: 'Mike Nolan', gender: 'Male', age: 31, id: 'mike-nolan' }
  ];

  const filteredPatients = searchQuery
    ? allPatients.filter(patient =>
        patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.gender.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allPatients;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Patients</h2>
        <button 
          className="search-btn" 
          onClick={handleSearchClick}
          title="Search patients"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2"/>
            <path d="M15 15L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
      {showSearch && (
        <div style={{ 
          padding: '20px 24px', 
          borderBottom: '1px solid #E5E7EB',
          background: 'linear-gradient(135deg, #F9FAFB 0%, #FFFFFF 100%)'
        }}>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search patients..."
              value={searchQuery}
              onChange={handleSearchChange}
              style={{
                width: '100%',
                padding: '12px 16px 12px 44px',
                border: '2px solid #E5E7EB',
                borderRadius: '10px',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.2s',
                background: '#FFFFFF',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#14B8A6';
                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(20, 184, 166, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#E5E7EB';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
              }}
              autoFocus
            />
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 20 20" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#9CA3AF',
                pointerEvents: 'none'
              }}
            >
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2"/>
              <path d="M15 15L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      )}
      <div className="patient-list">
        {filteredPatients.map((patient) => (
          <PatientItem
            key={patient.id}
            patient={patient}
            isActive={selectedPatientId === patient.id}
            onSelect={handlePatientSelect}
          />
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
