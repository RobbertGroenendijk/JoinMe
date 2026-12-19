import { useEffect, useRef, useState } from 'react';
import { aliasColor, initials } from '../lib/alias.js';
import { categoryOf } from '../data/categories.js';
import { formatClock, formatWhen } from '../lib/format.js';
import { formatDistance } from '../lib/geo.js';
import Icon from './Icon.jsx';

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

  const cat = activity && categoryOf(activity.category);

  return (
    <div className="chat">
      <header className="chat-head">
        <button className="icon-btn" onClick={onBack} aria-label="Back to chats">
          <Icon name="back" size={24} />
        </button>
        <span className="avatar" style={{ background: aliasColor(chat.peer) }}>
          {initials(chat.peer)}
        </span>
        <strong className="grow">{chat.peer}</strong>
      </header>

      <div className="messages">
        {activity && (
          <div className="plan" style={{ '--cat': cat.color, '--cat-ink': cat.ink }}>
            <span className="plan-emoji" aria-hidden>
              {cat.emoji}
            </span>
            <div className="grow">
              <strong>{activity.title}</strong>
              <span className="small">{formatWhen(activity.when)}</span>
              <span className="small">{formatDistance(activity.distance)}</span>
            </div>
          </div>
        )}
        <p className="system-msg">
          Get to know each other here first. When you meet, pick a public place, and only share your name, number or
          address when you're ready.
        </p>
        {chat.messages
          .filter((m) => m.from !== 'system')
          .map((m) => (
            <div key={m.id} className={`bubble ${m.from === 'me' ? 'mine' : 'theirs'}`}>
              <span>{m.text}</span>
              <time>{formatClock(m.ts)}</time>
            </div>
          ))}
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
          placeholder={`Message ${chat.peer}`}
          aria-label="Message"
          maxLength={500}
        />
        <button className="send" type="submit" disabled={!text.trim()} aria-label="Send">
          <Icon name="send" size={22} strokeWidth={2.3} />
        </button>
      </form>
    </div>
  );
}
