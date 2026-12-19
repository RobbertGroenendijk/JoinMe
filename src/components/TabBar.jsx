const TABS = [
  { id: 'discover', label: 'Discover', icon: '🔥' },
  { id: 'post', label: 'Post', icon: '➕' },
  { id: 'chats', label: 'Chats', icon: '💬' },
  { id: 'profile', label: 'You', icon: '🙂' },
];

export default function TabBar({ tab, onTab, unread }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={`tab ${tab === t.id ? 'active' : ''}`}
          onClick={() => onTab(t.id)}
          aria-current={tab === t.id ? 'page' : undefined}
        >
          <span className="tab-icon" aria-hidden>
            {t.icon}
            {t.id === 'chats' && unread > 0 && <span className="badge">{unread}</span>}
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  );
}
