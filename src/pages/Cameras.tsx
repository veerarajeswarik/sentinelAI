import { Activity, VideoOff, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';

// Fallback mock data in case API is down, we only define a type
interface Camera {
  id: string;
  zone: string;
  status: string;
  uptime: string;
  count?: number;
  accident?: boolean;
}

const mockCameras: Camera[] = Array.from({ length: 4 }, (_, i) => ({
  id: `CAM-${(i + 1).toString().padStart(2, '0')}`,
  zone: ['North Gate', 'South Plaza', 'East Wing', 'West Corridor'][i % 4],
  status: 'offline',
  uptime: '0h 0m'
}));

const Cameras = () => {
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCameras = async () => {
      try {
        const res = await fetch('http://127.0.0.1:5000/cameras');
        if (res.ok) {
          const data = await res.json();
          setCameras(data);
        } else {
          setCameras(mockCameras);
        }
      } catch (err) {
        setCameras(mockCameras);
      } finally {
        setLoading(false);
      }
    };

    fetchCameras();
    const interval = setInterval(fetchCameras, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Camera Subsystems</h1>
        <p className="text-secondary">Hardware status and feed routing metrics.</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        {cameras.map(cam => (
          <div key={cam.id} className="card" style={{ 
            border: cam.status === 'offline' ? '1px solid var(--color-alert-red)' 
                  : cam.status === 'ACCIDENT' ? '1px solid #ff4444' : undefined 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0', fontFamily: 'monospace', fontSize: '1.25rem' }}>{cam.id}</h3>
                <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>{cam.zone}</p>
              </div>
              {cam.status === 'online' ? (
                <span className="status-tag status-green">Online</span>
              ) : cam.status === 'ACCIDENT' ? (
                <span className="status-tag status-red" style={{ backgroundColor: '#ff000033', color: '#ff4444', border: '1px solid #ff4444' }}>
                  <AlertTriangle size={14} style={{ marginRight: '4px' }} />
                  Accident
                </span>
              ) : cam.status === 'degraded' ? (
                <span className="status-tag status-amber">Degraded</span>
              ) : (
                <span className="status-tag status-red">Offline</span>
              )}
            </div>

            <div style={{ 
              height: '140px', 
              backgroundColor: '#000', 
              borderRadius: 'var(--border-radius-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
              color: 'var(--color-border)',
              overflow: 'hidden',
              position: 'relative'
            }}>
              {(cam.status === 'online' || cam.status === 'ACCIDENT') ? (
                <img 
                  src={`http://127.0.0.1:5000/camera/${cam.id}/stream`} 
                  alt={`Feed from ${cam.id}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<div style="display:flex; justify-content:center; align-items:center; width: 100%; height: 100%;"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-video-off" opacity="0.5"><path d="M10.661 10.661A2.001 2.001 0 0 0 10 12v4a2 2 0 0 0 2 2h4a2 2 0 0 0 1.339-.539"/><path d="m16 8 4-4v16l-4-4"/><path d="M16 8H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/><path d="m2 2 20 20"/></svg></div>';
                  }}
                />
              ) : cam.status === 'offline' ? (
                <VideoOff size={32} />
              ) : (
                <Activity size={32} opacity={0.5} />
              )}
              
              {cam.count !== undefined && (
                <div style={{
                  position: 'absolute', bottom: '8px', right: '8px',
                  backgroundColor: 'rgba(0,0,0,0.7)', padding: '2px 8px',
                  borderRadius: '4px', fontSize: '0.75rem', color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  Crowd: {cam.count}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
              <span>Uptime: {cam.uptime}</span>
              <span>1080p / 60fps</span>
            </div>
          </div>
        ))}
        {cameras.length === 0 && !loading && (
          <div style={{ gridColumn: 'span 4', textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
            No cameras available. Is the backend running?
          </div>
        )}
      </div>
    </div>
  );
};

export default Cameras;
