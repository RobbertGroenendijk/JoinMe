import { useState } from 'react';
import { CATEGORIES, categoryOf } from '../data/categories.js';
import { fuzz, formatDistance } from '../lib/geo.js';
import { formatWhen } from '../lib/format.js';
import Icon from './Icon.jsx';

const pad = (n) => String(n).padStart(2, '0');
function defaultWhen() {
  const d = new Date(Date.now() + 86400000);
  d.setHours(18, 0, 0, 0);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function PostActivity({ profile, mine, onPost, onRemove }) {
  const [form, setForm] = useState({ title: '', category: 'sports', description: '', when: defaultWhen(), spots: 2 });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return setError('Add a title of at least 3 characters.');
    if (new Date(form.when) < new Date()) return setError('Pick a time in the future.');
    setError('');
    onPost({
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      when: new Date(form.when).toISOString(),
      spots: Number(form.spots),
      // Stored blurred by a few hundred metres so the exact spot is never known.
      coords: fuzz(profile.location),
    });
    setForm({ title: '', category: form.category, description: '', when: defaultWhen(), spots: 2 });
  };

  return (
    <div className="page">
      <header className="topbar">
        <h1>New activity</h1>
      </header>

      <form className="form" onSubmit={submit}>
        <label className="field">
          <span className="field-label">What do you want to do?</span>
          <input value={form.title} onChange={set('title')} maxLength={60} placeholder="Evening tennis doubles" />
        </label>

        <fieldset className="field">
          <legend className="field-label">Category</legend>
          <div className="cats">
            {Object.entries(CATEGORIES).map(([key, c]) => (
              <button
                type="button"
                key={key}
                className={`cat ${form.category === key ? 'on' : ''}`}
                onClick={() => setForm((f) => ({ ...f, category: key }))}
                aria-pressed={form.category === key}
              >
                <span className="dot" style={{ background: c.color }} aria-hidden />
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="field">
          <span className="field-label">Details</span>
          <textarea
            value={form.description}
            onChange={set('description')}
            rows={3}
            maxLength={280}
            placeholder="Level, what to bring, what it'll be like. Leave out your address."
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field-label">When</span>
            <input type="datetime-local" value={form.when} onChange={set('when')} />
          </label>
          <label className="field narrow">
            <span className="field-label">People</span>
            <input type="number" min="1" max="20" value={form.spots} onChange={set('spots')} />
          </label>
        </div>

        <p className="note muted small">
          <Icon name="lock" size={16} />
          Posted as {profile.alias}. People see roughly how far away it is, never where.
        </p>
        {error && <p className="error">{error}</p>}
        <button className="btn primary" type="submit">
          Post activity
        </button>
      </form>

      <h2 className="section-title">Your activities</h2>
      {mine.length === 0 ? (
        <p className="muted small">Activities you post will show up here.</p>
      ) : (
        <ul className="group list">
          {mine.map((a) => (
            <li key={a.id} className="row-item">
              <span className="swatch" style={{ background: categoryOf(a.category).color }} aria-hidden>
                {categoryOf(a.category).emoji}
              </span>
              <div className="grow">
                <strong className="ellipsis">{a.title}</strong>
                <span className="muted small">{formatWhen(a.when)}</span>
                <span className="muted small">{formatDistance(a.distance)}</span>
              </div>
              <button className="icon-btn" onClick={() => onRemove(a.id)} aria-label={`Remove ${a.title}`}>
                <Icon name="trash" size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
