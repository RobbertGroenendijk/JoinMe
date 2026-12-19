import { useState } from 'react';
import { aliasColor, initials, randomAlias } from '../lib/alias.js';
import { getCurrentLocation } from '../lib/geo.js';
import DistanceSlider from './DistanceSlider.jsx';
import Icon from './Icon.jsx';

const THEMES = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

export default function Profile({ profile, onChange, onResetDeck, onReset }) {
  const [locStatus, setLocStatus] = useState('');

  const refreshLocation = async () => {
    setLocStatus('Finding you…');
    try {
      const location = await getCurrentLocation();
      onChange({ location, locationSource: 'gps' });
      setLocStatus('Location updated.');
    } catch {
      setLocStatus("Location wasn't shared. Allow it in your browser settings and try again.");
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <h1>You</h1>
      </header>

      <div className="me">
        <span className="avatar xl" style={{ background: aliasColor(profile.alias) }}>
          {initials(profile.alias)}
        </span>
        <div className="grow">
          <strong className="me-name">{profile.alias}</strong>
          <span className="muted small">The only name other people see</span>
        </div>
        <button className="icon-btn" onClick={() => onChange({ alias: randomAlias() })} aria-label="Pick another name">
          <Icon name="shuffle" size={20} />
        </button>
      </div>

      <h2 className="section-title">Appearance</h2>
      <div className="segmented" role="radiogroup" aria-label="Appearance">
        {THEMES.map((t) => (
          <button
            key={t.id}
            role="radio"
            aria-checked={(profile.theme || 'system') === t.id}
            className={(profile.theme || 'system') === t.id ? 'on' : ''}
            onClick={() => onChange({ theme: t.id })}
          >
            {t.label}
          </button>
        ))}
      </div>

      <h2 className="section-title">Discovery</h2>
      <div className="group">
        <div className="row-item">
          <DistanceSlider value={profile.maxKm} onChange={(maxKm) => onChange({ maxKm })} />
        </div>
        <button className="row-item action" onClick={refreshLocation}>
          <Icon name="pin" size={20} />
          <div className="grow">
            <span>Update my location</span>
            <span className="muted small">
              {locStatus ||
                (profile.locationSource === 'gps'
                  ? 'Using this phone’s location. It never leaves the device.'
                  : 'Using an approximate location, so distances may be off.')}
            </span>
          </div>
        </button>
        <button className="row-item action" onClick={onResetDeck}>
          <Icon name="shuffle" size={20} />
          <span className="grow">Show activities I passed on</span>
        </button>
      </div>

      <h2 className="section-title">This device</h2>
      <div className="group">
        <p className="row-item muted small">
          This is a demo. Sample activities and replies, and everything you post, are stored in this browser only.
        </p>
        <button
          className="row-item action danger"
          onClick={() => {
            if (confirm('Delete your posts, chats and settings from this device?')) onReset();
          }}
        >
          <Icon name="trash" size={20} />
          <span className="grow">Delete my data and start over</span>
        </button>
      </div>
    </div>
  );
}
