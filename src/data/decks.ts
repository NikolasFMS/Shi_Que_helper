import russianDecksRaw from './russianDecks.json';
import type { Deck, Language, Question } from '../types/game';

interface RawRussianDeck {
  id: string;
  name: string;
  description: string;
  icon: string;
  questions: Question[];
}

const rawRuDecks = russianDecksRaw as RawRussianDeck[];

const EN_DECK_META: Record<string, { name: string; description: string; accent: Deck['accent'] }> = {
  'deck-classic': {
    name: 'Classic',
    description: 'Balanced witty, awkward, and clever questions for any group.',
    accent: 'emerald',
  },
  'deck-party': {
    name: 'Party Chaos',
    description: 'Wild, absurd hypotheticals that spark ridiculous excuses and laughs.',
    accent: 'amber',
  },
  'deck-deep': {
    name: 'Late Night',
    description: 'Thoughtful, cozy, and pseudo-philosophical questions after midnight.',
    accent: 'sky',
  },
  'deck-spicy': {
    name: 'Unhinged (18+)',
    description: 'Bold, spicy absurdity and awkward dilemmas for fearless friends.',
    accent: 'rose',
  },
};

const EN_QUESTIONS: Record<string, Question[]> = {
  'deck-classic': [
    { id: 'c1', text: 'What is the dumbest thing you have ever done to impress a crush?' },
    { id: 'c2', text: 'If you became invisible for one day, where would you go first?' },
    { id: 'c3', text: 'What is your most ridiculous childhood memory that still makes you cringe?' },
    { id: 'c4', text: 'If your life were a movie, what would its overly dramatic or funny title be?' },
    { id: 'c5', text: 'Would you rather read human minds or talk to every animal on Earth?' },
    { id: 'c6', text: 'What is the strangest rumor you have ever heard about yourself?' },
    { id: 'c7', text: 'Which universally loved dish do you secretly think is completely overrated?' },
    { id: 'c8', text: 'If you were stranded on a desert island for a year with one person here, who and why?' },
    { id: 'c9', text: 'What guilty-pleasure song do you blast when nobody is around?' },
    { id: 'c10', text: 'Would you accept one million dollars if you could not use the internet for five years?' },
    { id: 'c11', text: 'Describe the person sitting to your right using three absurd adjectives.' },
    { id: 'c12', text: 'What tiny everyday superpower would you pick, like instantly washing dishes?' },
    { id: 'c13', text: 'If you could rewrite one unspoken rule of society, which would you change?' },
    { id: 'c14', text: 'What is literally the very first thing you do if a zombie apocalypse starts today?' },
    { id: 'c15', text: 'What is your most irrational, completely silly fear?' },
    { id: 'c16', text: 'What is worse: only speaking in rhymes forever, or snorting loudly before every sentence?' },
    { id: 'c17', text: 'If you were invisible for a day, but smelled strongly of fried onions, where would you go?' },
    { id: 'c18', text: 'Which is real art: a banana taped to a wall, or screaming into the void for five minutes?' },
    { id: 'c19', text: 'If a tomato is technically a fruit, should ketchup officially count as jam?' },
    { id: 'c20', text: 'Better for wilderness survival: reading squirrel minds or summoning popcorn rain on command?' },
    { id: 'c21', text: 'Why do humans instinctively press remote buttons harder when the batteries are dying?' },
    { id: 'c22', text: 'If aliens asked why humanity watches cat videos online, how would you defend us?' },
    { id: 'c23', text: 'Would you rather wear wet socks forever or step on one Lego brick every single morning?' },
    { id: 'c24', text: 'Would you take a million dollars if a live pigeon flew out every time you opened your wallet?' },
    { id: 'c25', text: 'If penguins suddenly learned to fly, would they stop being penguins?' },
    { id: 'c26', text: 'Who helps society more: a brilliant slacker or an unstoppable energetic fool?' },
    { id: 'c27', text: 'If clouds were edible, what flavor would make the most logical sense?' },
    { id: 'c28', text: 'Can a snail be considered a race car if the race lasts long enough?' },
    { id: 'c29', text: 'What is scarier: always knowing the exact second, or never knowing what time it is?' },
    { id: 'c30', text: 'If time is money, why can nobody pay rent with an alarm clock?' },
  ],
  'deck-party': [
    { id: 'p1', text: 'Who in this room is most likely to accidentally shoplift from a supermarket?' },
    { id: 'p2', text: 'What is the most embarrassing text message you ever sent to the wrong person?' },
    { id: 'p3', text: 'Confess the worst or funniest impulse purchase of your entire life.' },
    { id: 'p4', text: 'If you had to get a forehead tattoo right now, what phrase would you pick?' },
    { id: 'p5', text: 'What is your weirdest habit when you are completely alone at home?' },
    { id: 'p6', text: 'If animals could talk, which species would be the rudest and most arrogant?' },
    { id: 'p7', text: 'Tell us about your most legendary public fall or awkward stumble.' },
    { id: 'p8', text: 'If you swapped bodies with someone here for 24 hours, who would you pick and what chaos ensues?' },
    { id: 'p9', text: 'What bizarre food combination do you genuinely love that horrifies other people?' },
    { id: 'p10', text: 'What is the dumbest excuse you ever invented to skip work or a party?' },
    { id: 'p11', text: 'If you became a supervillain, what petty plan would you use to annoy the world?' },
    { id: 'p12', text: 'Summarize your worst date ever in fifteen seconds or less.' },
    { id: 'p13', text: 'Who here would become the ruthless boss of a street pigeon gang first, and how?' },
    { id: 'p14', text: 'You accidentally stole a shopping cart. How do you convince police it is conceptual art?' },
    { id: 'p15', text: 'Which one tiny annoyance should be made strictly illegal worldwide immediately?' },
    { id: 'p16', text: 'Who in this room could convince police that a pet ostrich is just an unusual dog?' },
    { id: 'p17', text: 'Why would the person on your right be the prime suspect in stealing the Moon?' },
    { id: 'p18', text: 'Who here would be first to sell canned air, and how would they justify the price?' },
    { id: 'p19', text: 'Who in this room could accidentally trigger an international crisis using a single meme?' },
    { id: 'p20', text: 'Who here could lose a game of chess to a pigeon, and what excuse would they give?' },
    { id: 'p21', text: 'If everyone here ran a heist movie, who ruins the flawless plan over a tiny detail?' },
    { id: 'p22', text: 'Who here would press a mysterious glowing red button before even asking what it does?' },
    { id: 'p23', text: 'Why would you end up on the evening news after simply trying to make a cup of tea?' },
    { id: 'p24', text: 'Who here could win a silent contest while never actually stopping talking?' },
    { id: 'p25', text: 'You showed up five years late to dinner. Who here invents the most convincing excuse?' },
  ],
  'deck-deep': [
    { id: 'd1', text: 'What choice in your life are you quietly proudest of?' },
    { id: 'd2', text: 'Which hard life lesson hurt at first but shaped you for the better?' },
    { id: 'd3', text: 'What quiet dream do you rarely tell anyone out loud?' },
    { id: 'd4', text: 'What does being a truly loyal friend mean to you?' },
    { id: 'd5', text: 'If you could send a five-word text to your 10-year-old self, what would it say?' },
    { id: 'd6', text: 'Which human trait inspires you most, and which one drains your patience fastest?' },
    { id: 'd7', text: 'What simple moment makes you feel completely alive and happy?' },
    { id: 'd8', text: 'Which memory warms you up even on your toughest days?' },
    { id: 'd9', text: 'If household appliances gained souls and revolted, which appliance becomes the cruelest dictator?' },
    { id: 'd10', text: 'Where do thoughts go when you forget them one second before speaking?' },
    { id: 'd11', text: 'If life had video-game achievements, what ridiculous trophy did you unlock this month?' },
    { id: 'd12', text: 'If silence could speak, what topic would it still refuse to talk about?' },
    { id: 'd13', text: 'Which everyday object in your home secretly believes it is the main character?' },
    { id: 'd14', text: 'If your fridge kept a diary, which entry would repeat every single week?' },
    { id: 'd15', text: 'Which animal definitely knows the meaning of life, yet refuses to tell humans out of spite?' },
    { id: 'd16', text: 'If every person had a background soundtrack, when would yours abruptly switch to jazz?' },
    { id: 'd17', text: 'Which vegetable understands the true meaning of existence better than humanity?' },
    { id: 'd18', text: 'If gravity turned out to be just a polite suggestion, who ignores it first?' },
    { id: 'd19', text: 'If the universe forgot to save its progress, which historic day would it refuse to replay?' },
    { id: 'd20', text: 'What trophy should the universe award people who stop the microwave at exactly 0:01?' },
  ],
  'deck-spicy': [
    { id: 's1', text: 'What is the boldest white lie you ever told on a first date?' },
    { id: 's2', text: 'What instant ick makes you lose interest in someone in under three seconds?' },
    { id: 's3', text: 'Would you rather let everyone read your search history or your last 20 voice notes?' },
    { id: 's4', text: 'What is the most chaotic reason you ever ghosted or got ghosted?' },
    { id: 's5', text: 'If your ex wrote an honest 1-sentence Amazon review of dating you, what would it say?' },
    { id: 's6', text: 'What is the wildest place you ever fell asleep after a night out?' },
    { id: 's7', text: 'Which fictional villain do you shamelessly find way too attractive?' },
    { id: 's8', text: 'What terrible advice sounded genius at 2 AM and went horribly wrong?' },
    { id: 's9', text: 'What is the biggest red flag you willingly ignored because someone was charming?' },
    { id: 's10', text: 'If you had to confess one harmless crime you got away with, what is it?' },
    { id: 's11', text: 'What is the funniest excuse you ever used to escape a bad date early?' },
    { id: 's12', text: 'Who here would survive the longest — or shortest — on a chaotic reality dating show?' },
    { id: 's13', text: 'What secret talent do you have that sounds deeply suspicious out of context?' },
    { id: 's14', text: 'If truth serum hit the table for 60 seconds, what is the first question you ask?' },
    { id: 's15', text: 'What is the most outrageous dare you actually said yes to?' },
    { id: 's16', text: 'What harmless habit of yours would definitely make a roommate move out?' },
    { id: 's17', text: 'What is the worst compliment you ever received that was meant to be nice?' },
    { id: 's18', text: 'If everyone had a warning label on their forehead, what would yours say?' },
    { id: 's19', text: 'What is the pettiest revenge you ever thought about — or actually pulled off?' },
    { id: 's20', text: 'Which midnight decision turned into your best story to tell friends?' },
  ],
};

