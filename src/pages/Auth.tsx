import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app we'd authenticate here.
    // SentinelAI requirement: redirect to mode selection.
    navigate('/mode-selection');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>
            Officer {isLogin ? 'Authentication' : 'Registration'}
          </h2>
          <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
            {isLogin ? 'Enter credentials to access terminal.' : 'Register new clearance ID.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Clearance ID</label>
            <input 
              type="text" 
              required
              placeholder="e.g. OP-8472"
              style={{
                width: '100%',
                backgroundColor: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-primary)',
                padding: '0.75rem',
                borderRadius: 'var(--border-radius-base)',
                fontFamily: 'inherit'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Passcode</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              style={{
                width: '100%',
                backgroundColor: 'var(--color-bg-primary)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-primary)',
                padding: '0.75rem',
                borderRadius: 'var(--border-radius-base)',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ marginTop: '1rem', padding: '0.75rem' }}
          >
            {isLogin ? 'Authorize Access' : 'Request Clearance'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              fontSize: '0.875rem',
              textDecoration: 'underline'
            }}
          >
            {isLogin ? 'Need clearance? Register.' : 'Have clearance? Authenticate.'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
