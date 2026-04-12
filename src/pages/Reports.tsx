import { Download, Filter } from 'lucide-react';

const mockReports = [
  { id: 'REP-2024-45', name: 'Daily Density Aggregate - North Zone', date: '2024-05-14', size: '2.4 MB' },
  { id: 'REP-2024-44', name: 'Incident Summary Alpha', date: '2024-05-13', size: '1.1 MB' },
  { id: 'REP-2024-43', name: 'Weekly System Audit', date: '2024-05-10', size: '8.7 MB' },
  { id: 'REP-2024-42', name: 'Camera Defect Report', date: '2024-05-09', size: '0.4 MB' },
  { id: 'REP-2024-41', name: 'Daily Density Aggregate - South Zone', date: '2024-05-08', size: '2.2 MB' },
];

const Reports = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Intelligence Reports</h1>
          <p className="text-secondary">Exportable data archives and system summaries.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn"><Filter size={16} style={{ marginRight: '0.5rem' }} /> Filter</button>
          <button className="btn btn-primary"><Download size={16} style={{ marginRight: '0.5rem' }} /> Generate New Report</button>
        </div>
      </div>

      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Report ID</th>
              <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Report Name</th>
              <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>Generated Date</th>
              <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>File Size</th>
              <th style={{ padding: '1rem', color: 'var(--color-text-secondary)', fontWeight: '500', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {mockReports.map(report => (
              <tr key={report.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{report.id}</td>
                <td style={{ padding: '1rem', fontWeight: '500' }}>{report.name}</td>
                <td style={{ padding: '1rem', color: 'var(--color-text-secondary)' }}>{report.date}</td>
                <td style={{ padding: '1rem', color: 'var(--color-text-secondary)' }}>{report.size}</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button className="btn">Download .PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
