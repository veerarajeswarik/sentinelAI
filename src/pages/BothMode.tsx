import { useState } from 'react';
import { useCameras } from '../context/CameraContext';

const mockLogs = Array.from({ length: 25 }, (_, i) => ({
  id: `LOG-${1000 + i}`,
  time: `14:${(10 + i).toString().padStart(2, '0')}:22`,
  type: i % 5 === 0 ? 'Accident' : 'Density Alert',
  camera: `CAM-${(i % 12) + 1}`,
  severity: i % 5 === 0 ? 'Sigma' : (i % 3 === 0 ? 'Delta' : 'Beta')
}));

const fallbackTiles = [
  { id: 'CAM-01', state: 'normal' },
  { id: 'CAM-02', state: 'warning' },
  { id: 'CAM-03', state: 'normal' },
  { id: 'CAM-04', state: 'critical' },
  { id: 'CAM-05', state: 'normal' },
  { id: 'CAM-06', state: 'normal' },
  { id: 'CAM-07', state: 'warning' },
  { id: 'CAM-08', state: 'normal' },
];

const BothMode = () => {
  const { feeds } = useCameras();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(mockLogs.length / itemsPerPage);
  
  const currentLogs = mockLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStateColor = (state: string) => {
    if (state === 'critical') return 'var(--color-alert-accident)';
    if (state === 'warning') return 'var(--color-alert-amber)';
    return 'var(--color-border)';
  };

  // Setup the 8-grid tiles blending dummy logic and real connected grids
  const matrixFeeds = Array.from({ length: 8 }, (_, i) => {
    if (i < feeds.length) {
      return { id: feeds[i].id, url: feeds[i].url, state: 'normal', isReal: true };
    }
    return { ...fallbackTiles[i], url: '', isReal: false };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Combined Monitoring</h1>
        <p className="text-secondary" style={{ margin: 0 }}>Global overview across all subsystems</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem', flex: 1 }}>
        {/* Camera Grid Tiles */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ margin: 0 }}>Active Feeds Matrix</h3>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', flex: 1 }}>
            {matrixFeeds.map((tile, idx) => (
              <div key={idx} style={{
                backgroundColor: '#000',
                border: `2px solid ${getStateColor(tile.state)}`,
                borderRadius: 'var(--border-radius-base)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '150px',
                overflow: 'hidden'
              }}>
                {tile.isReal ? (
                  <video 
                    src={tile.url} 
                    autoPlay 
                    loop 
                    muted 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
                  />
                ) : (
                  <span className="text-secondary" style={{ fontSize: '0.875rem' }}>SIG LOST</span>
                )}
                
                <span style={{ 
                  position: 'absolute', top: '0.5rem', left: '0.5rem', 
                  backgroundColor: 'rgba(0,0,0,0.7)', padding: '2px 4px', 
                  fontSize: '0.75rem', color: '#fff' 
                }}>
                  {tile.id}
                </span>
                {tile.isReal && (
                  <span style={{ 
                    position: 'absolute', top: '0.5rem', right: '0.5rem', 
                    width: '6px', height: '6px', backgroundColor: 'var(--color-alert-red)', borderRadius: '50%'
                  }}></span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Alert Log */}
        <div className="card flex flex-col gap-4">
          <h3 style={{ margin: 0 }}>Incident Log</h3>
          
          <div className="flex flex-col gap-2" style={{ flex: 1 }}>
            {currentLogs.map(log => (
              <div key={log.id} style={{ 
                padding: '0.75rem', 
                backgroundColor: 'var(--color-bg-primary)', 
                borderLeft: `3px solid ${log.severity === 'Sigma' ? 'var(--color-alert-accident)' : log.severity === 'Delta' ? 'var(--color-alert-red)' : 'var(--color-alert-amber)'}`,
                borderRadius: '0 4px 4px 0',
                fontSize: '0.875rem'
              }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 'bold' }}>{log.type}</span>
                  <span className="text-secondary" style={{ fontSize: '0.75rem' }}>{log.time}</span>
                </div>
                <div className="flex justify-between items-center text-secondary">
                  <span>{log.camera}</span>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>{log.severity}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-secondary" style={{ fontSize: '0.875rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <span>Page {currentPage} of {totalPages}</span>
            <div className="flex gap-2">
              <button 
                className="btn" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>
              <button 
                className="btn" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BothMode;
