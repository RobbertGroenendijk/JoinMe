import { useState } from 'react';
import { CATEGORIES, categoryOf } from '../data/categories.js';
import { fuzz, formatDistance } from '../lib/geo.js';
import { formatWhen } from '../lib/format.js';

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
    if (form.title.trim().length < 3) return setError('Give your activity a short title.');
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
        <h1>Post an activity</h1>
      </header>

      <form className="panel form" onSubmit={submit}>
        <label>
          What do you want to do?
          <input value={form.title} onChange={set('title')} maxLength={60} placeholder="e.g. Evening tennis doubles" />
        </label>

        <fieldset>
          <legend>Category</legend>
          <div className="cats">
            {Object.entries(CATEGORIES).map(([key, c]) => (
              <button
                type="button"
                key={key}
                className={`cat ${form.category === key ? 'on' : ''}`}
                onClick={() => setForm((f) => ({ ...f, category: key }))}
                aria-pressed={form.category === key}
              >
                <span aria-hidden>{c.emoji}</span> {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        <label>
          Details
          <textarea
            value={form.description}
            onChange={set('description')}
            rows={3}
            maxLength={280}
            placeholder="Level, what to bring, the vibe… Don't include your address."
          />
        </label>

        <div className="row">
          <label>
            When
            <input type="datetime-local" value={form.when} onChange={set('when')} />
          </label>
          <label className="narrow">
            People
            <input type="number" min="1" max="20" value={form.spots} onChange={set('spots')} />
          </label>
        </div>

        <p className="muted small">
          🔒 Your post shows as {profile.alias}. Others only see a rough distance, never where you are.
        </p>
        {error && <p className="error">{error}</p>}
        <button className="primary" type="submit">
          Post activity
        </button>
      </form>

      <h2 className="section-title">Your activities</h2>
      {mine.length === 0 ? (
        <p className="muted center">Nothing posted yet.</p>
      ) : (
        <ul className="list">
          {mine.map((a) => (
            <li key={a.id} className="list-item">
              <span className="list-emoji" aria-hidden>
                {categoryOf(a.category).emoji}
              </span>
              <div className="grow">
                <strong>{a.title}</strong>
                <span className="muted small">
                  {formatWhen(a.when)} · {formatDistance(a.distance)}
                </span>
              </div>
              <button className="ghost small" onClick={() => onRemove(a.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
