import { User, Shield, Key, Bell, Save } from 'lucide-react';

const Profile = () => {
  return (
    <div style={{ display: 'flex', gap: '2rem', height: '100%' }}>
      {/* Sidebar Info */}
      <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="card flex flex-col items-center text-center">
          <div style={{ 
            width: '100px', height: '100px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--color-bg-primary)',
            border: '2px solid var(--color-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <User size={48} color="var(--color-accent)" />
          </div>
          <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.25rem 0' }}>John Vance</h2>
          <p className="text-secondary" style={{ fontSize: '0.875rem', margin: '0 0 1rem 0' }}>Senior Dispatch Officer</p>
          <span className="status-tag status-green">Active Clearance: Lvl 4</span>
        </div>

        <div className="card flex flex-col gap-4">
          <h3 style={{ fontSize: '1rem', margin: 0, borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>Clearance Data</h3>
          <div className="flex justify-between" style={{ fontSize: '0.875rem' }}>
            <span className="text-secondary">Officer ID</span>
            <span>OP-8472</span>
          </div>
          <div className="flex justify-between" style={{ fontSize: '0.875rem' }}>
            <span className="text-secondary">Department</span>
            <span>Metro Surveillance Unit</span>
          </div>
          <div className="flex justify-between" style={{ fontSize: '0.875rem' }}>
            <span className="text-secondary">Last Authenticated</span>
            <span>08:00 AM Today</span>
          </div>
        </div>
      </div>

      {/* Main Settings Panel */}
      <div className="flex flex-col gap-1.5" style={{ flex: 1 }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Officer Profile & Settings</h1>
          <p className="text-secondary">Manage personal preferences and system configurations.</p>
        </div>

        <div className="card flex flex-col gap-6">
          <div className="flex items-center gap-4" style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
            <Shield size={24} color="var(--color-accent)" />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.125rem', margin: '0 0 0.25rem 0' }}>Security Protocols</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Two-factor authentication and session timeouts.</p>
            </div>
            <button className="btn">Configure</button>
          </div>

          <div className="flex items-center gap-4" style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
            <Bell size={24} color="var(--color-accent)" />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.125rem', margin: '0 0 0.25rem 0' }}>Notification Delivery</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Configure push and audio alerts for incidents.</p>
            </div>
            <button className="btn">Configure</button>
          </div>
          
          <div className="flex items-center gap-4">
            <Key size={24} color="var(--color-accent)" />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.125rem', margin: '0 0 0.25rem 0' }}>Access Rotation</h3>
              <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Renew cryptographic keys for terminal access.</p>
            </div>
            <button className="btn text-secondary">Renew Keys</button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button className="btn btn-primary"><Save size={16} style={{ marginRight: '0.5rem' }} /> Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
