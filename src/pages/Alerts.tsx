import { useState } from 'react';

const mockAlerts = Array.from({ length: 45 }, (_, i) => ({
  id: `ALT-442${10 + i}`,
  timestamp: `2024-05-14 14:${(10 + Math.floor(i/3)).toString().padStart(2, '0')}:${(i%60).toString().padStart(2, '0')}`,
  type: i % 4 === 0 ? 'Unauthorized Access' : (i % 3 === 0 ? 'High Density' : 'Perimeter Breach'),
  source: `Sector ${Math.floor(i % 5) + 1} - Cam ${(i % 12) + 1}`,
  severity: i % 4 === 0 ? 'Critical' : (i % 3 === 0 ? 'Warning' : 'Notice'),
  status: i % 7 === 0 ? 'Resolved' : 'Active'
}));

const Alerts = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(mockAlerts.length / itemsPerPage);
  
  const currentAlerts = mockAlerts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getSeverityColor = (sev: string) => {
    switch(sev) {
      case 'Critical': return 'var(--color-alert-accident)';
      case 'Warning': return 'var(--color-alert-amber)';
      default: return 'var(--color-alert-green)';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Global Alert Log</h1>
        <p className="text-secondary">Historical and active system notifications.</p>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Alert ID</th>
                <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Timestamp</th>
                <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Type</th>
                <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Source</th>
                <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Severity</th>
                <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {currentAlerts.map(alert => (
                <tr key={alert.id} style={{ borderBottom: '1px solid var(--color-border)', transition: 'background-color 0.2s', ':hover': { backgroundColor: 'var(--color-bg-primary)' } } as React.CSSProperties}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{alert.id}</td>
                  <td style={{ padding: '1rem' }}>{alert.timestamp}</td>
                  <td style={{ padding: '1rem' }}>{alert.type}</td>
                  <td style={{ padding: '1rem' }}>{alert.source}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      color: getSeverityColor(alert.severity),
                      fontWeight: 'bold',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: getSeverityColor(alert.severity) }}></span>
                      {alert.severity}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`status-tag ${alert.status === 'Active' ? 'status-amber' : 'status-green'}`}>
                      {alert.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
          <span className="text-secondary">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, mockAlerts.length)} of {mockAlerts.length} alerts</span>
          <div className="flex gap-2">
            <button 
              className="btn" 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button 
              className="btn" 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
