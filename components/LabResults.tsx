import React from 'react';
import { LabResult } from '../lib/api';

interface LabResultsProps {
  labResults: LabResult[] | null;
}

const LabResults: React.FC<LabResultsProps> = ({ labResults }) => {
  if (!labResults || labResults.length === 0) return null;

  const handleDownload = (resultName: string, e: React.MouseEvent) => {
    e.preventDefault();
    // In a real app, this would download the actual file
    // For demo purposes, we'll simulate a download
    const fileName = `${resultName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    
    // Create a temporary link to simulate download
    const link = document.createElement('a');
    link.href = '#'; // In real app, this would be the file URL
    link.download = fileName;
    link.click();
    
    // Show user feedback
    alert(`Downloading ${resultName}...\n\nIn a production app, this would download the actual file: ${fileName}`);
    console.log(`Download requested for: ${resultName}`);
  };

  return (
    <div className="lab-results-section">
      <h2 className="section-title">Lab Results</h2>
      <div className="lab-results-list">
        {labResults.map((result, index) => {
          const resultName = result.name || result.testName || result.type || 'Lab Result';
          return (
            <div key={index} className="lab-result-item">
              <span className="lab-result-name">
                {resultName}
              </span>
              <button 
                className="lab-result-download" 
                onClick={(e) => handleDownload(resultName, e)}
                title={`Download ${resultName}`}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 13V3M10 13L6 9M10 13L14 9M3 16H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LabResults;
