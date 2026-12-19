import { aliasColor, initials } from '../lib/alias.js';
import { formatClock } from '../lib/format.js';

export default function Chats({ chats, activities, onOpen }) {
  const sorted = [...chats].sort((a, b) => b.updatedAt - a.updatedAt);
  return (
    <div className="page">
      <header className="topbar">
        <h1>Chats</h1>
      </header>
      {sorted.length === 0 ? (
        <div className="empty">
          <span className="empty-emoji" aria-hidden>
            💬
          </span>
          <h2>No chats yet</h2>
          <p className="muted">Swipe right on an activity to start talking with the person who posted it.</p>
        </div>
      ) : (
        <ul className="list">
          {sorted.map((c) => {
            const activity = activities.find((a) => a.id === c.activityId);
            const last = c.messages[c.messages.length - 1];
            return (
              <li key={c.id}>
                <button className="list-item chat-row" onClick={() => onOpen(c.id)}>
                  <span className="avatar" style={{ background: aliasColor(c.peer) }}>
                    {initials(c.peer)}
                  </span>
                  <div className="grow">
                    <span className="chat-top">
                      <strong>{c.peer}</strong>
                      <span className="muted small">{formatClock(c.updatedAt)}</span>
                    </span>
                    <span className="muted small ellipsis">{activity?.title || 'Activity removed'}</span>
                    <span className={`ellipsis small ${c.unread ? 'bold' : 'muted'}`}>
                      {last.from === 'me' ? 'You: ' : ''}
                      {last.text}
                    </span>
                  </div>
                  {c.unread > 0 && <span className="badge inline">{c.unread}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
