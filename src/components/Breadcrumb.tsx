import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Breadcrumb = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Simple breadcrumb generation based on path
  const generateBreadcrumbText = () => {
    const path = location.pathname;
    
    // Base Dashboard
    let text = 'Dashboard';
    
    if (path === '/head-count') text += ' > Head Count';
    else if (path === '/accident') text += ' > Accident';
    else if (path === '/both') text += ' > Combined Monitoring';
    else if (path === '/alerts') text += ' > Alerts';
    else if (path === '/cameras') text += ' > Cameras';
    else if (path === '/reports') text += ' > Reports';
    else if (path === '/profile') text += ' > Profile';
    else if (path === '/mode-selection') text += ' > Mode Selection';

    return text;
  };

  return (
    <div style={{
      padding: '0.75rem 2rem',
      borderBottom: '1px solid var(--color-border)',
      backgroundColor: 'var(--color-bg-primary)',
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      fontSize: '0.875rem'
    }}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button 
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--color-border)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <ChevronLeft size={18} />
        </button>
        <button 
          onClick={() => navigate(1)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '4px'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--color-border)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div style={{ color: 'var(--color-text-secondary)', fontWeight: '500' }}>
        {generateBreadcrumbText()}
      </div>
    </div>
  );
};

export default Breadcrumb;
