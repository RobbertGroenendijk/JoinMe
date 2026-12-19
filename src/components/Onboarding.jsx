import { useState } from 'react';
import { randomAlias, aliasColor, initials } from '../lib/alias.js';
import { getCurrentLocation } from '../lib/geo.js';
import DistanceSlider from './DistanceSlider.jsx';
import Icon from './Icon.jsx';

// Used only when the person declines location. Distances to sample activities still work
// because those are placed relative to wherever the user is.
const FALLBACK = { lat: 52.37, lng: 4.9 };

export default function Onboarding({ onDone }) {
  const [alias, setAlias] = useState(randomAlias);
  const [maxKm, setMaxKm] = useState(10);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const start = async (useGps) => {
    if (!useGps) return onDone({ alias, maxKm, location: FALLBACK, locationSource: 'approx', theme: 'system' });
    setStatus('locating');
    setError('');
    try {
      const location = await getCurrentLocation();
      onDone({ alias, maxKm, location, locationSource: 'gps', theme: 'system' });
    } catch {
      setStatus('idle');
      setError("Location wasn't shared. Allow it in your browser settings, or continue without it.");
    }
  };

  return (
    <div className="shell onboarding">
      <div className="hero">
        <span className="mark" aria-hidden>
          J
        </span>
        <h1>Find something to do with someone nearby.</h1>
        <p className="lead muted">
          Swipe through plans people near you have posted. Like one, and you can message the person who posted it.
        </p>
      </div>

      <div className="group">
        <div className="row-item">
          <span className="avatar" style={{ background: aliasColor(alias) }}>
            {initials(alias)}
          </span>
          <div className="grow">
            <span className="muted small">Your name in JoinMe</span>
            <strong>{alias}</strong>
          </div>
          <button className="icon-btn" onClick={() => setAlias(randomAlias())} aria-label="Pick another name">
            <Icon name="shuffle" size={20} />
          </button>
        </div>
        <div className="row-item">
          <DistanceSlider value={maxKm} onChange={setMaxKm} />
        </div>
      </div>

      <p className="note muted small">
        <Icon name="lock" size={16} />
        Nobody sees your real name or where you are. Your location stays on this phone and is only used to show
        distances like “About 3 km away”.
      </p>

      {error && <p className="error">{error}</p>}

      <div className="actions">
        <button className="btn primary" onClick={() => start(true)} disabled={status === 'locating'}>
          {status === 'locating' ? 'Finding you…' : 'Use my location'}
        </button>
        <button className="btn plain" onClick={() => start(false)}>
          Continue without location
        </button>
      </div>
    </div>
  );
}
