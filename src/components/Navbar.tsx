import { NavLink, useNavigate } from 'react-router-dom';
import { Shield, ShieldAlert, Video, FileText, User, LogOut, UploadCloud } from 'lucide-react';
import { useCameras } from '../context/CameraContext';
import { useRef } from 'react';

const Navbar = () => {
  const navigate = useNavigate();
  const { addFeeds, feeds } = useCameras();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogout = () => {
    navigate('/auth');
  };

  const navItems = [
    { name: 'Dashboard', path: '/mode-selection', icon: <Shield size={18} /> },
    { name: 'Alerts', path: '/alerts', icon: <ShieldAlert size={18} /> },
    { name: 'Cameras', path: '/cameras', icon: <Video size={18} /> },
    { name: 'Reports', path: '/reports', icon: <FileText size={18} /> },
    { name: 'Profile', path: '/profile', icon: <User size={18} /> },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFeeds(e.target.files);
    }
  };

  return (
    <header style={{
      backgroundColor: 'var(--color-bg-secondary)',
      borderBottom: '1px solid var(--color-border)',
      padding: '0 2rem',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div 
          onClick={() => navigate('/')}
          style={{ 
            fontSize: '1.25rem', 
            fontWeight: '700', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--color-text-primary)'
          }}
        >
          <div style={{ 
            width: '24px', 
            height: '24px', 
            borderRadius: '4px', 
            backgroundColor: 'var(--color-accent)',
            boxShadow: '0 0 10px var(--color-accent)'
          }}></div>
          SENTINEL<span style={{ color: 'var(--color-accent)' }}>AI</span>
        </div>

        <nav style={{ display: 'flex', gap: '0.5rem' }}>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--border-radius-base)',
                color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                backgroundColor: isActive ? 'var(--color-bg-card)' : 'transparent',
                fontWeight: isActive ? '600' : '500',
                transition: 'all 0.2s',
                textDecoration: 'none'
              })}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input 
          type="file" 
          accept="video/*" 
          multiple 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange} 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="btn"
          style={{ gap: '0.5rem', borderColor: feeds.length > 0 ? 'var(--color-alert-green)' : 'var(--color-border)' }}
        >
          <UploadCloud size={16} />
          {feeds.length > 0 ? `${feeds.length} Connected` : 'Connect Feeds'}
        </button>

        <button 
          onClick={handleLogout}
          className="btn"
          style={{ gap: '0.5rem' }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
