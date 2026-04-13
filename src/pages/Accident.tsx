import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, AlertOctagon } from 'lucide-react';
import { useCameras } from '../context/CameraContext';

const Accident = () => {
  const { feeds } = useCameras();
  const [currentCamIndex, setCurrentCamIndex] = useState(0);
  const [flash, setFlash] = useState(false);
  const [accidentDetected, setAccidentDetected] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const hasFeeds = feeds.length > 0;
  
  const availableCameras = hasFeeds ? feeds.map(f => ({
    id: f.id,
    location: f.name,
    status: accidentDetected ? 'Accident Detected' : 'Monitoring',
    hasIncident: accidentDetected,
    isReal: true,
    url: f.url
  })) : [
    { id: 'CAM-11', location: 'Highway 9 North', status: 'Clear', hasIncident: false, isReal: false, url: '' },
    { id: 'CAM-12', location: 'Intersection 4', status: 'Accident Detected', hasIncident: true, isReal: false, url: '' },
  ];

  const handlePrev = () => {
    setCurrentCamIndex(prev => (prev === 0 ? availableCameras.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentCamIndex(prev => (prev === availableCameras.length - 1 ? 0 : prev + 1));
  };

  const currentCam = availableCameras[currentCamIndex] || availableCameras[0];

  // Fetch accident detection from backend
  useEffect(() => {
    if (!currentCam.isReal) return;
    
    const fetchAccidentStatus = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/cameras/${currentCam.id}/accident`);
        if (response.ok) {
          const data = await response.json();
          if (data.accident && !accidentDetected) {
            setAccidentDetected(true);
            // Play alert sound
            if (audioRef.current) {
              audioRef.current.play().catch(e => console.error('Audio play failed:', e));
            }
          } else if (!data.accident) {
            setAccidentDetected(false);
          }
        }
      } catch (error) {
        console.error('Failed to fetch accident status:', error);
      }
    };

    fetchAccidentStatus();
    const interval = setInterval(fetchAccidentStatus, 1000);

    return () => clearInterval(interval);
  }, [currentCam.isReal, currentCam.id, accidentDetected]);

  // Flashing effect for emergency
  useEffect(() => {
    let flashInterval: ReturnType<typeof setInterval>;
    if (currentCam.hasIncident) {
      flashInterval = setInterval(() => {
        setFlash(prev => !prev);
      }, 500);
    } else {
      setFlash(false);
    }
    return () => clearInterval(flashInterval);
  }, [currentCam.hasIncident]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>
      {currentCam.hasIncident && (
        <div style={{ 
          backgroundColor: flash ? 'var(--color-alert-accident)' : 'var(--color-alert-red)',
          color: '#fff',
          padding: '1rem',
          borderRadius: 'var(--border-radius-base)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          fontWeight: 'bold',
          transition: 'background-color 0.2s'
        }}>
          <AlertOctagon size={24} />
          CRITICAL INCIDENT DETECTED ON ONSCREEN FEED
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Accident Monitoring</h1>
          <p className="text-secondary" style={{ margin: 0 }}>Emergency response subsystem</p>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 1fr)', gap: '1.5rem', flex: 1 }}>
        {/* Main Camera View */}
        <div className="card flex flex-col" style={{ padding: '0', overflow: 'hidden', height: '600px' }}>
          <div style={{ 
            backgroundColor: '#000', 
            flex: 1, 
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: currentCam.hasIncident ? '4px solid var(--color-alert-accident)' : 'none'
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
              <p style={{ color: 'var(--color-border)', fontSize: '2rem', fontFamily: 'monospace' }}>NO SIGNAL / SIMULATED FEED</p>
            )}

            <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', gap: '0.5rem' }}>
              <span className="status-tag" style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid var(--color-border)' }}>
                {currentCam.id}
              </span>
            </div>
            
            {currentCam.hasIncident && (
              <div style={{ border: '2px dashed var(--color-alert-accident)', width: '200px', height: '120px', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', animation: 'zoomInOut 2s infinite' }}>
                <span style={{ backgroundColor: 'var(--color-alert-accident)', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', padding: '2px 8px', marginTop: '-10px' }}>COLLISION PREDICTION 98%</span>
              </div>
            )}
          </div>
          
          <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: 0 }}>{currentCam.location}</h3>
              <p className={currentCam.hasIncident ? 'text-secondary' : 'text-secondary'} style={{ fontSize: '0.875rem', margin: 0, color: currentCam.hasIncident ? 'var(--color-alert-accident)' : undefined }}>
                {currentCam.status}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="btn" onClick={handlePrev}><ChevronLeft size={16} /> Prev</button>
              <button className="btn" onClick={handleNext}>Next <ChevronRight size={16} /></button>
              {currentCam.hasIncident && (
                <button className="btn" style={{ backgroundColor: 'var(--color-alert-amber)', color: '#000', borderColor: 'var(--color-alert-amber)' }} onClick={() => setSimulateAccident(false)}>
                  Dispatch Unit (Dismiss)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes zoomInOut {
          0% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.05); }
          100% { transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Accident;
