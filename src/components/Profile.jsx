import { useState } from 'react';
import { aliasColor, initials, randomAlias } from '../lib/alias.js';
import { getCurrentLocation } from '../lib/geo.js';
import DistanceSlider from './DistanceSlider.jsx';

export default function Profile({ profile, onChange, onResetDeck, onReset }) {
  const [locStatus, setLocStatus] = useState('');

  const refreshLocation = async () => {
    setLocStatus('Finding you…');
    try {
      const location = await getCurrentLocation();
      onChange({ location, locationSource: 'gps' });
      setLocStatus('Location updated');
    } catch {
      setLocStatus("Couldn't get your location. Check your browser's location permission.");
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <h1>You</h1>
      </header>

      <section className="panel center-col">
        <span className="avatar xl" style={{ background: aliasColor(profile.alias) }}>
          {initials(profile.alias)}
        </span>
        <strong className="alias">{profile.alias}</strong>
        <p className="muted small">This is the only name other people see.</p>
        <button className="ghost" onClick={() => onChange({ alias: randomAlias() })}>
          Pick a new name
        </button>
      </section>

      <section className="panel">
        <DistanceSlider value={profile.maxKm} onChange={(maxKm) => onChange({ maxKm })} />
      </section>

      <section className="panel">
        <h2>Location</h2>
        <p className="muted small">
          {profile.locationSource === 'gps'
            ? 'Using your device location. It stays on this device and is never shown to anyone.'
            : 'Using an approximate location. Allow location for accurate distances.'}
        </p>
        <button className="ghost" onClick={refreshLocation}>
          Update my location
        </button>
        {locStatus && <p className="muted small">{locStatus}</p>}
      </section>

      <section className="panel">
        <h2>Deck</h2>
        <button className="ghost" onClick={onResetDeck}>
          Show activities I passed on again
        </button>
      </section>

      <section className="panel">
        <p className="muted small">
          Demo version: sample activities and their replies live in this browser only. Connecting a backend will let
          real people see each other's posts and chat.
        </p>
        <button
          className="danger"
          onClick={() => {
            if (confirm('Delete your posts, chats and settings from this device?')) onReset();
          }}
        >
          Start over
        </button>
      </section>
    </div>
  );
}
