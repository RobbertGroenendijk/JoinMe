import Icon from './Icon.jsx';

const TABS = [
  { id: 'discover', label: 'Discover', icon: 'discover' },
  { id: 'post', label: 'Post', icon: 'plus' },
  { id: 'chats', label: 'Chats', icon: 'chat' },
  { id: 'profile', label: 'You', icon: 'user' },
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
          <span className="tab-icon">
            <Icon name={t.icon} size={24} strokeWidth={tab === t.id ? 2.3 : 1.8} />
            {t.id === 'chats' && unread > 0 && <span className="badge">{unread}</span>}
          </span>
          {t.label}
        </button>
      ))}
    </nav>
  );
}
