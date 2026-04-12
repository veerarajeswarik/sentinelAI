import { useNavigate } from 'react-router-dom';

const HowItWorks = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ maxWidth: '1000px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>System Operations</h1>
            <p className="text-secondary" style={{ margin: 0 }}>Standard operating procedures for SentinelAI framework.</p>
          </div>
          <button className="btn" onClick={() => navigate('/')}>Return to Base</button>
        </div>

        {/* 2-column grid, no scroll if it fits, uniform cards */}
        <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          <div className="card" style={{ height: '100%', minHeight: '200px' }}>
            <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '1rem' }}>01</div>
            <h3>Acquisition Phase</h3>
            <p className="text-secondary" style={{ marginTop: '0.5rem' }}>
              Multi-band IP cameras stream encrypted feeds directly into the primary aggregation servers. Dedicated connections ensure zero latency.
            </p>
          </div>
          <div className="card" style={{ height: '100%', minHeight: '200px' }}>
            <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '1rem' }}>02</div>
            <h3>Neural Processing</h3>
            <p className="text-secondary" style={{ marginTop: '0.5rem' }}>
              Sub-systems analyze frame data iteratively to detect individuals (Head Count), irregular patterns, or immediate emergencies (Accident).
            </p>
          </div>
          <div className="card" style={{ height: '100%', minHeight: '200px' }}>
            <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '1rem' }}>03</div>
            <h3>Classification</h3>
            <p className="text-secondary" style={{ marginTop: '0.5rem' }}>
              Incidents are categorised by severity level: Alpha (Green), Beta (Amber), Delta (Red), and Sigma (Critical/Accident).
            </p>
          </div>
          <div className="card" style={{ height: '100%', minHeight: '200px' }}>
            <div style={{ color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '1rem' }}>04</div>
            <h3>Action Protocols</h3>
            <p className="text-secondary" style={{ marginTop: '0.5rem' }}>
              Alerts are dispatched to connected operator dashboards instantly. Operators can dispatch units or dismiss false positives.
            </p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '3rem' }}>
           <button className="btn" onClick={() => navigate('/features')}>View Capabilities</button>
           <button className="btn" onClick={() => navigate('/benefits')}>View Strategic Advantages</button>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
