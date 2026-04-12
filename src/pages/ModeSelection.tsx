import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, Blocks } from 'lucide-react';

const ModeSelection = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Operating Mode Selection</h1>
        <p className="text-secondary">Select primary neural processing target for current session.</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', flex: 1 }}>
        <div 
          className="card flex flex-col items-center justify-center gap-6"
          style={{ cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-accent)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
          onClick={() => navigate('/head-count')}
        >
          <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: '50%' }}>
            <Users size={48} color="var(--color-accent)" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Head Count</h2>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Density metrics and individual tracking.</p>
          </div>
        </div>

        <div 
          className="card flex flex-col items-center justify-center gap-6"
          style={{ cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-alert-accident)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
          onClick={() => navigate('/accident')}
        >
          <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: '50%' }}>
            <AlertTriangle size={48} color="var(--color-alert-accident)" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Accident</h2>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Emergency and critical incident detection.</p>
          </div>
        </div>

        <div 
          className="card flex flex-col items-center justify-center gap-6"
          style={{ cursor: 'pointer', transition: 'all 0.2s', border: '2px solid transparent' }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--color-alert-amber)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
          onClick={() => navigate('/both')}
        >
          <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: '50%' }}>
            <Blocks size={48} color="var(--color-alert-amber)" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Both Mode</h2>
            <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Combined monitoring with aggregate data logs.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeSelection;
