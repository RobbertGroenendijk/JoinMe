import { useEffect, useMemo, useRef, useState } from 'react';
import { load, save, clear, uid } from './lib/storage.js';
import { distanceKm, offsetPoint } from './lib/geo.js';
import { createSeedActivities, createRandomActivities } from './data/seed.js';
import { randomAlias } from './lib/alias.js';
import Onboarding from './components/Onboarding.jsx';
import Discover from './components/Discover.jsx';
import PostActivity from './components/PostActivity.jsx';
import Chats from './components/Chats.jsx';
import ChatView from './components/ChatView.jsx';
import Profile from './components/Profile.jsx';
import TabBar from './components/TabBar.jsx';

const ME = 'me';

export default function App() {
  const [state, setState] = useState(() => load());
  const [tab, setTab] = useState('discover');
  const [openChatId, setOpenChatId] = useState(null);
  const [typing, setTyping] = useState({});
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();
  // Which chat is open, readable from inside reply timeouts.
  const openChatIdRef = useRef(null);

  useEffect(() => {
    if (state) save(state);
  }, [state]);

  // Light, dark, or follow the phone's setting.
  const theme = state?.profile?.theme || 'system';
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      const dark = theme === 'dark' || (theme === 'system' && m.media.includes('dark'));
      m.content = dark ? '#000000' : '#ffffff';
    });
  }, [theme]);

  const showToast = (text) => {
    clearTimeout(toastTimer.current);
    setToast(text);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  // Where each activity is, worked out on the device. Only the distance is ever shown.
  const withDistance = useMemo(() => {
    if (!state) return [];
    const here = state.profile.location;
    return state.activities.map((a) => {
      const point = a.coords || offsetPoint(here, a.relative.km, a.relative.bearing);
      return { ...a, distance: distanceKm(here, point) };
    });
  }, [state]);

  if (!state) {
    return (
      <Onboarding
        onDone={(profile) =>
          setState({ profile, activities: createSeedActivities(), swiped: {}, chats: [] })
        }
      />
    );
  }

  const { profile, swiped, chats } = state;
  const devMode = !!profile.devMode;
  const update = (fn) => setState((s) => ({ ...s, ...fn(s) }));

  // Everything you could be shown with the current distance. Developer mode also keeps past activities.
  const candidates = withDistance
    .filter((a) => a.host !== ME)
    .filter((a) => a.distance <= profile.maxKm)
    .filter((a) => devMode || new Date(a.when).getTime() > Date.now() - 3600000);
  const deck = candidates.filter((a) => !swiped[a.id]).sort((a, b) => b.createdAt - a.createdAt);

  const restartDeck = (message = 'Deck restarted') => {
    update(() => ({ swiped: {} }));
    showToast(message);
  };

  const handleSwipe = (activity, dir) => {
    update((s) => {
      const next = { swiped: { ...s.swiped, [activity.id]: dir } };
      // In developer mode the deck never runs out: after the last card it starts over.
      const lastCard = deck.every((a) => a.id === activity.id);
      if (devMode && lastCard) next.swiped = {};
      if (dir === 'right' && !s.chats.some((c) => c.activityId === activity.id)) {
        next.chats = [
          {
            id: uid(),
            activityId: activity.id,
            peer: activity.host,
            messages: [
              {
                id: uid(),
                from: 'system',
                text: `You liked “${activity.title}”. Say hi!`,
                ts: Date.now(),
              },
            ],
            replyIndex: 0,
            unread: 1,
            updatedAt: Date.now(),
          },
          ...s.chats,
        ];
      }
      return next;
    });
    const lastCard = deck.every((a) => a.id === activity.id);
    if (devMode && lastCard && candidates.length > 1) showToast('That was the last one. Starting over');
    else if (dir === 'right') showToast(`Chat opened with ${activity.host}`);
  };

  const dev = {
    stats: { activities: state.activities.length, inDeck: deck.length, inRange: candidates.length, chats: chats.length },
    restartDeck: () => restartDeck('All activities are back in your deck'),
    addActivities: () => {
      update((s) => ({ activities: [...createRandomActivities(10, s.profile.maxKm, randomAlias), ...s.activities] }));
      showToast('Added 10 activities nearby');
    },
    resetSamples: () => {
      update((s) => ({
        activities: [...s.activities.filter((a) => a.host === ME), ...createSeedActivities()],
        swiped: {},
      }));
      showToast('Sample activities reset with new dates');
    },
    clearChats: () => {
      update(() => ({ chats: [] }));
      showToast('All chats cleared');
    },
  };

  const sendMessage = (chatId, text) => {
    const chat = chats.find((c) => c.id === chatId);
    const activity = state.activities.find((a) => a.id === chat?.activityId);
    update((s) => ({
      chats: s.chats.map((c) =>
        c.id === chatId
          ? { ...c, messages: [...c.messages, { id: uid(), from: ME, text, ts: Date.now() }], updatedAt: Date.now() }
          : c,
      ),
    }));

    // Sample hosts answer automatically so the chat can be tried before there is a backend.
    if (activity?.replies && chat.replyIndex < activity.replies.length) {
      const reply = activity.replies[chat.replyIndex];
      setTimeout(() => setTyping((t) => ({ ...t, [chatId]: true })), 600);
      setTimeout(() => {
        setTyping((t) => ({ ...t, [chatId]: false }));
        setState((s) => ({
          ...s,
          chats: s.chats.map((c) =>
            c.id === chatId
              ? {
                  ...c,
                  replyIndex: c.replyIndex + 1,
                  unread: c.id === openChatIdRef.current ? 0 : (c.unread || 0) + 1,
                  updatedAt: Date.now(),
                  messages: [...c.messages, { id: uid(), from: 'peer', text: reply, ts: Date.now() }],
                }
              : c,
          ),
        }));
      }, 1800 + Math.random() * 1200);
    }
  };

  const openChat = (id) => {
    setOpenChatId(id);
    openChatIdRef.current = id;
    update((s) => ({ chats: s.chats.map((c) => (c.id === id ? { ...c, unread: 0 } : c)) }));
  };

  const postActivity = (activity) => {
    update((s) => ({ activities: [{ ...activity, id: uid(), host: ME, createdAt: Date.now() }, ...s.activities] }));
    showToast('Your activity is live');
  };

  const removeActivity = (id) => update((s) => ({ activities: s.activities.filter((a) => a.id !== id) }));

  const unread = chats.reduce((n, c) => n + (c.unread || 0), 0);
  const openChatData = chats.find((c) => c.id === openChatId);

  return (
    <div className="shell">
      {openChatData ? (
        <ChatView
          chat={openChatData}
          activity={withDistance.find((a) => a.id === openChatData.activityId)}
          typing={!!typing[openChatData.id]}
          onBack={() => {
            setOpenChatId(null);
            openChatIdRef.current = null;
          }}
          onSend={(text) => sendMessage(openChatData.id, text)}
        />
      ) : (
        <>
          <main className="screen">
            {tab === 'discover' && (
              <Discover
                deck={deck}
                maxKm={profile.maxKm}
                devMode={devMode}
                onRestart={() => restartDeck()}
                onSwipe={handleSwipe}
                onMaxKm={(maxKm) => update((s) => ({ profile: { ...s.profile, maxKm } }))}
              />
            )}
            {tab === 'post' && (
              <PostActivity
                profile={profile}
                mine={withDistance.filter((a) => a.host === ME)}
                onPost={postActivity}
                onRemove={removeActivity}
              />
            )}
            {tab === 'chats' && <Chats chats={chats} activities={state.activities} onOpen={openChat} />}
            {tab === 'profile' && (
              <Profile
                profile={profile}
                onChange={(patch) => update((s) => ({ profile: { ...s.profile, ...patch } }))}
                onResetDeck={dev.restartDeck}
                dev={dev}
                onReset={() => {
                  clear();
                  setState(null);
                  setTab('discover');
                }}
              />
            )}
          </main>
          <TabBar tab={tab} onTab={setTab} unread={unread} />
        </>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
