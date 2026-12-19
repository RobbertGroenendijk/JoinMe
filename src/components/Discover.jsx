import { useEffect, useRef, useState } from 'react';
import SwipeCard from './SwipeCard.jsx';
import DistanceSlider from './DistanceSlider.jsx';
import Icon from './Icon.jsx';

export default function Discover({ deck, maxKm, devMode, onRestart, onSwipe, onMaxKm }) {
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
        <div className="brand-row">
          <h1 className="wordmark">JoinMe</h1>
          {devMode && (
            <span className="dev-tag" title="Developer mode is on">
              Dev <span className="dev-count">{deck.length} left</span>
            </span>
          )}
        </div>
        <button
          className={`chip-btn ${showFilter ? 'on' : ''}`}
          onClick={() => setShowFilter((v) => !v)}
          aria-expanded={showFilter}
          aria-label={`Distance: within ${maxKm} km`}
        >
          <Icon name="sliders" size={18} />
          {maxKm} km
        </button>
      </header>

      {showFilter && (
        <div className="group filter">
          <DistanceSlider value={maxKm} onChange={onMaxKm} />
        </div>
      )}

      <div className="deck">
        {visible.length === 0 ? (
          <div className="empty">
            <h2>Nothing else within {maxKm} km</h2>
            <p className="muted">Widen your distance, or post something yourself and let people find you.</p>
            {devMode && (
              <button className="btn primary" onClick={onRestart}>
                Start the deck over
              </button>
            )}
            {!devMode && maxKm < 100 && (
              <button className="btn primary" onClick={() => onMaxKm(Math.min(100, maxKm * 2))}>
                Search within {Math.min(100, maxKm * 2)} km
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
            <Icon name="x" size={28} strokeWidth={2.4} />
          </button>
          <button className="round join" onClick={() => decide('right')} aria-label="Join and message the host">
            <Icon name="heart" size={30} filled />
          </button>
        </div>
      )}
    </div>
  );
}