export const DECKS: Deck[] = rawRuDecks.map((ruDeck) => {
  const meta = EN_DECK_META[ruDeck.id] ?? {
    name: ruDeck.name,
    description: ruDeck.description,
    accent: 'emerald' as const,
  };
  return {
    id: ruDeck.id,
    icon: ruDeck.icon,
    accent: meta.accent,
    name: {
      ru: ruDeck.name,
      en: meta.name,
    },
    description: {
      ru: ruDeck.description,
      en: meta.description,
    },
    questions: {
      ru: ruDeck.questions,
      en: EN_QUESTIONS[ruDeck.id] ?? ruDeck.questions,
    },
  };
});

export function getPoolQuestions(selectedDeckIds: string[], lang: Language): Array<Question & { deckId: string }> {
  const active = DECKS.filter((d) => selectedDeckIds.includes(d.id));
  const decksToUse = active.length > 0 ? active : [DECKS[0]];
  const seen = new Set<string>();
  const pool: Array<Question & { deckId: string }> = [];

  for (const deck of decksToUse) {
    const qs = deck.questions[lang];
    for (const q of qs) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        pool.push({ ...q, deckId: deck.id });
      }
    }
  }
  return pool;
}

export function drawThreeQuestions(
  selectedDeckIds: string[],
  lang: Language,
  playedIds: string[],
  excludeIds: string[] = []
): { picks: Question[]; deckExhaustedReset: boolean } {
  const pool = getPoolQuestions(selectedDeckIds, lang);
  const playedSet = new Set(playedIds);
  const excludeSet = new Set(excludeIds);

  let unplayed = pool.filter((q) => !playedSet.has(q.id) && !excludeSet.has(q.id));
  let deckExhaustedReset = false;

  // If fewer than 3 unplayed questions remain outside excludeIds, check all unplayed
  if (unplayed.length === 0) {
    unplayed = pool.filter((q) => !playedSet.has(q.id));
  }

  // Only reset cycle when the selected deck pool is genuinely exhausted!
  if (unplayed.length === 0) {
    deckExhaustedReset = true;
    unplayed = pool.filter((q) => !excludeSet.has(q.id));
    if (unplayed.length === 0) unplayed = [...pool];
  }

  const shuffled = [...unplayed].sort(() => Math.random() - 0.5);
  const picks: Question[] = shuffled.slice(0, 3);

  // If unplayed had only 1 or 2 left, top up from remaining pool without duplicates
  if (picks.length < 3 && pool.length >= 3) {
    const pickIds = new Set(picks.map((p) => p.id));
    const fallback = pool
      .filter((q) => !pickIds.has(q.id))
      .sort(() => Math.random() - 0.5);
    picks.push(...fallback.slice(0, 3 - picks.length));
  }

  return { picks, deckExhaustedReset };
}
