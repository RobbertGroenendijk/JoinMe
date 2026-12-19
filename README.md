# JoinMe

Tinder for activities. Instead of people, you swipe through activities that others post because they'd like company. Swipe right to start chatting with the host, and set up a meetup outside the app if it clicks.

## Features

- **Swipe deck**: drag cards left or right, use the ✕ / ♥ buttons, or press the arrow keys.
- **Distance filter**: choose how far you're willing to travel (1–100 km).
- **Privacy first**: everyone gets an anonymous alias, like "Sunny Otter". Exact locations are never shown, only a rough distance such as "About 4 km away". Your location stays on your device, and a post's location is blurred by a few hundred metres before it's stored.
- **Chat**: swiping right opens a chat with the host, with a reminder to meet in public and share personal details only when ready.
- **Post activities**: title, category, details, time and group size.

## Developer mode

Turn it on in the **You** tab. It's useful for testing:

- The deck never runs out. After the last card it starts over, and a yellow "Dev" tag shows how many cards are left.
- Past activities stay in the deck.
- Test tools: start the deck over, add 10 random activities nearby, reset the 16 sample activities with fresh dates, and clear all chats.

## Demo mode

The app is currently front-end only. Sample activities, your posts and your chats live in your browser (`localStorage`), and sample hosts reply automatically. To let real users see each other's posts and chat, connect a backend such as Firebase or Supabase.

## Development

```bash
npm install
npm run dev     # dev server with live rebuild at http://localhost:5173
npm run build   # production build into docs/
```

Built with React 19 and esbuild. Source code is in `src/`.

## Hosting on GitHub Pages

The built app is committed in `docs/`. In the repo, go to **Settings → Pages**, choose **Deploy from a branch**, then pick `main` and the `/docs` folder. The app will be at `https://robbertgroenendijk.github.io/JoinMe/`.

After making changes, run `npm run build` and commit the updated `docs/` folder.
