import React, { useState, useEffect, useRef } from 'react';
import { generateDoctorAvatar } from '../lib/imageUtils';

const Header: React.FC = () => {
  const [activeNav, setActiveNav] = useState('Patients');
  const [showSettings, setShowSettings] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setShowSettings(false);
      }
    };

    if (showMenu || showSettings) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu, showSettings]);

  const navItems = [
    { id: 'Overview', label: 'Overview', icon: '/home-icon.svg' },
    { id: 'Patients', label: 'Patients', icon: '/group-icon.svg' },
    { id: 'Schedule', label: 'Schedule', icon: '/schedule-icon.svg' },
    { id: 'Message', label: 'Message', icon: '/message-icon.svg' },
    { id: 'Transactions', label: 'Transactions', icon: '/transactions-icon.svg' }
  ];

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveNav(id);
    // In a real app, this would navigate to the page
    console.log(`Navigating to ${id}`);
  };

  const handleSettingsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowSettings(!showSettings);
    setShowMenu(false);
    if (!showSettings) {
      alert('Settings panel would open here. This is a demo.');
    }
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowMenu(!showMenu);
    setShowSettings(false);
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <img 
            src="/techcare-logo.svg" 
            alt="Tech.Care Logo" 
            style={{ height: '32px', width: 'auto' }}
          />
        </div>
      </div>
      <nav className="header-nav">
        {navItems.map((item) => (
          <a
            key={item.id}
            href="#"
            className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
            onClick={(e) => handleNavClick(item.id, e)}
          >
            {item.icon && (
              <img 
                src={item.icon} 
                alt={item.label}
                style={{ width: '20px', height: '20px' }}
              />
            )}
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-right">
        <div className="user-profile">
          <img 
            src="/dr-jose-simmons.png" 
            alt="Dr. Jose Simmons" 
            className="profile-img"
            onError={(e) => {
              // Fallback to generated avatar if image doesn't exist
              const target = e.target as HTMLImageElement;
              target.src = generateDoctorAvatar('Dr. Jose Simmons', 128);
            }}
          />
          <div className="profile-info">
            <div className="profile-name">Dr. Jose Simmons</div>
            <div className="profile-role">General Practitioner</div>
          </div>
        </div>
        <div style={{ position: 'relative' }} ref={settingsRef}>
          <button 
            className="icon-btn" 
            onClick={handleSettingsClick}
            title="Settings"
          >
            <img 
              src="/settings-icon.svg" 
              alt="Settings" 
              style={{ width: '20px', height: '20px' }}
            />
          </button>
        </div>
        <div style={{ position: 'relative' }} ref={menuRef}>
          <button 
            className="icon-btn" 
            onClick={handleMenuClick}
            title="More options"
          >
            <img 
              src="/more-options-icon.svg" 
              alt="More options" 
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
              minWidth: '180px',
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
                onClick={(e) => {
                  e.preventDefault();
                  alert('Profile options would appear here');
                  setShowMenu(false);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" fill="currentColor"/>
                  <path d="M2 13.3333C2 10.3878 4.38781 8 7.33333 8H8.66667C11.6122 8 14 10.3878 14 13.3333V14H2V13.3333Z" fill="currentColor"/>
                </svg>
                Profile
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
                  color: '#DC2626',
                  fontWeight: '500',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#FEF2F2';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                onClick={(e) => {
                  e.preventDefault();
                  alert('Logout functionality would be here');
                  setShowMenu(false);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 14H3.33333C2.59695 14 2 13.403 2 12.6667V3.33333C2 2.59695 2.59695 2 3.33333 2H6M10.6667 11.3333L14 8M14 8L10.6667 4.66667M14 8H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
