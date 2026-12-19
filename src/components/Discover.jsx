import { useEffect, useRef, useState } from 'react';
import SwipeCard from './SwipeCard.jsx';
import DistanceSlider from './DistanceSlider.jsx';

export default function Discover({ deck, maxKm, onSwipe, onMaxKm }) {
  const [leaving, setLeaving] = useState(null); // { id, dir }
  const [showFilter, setShowFilter] = useState(false);
  const busy = useRef(false);

  const decide = (dir) => {
    const top = deck[0];
    if (!top || busy.current) return;
    busy.current = true;
    setLeaving({ id: top.id, dir });
    setTimeout(() => {
      onSwipe(top, dir);
      setLeaving(null);
      busy.current = false;
    }, 260);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select')) return;
      if (e.key === 'ArrowRight') decide('right');
      if (e.key === 'ArrowLeft') decide('left');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const visible = deck.slice(0, 3);

  return (
    <div className="discover">
      <header className="topbar">
        <h1 className="brand">JoinMe</h1>
        <button className="pill" onClick={() => setShowFilter((v) => !v)} aria-expanded={showFilter}>
          📍 Within {maxKm} km
        </button>
      </header>

      {showFilter && (
        <div className="panel filter">
          <DistanceSlider value={maxKm} onChange={onMaxKm} />
        </div>
      )}

      <div className="deck">
        {visible.length === 0 ? (
          <div className="empty">
            <span className="empty-emoji" aria-hidden>
              🧭
            </span>
            <h2>No more activities within {maxKm} km</h2>
            <p className="muted">Try a larger distance, or post your own activity and let others find you.</p>
            {maxKm < 100 && (
              <button className="primary" onClick={() => onMaxKm(Math.min(100, maxKm * 2))}>
                Search up to {Math.min(100, maxKm * 2)} km
              </button>
            )}
          </div>
        ) : (
          visible
            .map((a, i) => (
              <SwipeCard
                key={a.id}
                activity={a}
                depth={leaving && i > 0 ? i - 1 : i}
                leaving={leaving?.id === a.id ? leaving.dir : null}
                onDecide={decide}
              />
            ))
            .reverse()
        )}
      </div>

      {visible.length > 0 && (
        <div className="swipe-buttons">
          <button className="round pass" onClick={() => decide('left')} aria-label="Pass">
            ✕
          </button>
          <button className="round join" onClick={() => decide('right')} aria-label="Join and message the host">
            ♥
          </button>
        </div>
      )}
    </div>
  );
}
