import { useNavigate } from 'react-router-dom';
import { Shield, Eye, Activity } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{
          fontSize: '4rem',
          fontWeight: '700',
          letterSpacing: '0.1em',
          margin: '0 0 1rem 0',
          color: 'var(--color-text-primary)',
          textShadow: '0 0 20px var(--color-accent), 0 0 40px rgba(58, 95, 205, 0.5)'
        }}>
          SENTINEL<span style={{ color: 'var(--color-accent)' }}>AI</span>
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: 'var(--color-text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 2rem auto',
          lineHeight: '1.6'
        }}>
          Government-grade internal surveillance control. Advanced AI monitoring, real-time threat detection, and comprehensive incident response coordination.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button 
            className="btn btn-primary" 
            style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}
            onClick={() => navigate('/auth')}
          >
            Access Terminal
          </button>
          <button 
            className="btn" 
            style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}
            onClick={() => navigate('/how-it-works')}
          >
            System Operations
          </button>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', maxWidth: '1200px', width: '100%' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
          <Shield size={32} color="var(--color-accent)" />
          <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Secure Infrastructure</h3>
          <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>End-to-end encrypted video streams with rigid access control protocols.</p>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
          <Eye size={32} color="var(--color-accent)" />
          <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Persistent Monitoring</h3>
          <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Continuous surveillance capabilities with automated anomaly detection.</p>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
          <Activity size={32} color="var(--color-accent)" />
          <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Real-time Analytics</h3>
          <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Instant behavioral analysis and crowd density metrics.</p>
        </div>
      </div>
    </div>
  );
};

export default Landing;
