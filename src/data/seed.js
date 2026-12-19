// Sample activities so the app has something to swipe on before a backend exists.
// Positions are stored as distance + direction from the viewer, never as real addresses.

const SEED = [
  ['Easy morning 5k run', 'sports', 'Easy pace, around 6 min/km, one loop of the park. All levels welcome. Coffee afterwards if you like.', 2.3, 1, 9, 4, 'Sunny Otter', ['Hey! Great to hear from you 🙌 Do you run often?', 'Nice. Shall we meet at the park entrance? I can share the exact spot closer to the day.']],
  ['Board game night', 'games', 'I have Catan, Codenames and Wingspan. Looking for 2–3 people for a relaxed evening with snacks.', 4.1, 2, 19, 3, 'Witty Badger', ['Hi! Do you have a favourite game?', 'Sounds fun. A café with board games could be a good neutral place to meet first.']],
  ['Sauna and a cold dip', 'outdoors', 'Public sauna by the water, then a quick dip. First timers welcome, I can show you how it works.', 3.4, 3, 17, 2, 'Calm Seal', ['Hello! Have you tried cold dipping before?', "No worries if not, it's easier than it sounds. Want to pick a day?"]],
  ['Photography walk at golden hour', 'culture', 'Slow walk through the old town while the light is nice. Any camera works, phones included.', 1.8, 2, 15, 5, 'Curious Heron', ['Hi! What do you usually shoot?', 'Cool. I usually start near the main square, we can sort the details here.']],
  ['Try the new ramen place', 'food', "There's a new ramen spot I want to try but I don't want to go alone. Splitting gyoza is mandatory.", 0.7, 0, 18, 2, 'Jolly Panda', ['Yay, a ramen buddy! 🍜', 'Is today at 18:00 still good for you?']],
  ['Bouldering session', 'sports', 'Intermediate climber, happy to belay or just hang out on the beginner walls. Shoes can be rented.', 5.6, 4, 18, 3, 'Nimble Lynx', ['Hey! Climbed before?', "Perfect, I'll be there from six. Message me when you're on your way."]],
  ['Jam session, need a bassist', 'music', 'Guitar and drums are covered. Funk, soul and a bit of indie. Rehearsal room is booked.', 6.2, 5, 20, 1, 'Bold Robin', ['A bassist! Or are you playing something else?', "Either way, come along. We're very relaxed."]],
  ['Language exchange over coffee', 'learning', 'Swap Spanish for English, or any other combination. One hour, half and half.', 1.2, 1, 11, 2, 'Kind Llama', ['¡Hola! Which language do you want to practise?', 'Great. A busy café works well for a first meetup.']],
  ['Day hike on a marked trail', 'outdoors', 'About 12 km, mostly flat forest trail. I have two free seats in the car.', 18, 6, 9, 2, 'Easygoing Moose', ["Hi! Do you have hiking shoes? It's muddy this time of year.", "Good. We can agree on a pick-up point once we've chatted a bit more."]],
  ['Pottery taster class', 'culture', 'Booked a beginner wheel-throwing class and there are two spots left. Messy hands guaranteed.', 7.3, 8, 17, 2, 'Gentle Hedgehog', ['Hi! Ever tried pottery?', "Me neither, it'll be fun. Should I send you the class name so you can book?"]],
  ['Pub quiz team', 'games', 'Our team keeps losing the music round. Any trivia skills welcome, especially 90s hits.', 2.9, 3, 19, 2, 'Clever Fox', ["Hey! What's your trivia speciality?", 'Ha, we need that. Quiz starts at 19:00.']],
  ['Beach volleyball', 'sports', 'Casual 2v2 or 3v3, no score keeping unless someone insists. I bring the ball.', 9.4, 2, 16, 4, 'Lively Dolphin', ['Hi! Played before?', 'All good, it is very casual. See you on the sand?']],
  ['Farmers market and brunch', 'food', 'Wander the market, then brunch somewhere nearby. Early birds preferred.', 0.5, 6, 10, 3, 'Cheerful Squirrel', ['Good morning 🌞 Are you a market person too?', 'Lovely. We could meet at the entrance at ten.']],
  ['Stargazing away from city lights', 'outdoors', "Driving out of town for a clear night. I'll bring a telescope and hot chocolate.", 34, 7, 21, 3, 'Quiet Owl', ['Hi! Into astronomy?', 'The forecast looks clear. We can plan the drive here first.']],
  ['Learn to play chess', 'learning', 'Patient player, happy to teach the basics and some simple openings. Total beginners welcome.', 0.4, 1, 17, 1, 'Mellow Turtle', ['Hello! Do you know how the pieces move?', 'Perfect starting point. A café with a board is ideal.']],
  ['60 km road cycling loop', 'sports', 'Steady 25 km/h pace with a coffee stop halfway. Road bike recommended.', 24, 5, 8, 3, 'Daring Falcon', ['Hey! What bike do you ride?', 'Nice. We can set the start point once we know who is coming.']],
];

export function createSeedActivities() {
  const now = new Date();
  return SEED.map(([title, category, description, km, days, hour, spots, host, replies], i) => {
    const when = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, hour, 0);
    if (when < now) when.setDate(when.getDate() + 1);
    return {
      id: `seed-${i}`,
      title,
      category,
      description,
      when: when.toISOString(),
      spots,
      host,
      relative: { km, bearing: (i * 137) % 360 },
      replies,
      demo: true,
      createdAt: now.getTime() - i * 3600000,
    };
  });
}

// Extra random activities for developer mode, spread within the given distance.
export function createRandomActivities(count, maxKm, randomName) {
  const now = new Date();
  return Array.from({ length: count }, (_, i) => {
    const [title, category, description, , , , spots, , replies] = SEED[Math.floor(Math.random() * SEED.length)];
    const when = new Date(now.getFullYear(), now.getMonth(), now.getDate() + Math.floor(Math.random() * 8), 8 + Math.floor(Math.random() * 13), 0);
    if (when < now) when.setDate(when.getDate() + 1);
    return {
      id: `dev-${now.getTime().toString(36)}-${i}`,
      title,
      category,
      description,
      when: when.toISOString(),
      spots,
      host: randomName(),
      relative: { km: 0.3 + Math.random() * Math.max(0.5, maxKm - 0.3), bearing: Math.random() * 360 },
      replies,
      demo: true,
      createdAt: now.getTime() + i,
    };
  });
}
