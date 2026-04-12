import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Features from './pages/Features';
import HowItWorks from './pages/HowItWorks';
import Benefits from './pages/Benefits';
import Auth from './pages/Auth';
import ModeSelection from './pages/ModeSelection';
import HeadCount from './pages/HeadCount';
import Accident from './pages/Accident';
import BothMode from './pages/BothMode';
import Alerts from './pages/Alerts';
import Cameras from './pages/Cameras';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import { CameraProvider } from './context/CameraContext';

function App() {
  return (
    <CameraProvider>
      <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/features" element={<Features />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/benefits" element={<Benefits />} />
      <Route path="/auth" element={<Auth />} />
      
      {/* Dashboard Routes wrapped in Layout */}
      <Route element={<Layout />}>
        <Route path="/mode-selection" element={<ModeSelection />} />
        <Route path="/head-count" element={<HeadCount />} />
        <Route path="/accident" element={<Accident />} />
        <Route path="/both" element={<BothMode />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/cameras" element={<Cameras />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
    </CameraProvider>
  );
}

export default App;
