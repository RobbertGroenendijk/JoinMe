import { useRef, useState } from 'react';
import { categoryOf } from '../data/categories.js';
import { formatDistance } from '../lib/geo.js';
import { formatWhen } from '../lib/format.js';
import { aliasColor, initials } from '../lib/alias.js';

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
    transform = `translate(${dir * 640}px, ${drag.y - 40}px) rotate(${dir * 28}deg)`;
  } else if (isTop) {
    transform = `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x / 16}deg)`;
  } else {
    transform = `translateY(${depth * 12}px) scale(${1 - depth * 0.045})`;
  }

  const lean = leaving ? (leaving === 'right' ? 1 : -1) : drag.x / THRESHOLD;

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
      <div className="card-art" style={{ background: `linear-gradient(135deg, ${cat.from}, ${cat.to})` }}>
        <span className="card-emoji" aria-hidden>
          {cat.emoji}
        </span>
        <span className="chip light">{cat.label}</span>
        <span className="stamp join" style={{ opacity: Math.max(0, Math.min(1, lean)) }}>
          JOIN
        </span>
        <span className="stamp pass" style={{ opacity: Math.max(0, Math.min(1, -lean)) }}>
          PASS
        </span>
      </div>
      <div className="card-body">
        <h2>{activity.title}</h2>
        <ul className="facts">
          <li>📅 {formatWhen(activity.when)}</li>
          <li>📍 {formatDistance(activity.distance)}</li>
          <li>👥 {activity.spots === 1 ? 'Looking for 1 person' : `Up to ${activity.spots} people`}</li>
        </ul>
        <p className="desc">{activity.description}</p>
        <div className="host">
          <span className="avatar" style={{ background: aliasColor(activity.host) }}>
            {initials(activity.host)}
          </span>
          <span>
            Posted by <strong>{activity.host}</strong>
          </span>
        </div>
      </div>
    </article>
  );
}
