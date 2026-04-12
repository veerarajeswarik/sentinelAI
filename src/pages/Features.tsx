import { useNavigate } from 'react-router-dom';
import { Target, Users, AlertTriangle, ShieldCheck } from 'lucide-react';

const Features = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ maxWidth: '1000px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>System Capabilities</h1>
            <p className="text-secondary" style={{ margin: 0 }}>Core technical features of the SentinelAI framework.</p>
          </div>
          <button className="btn" onClick={() => navigate('/')}>Return to Base</button>
        </div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          <div className="card flex items-center gap-4">
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: 'var(--border-radius-base)' }}>
              <Users size={24} color="var(--color-accent)" />
            </div>
            <div>
              <h3>Real-Time Head Count</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Accurate density metrics for public spaces and event venues.</p>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: 'var(--border-radius-base)' }}>
              <AlertTriangle size={24} color="var(--color-alert-accident)" />
            </div>
            <div>
              <h3>Accident Detection</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Automated immediate alerts for traffic accidents or falls.</p>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: 'var(--border-radius-base)' }}>
              <Target size={24} color="var(--color-accent)" />
            </div>
            <div>
              <h3>Object Tracking</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Persistent entity tracking across multiple camera feeds.</p>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div style={{ padding: '1rem', backgroundColor: 'var(--color-bg-primary)', borderRadius: 'var(--border-radius-base)' }}>
              <ShieldCheck size={24} color="var(--color-alert-green)" />
            </div>
            <div>
              <h3>Secure Archive</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem' }}>Encrypted retention of all raw footage and metadata.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
