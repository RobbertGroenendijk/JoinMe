import { useRef, useState } from 'react';
import { categoryOf } from '../data/categories.js';
import { formatDistance } from '../lib/geo.js';
import { formatWhen } from '../lib/format.js';
import { aliasColor, initials } from '../lib/alias.js';
import Icon from './Icon.jsx';

const THRESHOLD = 110;

export default function SwipeCard({ activity, depth, leaving, onDecide }) {
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const start = useRef(null);
  const latest = useRef({ x: 0, y: 0 });
  const isTop = depth === 0;
  const cat = categoryOf(activity.category);

  const onPointerDown = (e) => {
    if (!isTop || leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    latest.current = { x: 0, y: 0 };
    setDrag({ x: 0, y: 0, active: true });
  };

  const onPointerMove = (e) => {
    if (!start.current) return;
    const next = { x: e.clientX - start.current.x, y: e.clientY - start.current.y };
    latest.current = next;
    setDrag({ ...next, active: true });
  };

  const onPointerUp = () => {
    if (!start.current) return;
    start.current = null;
    const { x } = latest.current;
    if (Math.abs(x) > THRESHOLD) onDecide(x > 0 ? 'right' : 'left');
    setDrag({ x: 0, y: 0, active: false });
  };

  let transform;
  if (leaving) {
    const dir = leaving === 'right' ? 1 : -1;
    transform = `translate(${dir * 640}px, ${drag.y - 40}px) rotate(${dir * 24}deg)`;
  } else if (isTop) {
    transform = `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x / 18}deg)`;
  } else {
    transform = `translateY(${depth * 10}px) scale(${1 - depth * 0.04})`;
  }

  const lean = leaving ? (leaving === 'right' ? 1 : -1) : drag.x / THRESHOLD;
  const clamp = (v) => Math.max(0, Math.min(1, v));

  return (
    <article
      className={`card ${drag.active ? 'dragging' : ''}`}
      style={{ transform, zIndex: 10 - depth, opacity: depth > 2 ? 0 : 1 }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      aria-hidden={!isTop}
    >
      <div className="card-hero" style={{ '--cat': cat.color, '--cat-ink': cat.ink }}>
        <span className="card-cat">{cat.label}</span>
        <span className="card-emoji" aria-hidden>
          {cat.emoji}
        </span>
        <h2 className="card-title">{activity.title}</h2>
        <span className="verdict join" style={{ opacity: clamp(lean) }}>
          <Icon name="heart" size={18} filled /> Join
        </span>
        <span className="verdict pass" style={{ opacity: clamp(-lean) }}>
          <Icon name="x" size={18} strokeWidth={2.6} /> Pass
        </span>
      </div>
      <div className="card-body">
        <ul className="facts">
          <li>
            <Icon name="calendar" size={18} />
            {formatWhen(activity.when)}
          </li>
          <li>
            <Icon name="pin" size={18} />
            {formatDistance(activity.distance)}
          </li>
          <li>
            <Icon name="people" size={18} />
            {activity.spots === 1 ? 'Looking for 1 person' : `Up to ${activity.spots} people`}
          </li>
        </ul>
        <p className="desc">{activity.description}</p>
        <div className="host">
          <span className="avatar sm" style={{ background: aliasColor(activity.host) }}>
            {initials(activity.host)}
          </span>
          <span>{activity.host}</span>
        </div>
      </div>
    </article>
  );
}
