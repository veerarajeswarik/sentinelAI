import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Activity, Users } from 'lucide-react';
import { useCameras } from '../context/CameraContext';

const HeadCount = () => {
  const { feeds } = useCameras();
  const [currentCamIndex, setCurrentCamIndex] = useState(0);
  
  // Simulate active counting for real feeds
  const [activeCount, setActiveCount] = useState(0);

  // If we have feeds, use them, otherwise use mock structure
  const hasFeeds = feeds.length > 0;
  
  // Dynamically generated camera metadata based on uploaded feeds, or fallbacks
  const availableCameras = hasFeeds ? feeds.map(f => ({
    id: f.id,
    location: f.name,
    status: 'Tracking Active',
    isReal: true,
    url: f.url
  })) : [
    { id: 'CAM-01', location: 'Main Concourse', status: 'Offline', isReal: false, url: '' },
    { id: 'CAM-02', location: 'North Terminal', status: 'Offline', isReal: false, url: '' }
  ];

  const handlePrev = () => {
    setCurrentCamIndex(prev => (prev === 0 ? availableCameras.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentCamIndex(prev => (prev === availableCameras.length - 1 ? 0 : prev + 1));
  };

  const currentCam = availableCameras[currentCamIndex] || availableCameras[0];

  // Fetch real head count from backend
  useEffect(() => {
    if (!currentCam.isReal) {
      setActiveCount(0);
      return;
    }

    const fetchHeadCount = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/cameras/${currentCam.id}/count`);
        if (response.ok) {
          const data = await response.json();
          setActiveCount(data.count || 0);
        }
      } catch (error) {
        console.error('Failed to fetch head count:', error);
      }
    };

    fetchHeadCount();
    const interval = setInterval(fetchHeadCount, 1000);

    return () => clearInterval(interval);
  }, [currentCam]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Head Count Analytics</h1>
          <p className="text-secondary" style={{ margin: 0 }}>Live density processing</p>
        </div>
        <div className="card flex items-center gap-4" style={{ padding: '0.5rem 1rem' }}>
          <Activity size={20} color={hasFeeds ? "var(--color-alert-green)" : "var(--color-text-secondary)"} />
          <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>
            {hasFeeds ? 'SYSTEM ACTIVE' : 'NO FEEDS CONNECTED'}
          </span>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '3fr 1fr', gap: '1.5rem', flex: 1 }}>
        {/* Main Camera View */}
        <div className="card flex flex-col" style={{ padding: '0', overflow: 'hidden' }}>
          <div style={{ 
            backgroundColor: '#000', 
            flex: 1, 
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {currentCam.isReal ? (
              <video 
                src={currentCam.url} 
                autoPlay 
                loop 
                muted 
                style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
              />
            ) : (
              <p style={{ color: 'var(--color-border)', fontSize: '2rem', fontFamily: 'monospace' }}>
                NO SIGNAL / WAITING FOR UPLINK
              </p>
            )}

            <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', gap: '0.5rem' }}>
              <span className="status-tag" style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid var(--color-border)' }}>
                {currentCam.id}
              </span>
              {currentCam.isReal && (
                <span className="status-tag" style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid var(--color-border)' }}>
                  REC <span style={{ display: 'inline-block', width: '8px', height: '8px', backgroundColor: 'var(--color-alert-red)', borderRadius: '50%', marginLeft: '4px', animation: 'blink 1s infinite' }}></span>
                </span>
              )}
            </div>
            
            {/* Simulated bounding boxes for headcount if tracking */}
            {currentCam.isReal && activeCount > 0 && (
              <>
                <div style={{ border: '2px solid var(--color-accent)', width: '60px', height: '120px', position: 'absolute', top: '40%', left: '30%', transition: 'all 2s ease' }}></div>
                {activeCount > 5 && (
                  <div style={{ border: '2px solid var(--color-accent)', width: '50px', height: '110px', position: 'absolute', top: '45%', left: '60%', transition: 'all 2s ease' }}></div>
                )}
              </>
            )}
          </div>
          
          <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '300px' }}>{currentCam.location}</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>{currentCam.status}</p>
            </div>
            <div className="flex gap-2">
              <button className="btn" onClick={handlePrev}><ChevronLeft size={16} /> Prev</button>
              <button className="btn" onClick={handleNext}>Next <ChevronRight size={16} /></button>
            </div>
          </div>
        </div>

        {/* Analytics Sidebar */}
        <div className="flex flex-col gap-4">
          <div className="card text-center flex flex-col items-center justify-center gap-2" style={{ flex: 1 }}>
            <Users size={32} color={hasFeeds ? "var(--color-accent)" : "var(--color-text-secondary)"} />
            <h2 style={{ fontSize: '3rem', margin: 0 }}>{activeCount}</h2>
            <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Current Target Count</p>
          </div>
          
          <div className="card flex flex-col gap-4" style={{ flex: 2, overflowY: 'auto' }}>
            <h3 style={{ fontSize: '1rem', margin: 0, borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Active Links</h3>
            {availableCameras.map((cam, idx) => (
              <div key={idx} className="flex justify-between items-center" style={{ padding: '0.5rem 0', borderBottom: idx !== availableCameras.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                <div style={{ fontSize: '0.875rem', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '120px' }}>
                  <div style={{ fontWeight: '500' }}>{cam.id}</div>
                </div>
                <span className={cam.isReal ? 'status-tag status-green' : 'status-tag status-amber'}>
                  {cam.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default HeadCount;
