import { useEffect, useRef, useState } from 'react';
import { aliasColor, initials } from '../lib/alias.js';
import { categoryOf } from '../data/categories.js';
import { formatClock, formatWhen } from '../lib/format.js';
import { formatDistance } from '../lib/geo.js';

export default function ChatView({ chat, activity, typing, onBack, onSend }) {
  const [text, setText] = useState('');
  const endRef = useRef();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [chat.messages.length, typing]);

  const submit = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText('');
  };

  return (
    <div className="chat">
      <header className="chat-head">
        <button className="ghost icon" onClick={onBack} aria-label="Back to chats">
          ←
        </button>
        <span className="avatar" style={{ background: aliasColor(chat.peer) }}>
          {initials(chat.peer)}
        </span>
        <div className="grow">
          <strong>{chat.peer}</strong>
          {activity && (
            <span className="muted small ellipsis">
              {categoryOf(activity.category).emoji} {activity.title} · {formatWhen(activity.when)} ·{' '}
              {formatDistance(activity.distance)}
            </span>
          )}
        </div>
      </header>

      <div className="messages">
        <div className="safety">
          Tip: get to know each other here first. Meet in a public place and only share your name, number or
          address when you feel ready.
        </div>
        {chat.messages.map((m) =>
          m.from === 'system' ? (
            <p key={m.id} className="system-msg">
              {m.text}
            </p>
          ) : (
            <div key={m.id} className={`bubble ${m.from === 'me' ? 'mine' : 'theirs'}`}>
              <span>{m.text}</span>
              <time>{formatClock(m.ts)}</time>
            </div>
          ),
        )}
        {typing && (
          <div className="bubble theirs typing" aria-label={`${chat.peer} is typing`}>
            <i />
            <i />
            <i />
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form className="composer" onSubmit={submit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message…"
          aria-label="Message"
          maxLength={500}
        />
        <button className="primary send" type="submit" disabled={!text.trim()} aria-label="Send">
          ➤
        </button>
      </form>
    </div>
  );
}
