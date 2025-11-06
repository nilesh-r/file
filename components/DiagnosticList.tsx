import React from 'react';
import { Diagnosis } from '../lib/api';

interface DiagnosticListProps {
  diagnoses: Diagnosis[] | null;
}

const DiagnosticList: React.FC<DiagnosticListProps> = ({ diagnoses }) => {
  if (!diagnoses || diagnoses.length === 0) return null;

  const getStatusBadgeClass = (status?: string) => {
    const statusLower = (status || '').toLowerCase();
    if (statusLower.includes('observation') || statusLower.includes('under')) {
      return 'status-badge under-observation';
    } else if (statusLower.includes('cured') || statusLower.includes('resolved')) {
      return 'status-badge cured';
    } else if (statusLower.includes('inactive')) {
      return 'status-badge inactive';
    }
    return 'status-badge';
  };

  const getStatusText = (status?: string) => {
    const statusLower = (status || '').toLowerCase();
    if (statusLower.includes('observation') || statusLower.includes('under')) {
      return 'Under Observation';
    } else if (statusLower.includes('cured') || statusLower.includes('resolved')) {
      return 'Cured';
    } else if (statusLower.includes('inactive')) {
      return 'Inactive';
    }
    return status || 'Active';
  };

  return (
    <div className="diagnostic-list-section">
      <h2 className="section-title">Diagnostic List</h2>
      <div className="table-container">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnoses.map((diagnosis, index) => (
              <tr key={index}>
                <td>{diagnosis.name || diagnosis.problem || diagnosis.diagnosis}</td>
                <td>{diagnosis.description || ''}</td>
                <td>
                  <span className={getStatusBadgeClass(diagnosis.status)}>
                    {getStatusText(diagnosis.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;

