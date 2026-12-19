// Everyone gets an anonymous alias instead of their real name.
const ADJECTIVES = [
  'Curious', 'Sunny', 'Brave', 'Gentle', 'Lucky', 'Quiet', 'Witty', 'Bold', 'Calm', 'Cheerful',
  'Clever', 'Cosy', 'Daring', 'Easygoing', 'Friendly', 'Jolly', 'Kind', 'Lively', 'Mellow', 'Nimble',
];
const ANIMALS = [
  'Otter', 'Fox', 'Heron', 'Lynx', 'Panda', 'Puffin', 'Badger', 'Koala', 'Falcon', 'Hedgehog',
  'Moose', 'Owl', 'Seal', 'Squirrel', 'Turtle', 'Wolf', 'Robin', 'Beaver', 'Dolphin', 'Llama',
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export const randomAlias = () => `${pick(ADJECTIVES)} ${pick(ANIMALS)}`;

const HUES = [8, 24, 160, 200, 260, 290, 330, 45];
export function aliasColor(alias) {
  let h = 0;
  for (const ch of alias) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `hsl(${HUES[h % HUES.length]} 70% 55%)`;
}

export const initials = (alias) =>
  alias
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
