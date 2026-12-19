import { useState } from 'react';
import { randomAlias, aliasColor, initials } from '../lib/alias.js';
import { getCurrentLocation } from '../lib/geo.js';
import DistanceSlider from './DistanceSlider.jsx';

// Used only when the person declines location. Distances to sample activities still work
// because those are placed relative to wherever the user is.
const FALLBACK = { lat: 52.37, lng: 4.9 };

export default function Onboarding({ onDone }) {
  const [alias, setAlias] = useState(randomAlias);
  const [maxKm, setMaxKm] = useState(10);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const start = async (useGps) => {
    if (!useGps) return onDone({ alias, maxKm, location: FALLBACK, locationSource: 'approx' });
    setStatus('locating');
    setError('');
    try {
      const location = await getCurrentLocation();
      onDone({ alias, maxKm, location, locationSource: 'gps' });
    } catch {
      setStatus('idle');
      setError("Couldn't get your location. You can allow it in your browser, or continue without it.");
    }
  };

  return (
    <div className="shell onboarding">
      <div className="hero">
        <div className="logo" aria-hidden>
          <span>J</span>
        </div>
        <h1>JoinMe</h1>
        <p className="lead">Swipe through activities near you. Like one and chat with the person who posted it.</p>
      </div>

      <section className="panel">
        <h2>Your anonymous name</h2>
        <p className="muted">Others only ever see this name, never your real one.</p>
        <div className="alias-row">
          <span className="avatar lg" style={{ background: aliasColor(alias) }}>
            {initials(alias)}
          </span>
          <strong className="alias">{alias}</strong>
          <button className="ghost" onClick={() => setAlias(randomAlias())}>
            Shuffle
          </button>
        </div>
      </section>

      <section className="panel">
        <DistanceSlider value={maxKm} onChange={setMaxKm} />
      </section>

      <section className="panel privacy">
        <span aria-hidden>🔒</span>
        <p>
          Your location stays on your device and is only used to work out distances. Others see “About 3 km away”,
          never where you are.
        </p>
      </section>

      {error && <p className="error">{error}</p>}

      <div className="actions">
        <button className="primary" onClick={() => start(true)} disabled={status === 'locating'}>
          {status === 'locating' ? 'Finding you…' : 'Use my location'}
        </button>
        <button className="link" onClick={() => start(false)}>
          Continue without location
        </button>
      </div>
    </div>
  );
}
