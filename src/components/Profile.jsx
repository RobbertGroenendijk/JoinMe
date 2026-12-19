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

export default function Profile({ profile, onChange, onResetDeck, onReset, dev }) {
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

      <h2 className="section-title">Developer</h2>
      <div className="group">
        <label className="row-item switch-row">
          <div className="grow">
            <span>Developer mode</span>
            <span className="muted small">The deck starts over when you reach the end, and test tools appear below.</span>
          </div>
          <input
            type="checkbox"
            role="switch"
            className="switch"
            checked={!!profile.devMode}
            onChange={(e) => onChange({ devMode: e.target.checked })}
          />
        </label>
        {profile.devMode && (
          <>
            <div className="row-item dev-stats">
              <span>
                <strong>{dev.stats.inDeck}</strong>
                <span className="muted small">left in deck</span>
              </span>
              <span>
                <strong>{dev.stats.inRange}</strong>
                <span className="muted small">within {profile.maxKm} km</span>
              </span>
              <span>
                <strong>{dev.stats.activities}</strong>
                <span className="muted small">activities</span>
              </span>
              <span>
                <strong>{dev.stats.chats}</strong>
                <span className="muted small">chats</span>
              </span>
            </div>
            <button className="row-item action" onClick={dev.restartDeck}>
              <Icon name="shuffle" size={20} />
              <span className="grow">Start the deck over</span>
            </button>
            <button className="row-item action" onClick={dev.addActivities}>
              <Icon name="plus" size={20} />
              <span className="grow">Add 10 activities nearby</span>
            </button>
            <button className="row-item action" onClick={dev.resetSamples}>
              <Icon name="calendar" size={20} />
              <div className="grow">
                <span>Reset sample activities</span>
                <span className="muted small">Back to the original 16, with dates in the coming week</span>
              </div>
            </button>
            <button className="row-item action" onClick={dev.clearChats}>
              <Icon name="chat" size={20} />
              <span className="grow">Clear all chats</span>
            </button>
          </>
        )}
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
