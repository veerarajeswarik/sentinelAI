import { useNavigate } from 'react-router-dom';
import { Lock, Zap, Clock } from 'lucide-react';

const Benefits = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ maxWidth: '1000px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>Strategic Advantages</h1>
            <p className="text-secondary" style={{ margin: 0 }}>Operational benefits of adopting SentinelAI.</p>
          </div>
          <button className="btn" onClick={() => navigate('/')}>Return to Base</button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="panel flex gap-6 items-center">
            <Lock size={48} color="var(--color-accent)" />
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Government-Grade Security</h2>
              <p className="text-secondary">Conforms to the highest standards of data protection, ensuring all surveillance feeds remain strictly confidential and audit-trailed.</p>
            </div>
          </div>
          <div className="panel flex gap-6 items-center">
            <Zap size={48} color="var(--color-alert-amber)" />
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Force Multiplier</h2>
              <p className="text-secondary">Allows a single operator to effectively monitor hundreds of feeds simultaneously by drawing attention only to critical incidents.</p>
            </div>
          </div>
          <div className="panel flex gap-6 items-center">
            <Clock size={48} color="var(--color-alert-green)" />
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Rapid Response Times</h2>
              <p className="text-secondary">Reduces average incident dispatch times by 84% through automated identification and location tagging.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
