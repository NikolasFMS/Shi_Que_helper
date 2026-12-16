import russianDecksRaw from './russianDecks.json';
import type { AuthenticCard, Deck, Language, Player, Question } from '../types/game';

interface RawRussianDeck {
  id: string;
  name: string;
  description: string;
  icon: string;
  questions: Question[];
}

const rawRuDecks = russianDecksRaw as RawRussianDeck[];

/**
 * 10 Authentic 3-question cards from the physical «Куча вопросов» board game
 * (30 real questions structured as 3 varied-tone prompts per card).
 */
const ORIGINAL_CARDS_RU: AuthenticCard[] = [
  {
    cardId: 'orig-1',
    questions: [
      { id: 'orig-1-1', text: 'Назовите лучший способ игнорировать назойливого человека?' },
      { id: 'orig-1-2', text: 'Каким звуком вы могли бы быть?' },
      { id: 'orig-1-3', text: 'О чём вы больше всего жалеете в интимном плане?' },
    ],
  },
  {
    cardId: 'orig-2',
    questions: [
      { id: 'orig-2-1', text: 'Какой бабушкой вы бы были?' },
      { id: 'orig-2-2', text: 'Что самое лучшее в проживании за границей?' },
      { id: 'orig-2-3', text: 'Какая ваша главная сексуальная фантазия?' },
    ],
  },
  {
    cardId: 'orig-18',
    label: '№ 18',
    questions: [
      { id: 'orig-18-1', text: 'Какая самая нелепая причина для расставания?' },
      { id: 'orig-18-2', text: 'В кого бы вы переродились?' },
      { id: 'orig-18-3', text: 'Как избежать болезни после проявления первых симптомов?' },
    ],
  },
  {
    cardId: 'orig-n1',
    label: '№ 1',
    questions: [
      { id: 'orig-n1-1', text: 'Каким прилагательным вы описали бы свой первый секс?' },
      { id: 'orig-n1-2', text: 'Какое самое тупое изобретение человечества?' },
      { id: 'orig-n1-3', text: 'Какую часть своей жизни вы бы поставили на автопилот?' },
    ],
  },
  {
    cardId: 'orig-4',
    questions: [
      { id: 'orig-4-1', text: 'Какими были бы ваши последние слова? Что бы вы сказали?' },
      { id: 'orig-4-2', text: 'Что вы специально делаете, чтобы выбесить других?' },
      { id: 'orig-4-3', text: 'Что для вас означает «как дома»?' },
    ],
  },
  {
    cardId: 'orig-n3',
    label: '№ 3',
    questions: [
      { id: 'orig-n3-1', text: 'Что бы вы хотели в себе поменять, чтобы стать сексуальнее?' },
      { id: 'orig-n3-2', text: 'Какой своей неудачей вы больше всего гордитесь?' },
      { id: 'orig-n3-3', text: 'Назовите такой способ умереть, чтобы попасть во все газеты?' },
    ],
  },
  {
    cardId: 'orig-64',
    label: '№ 64',
    questions: [
      { id: 'orig-64-1', text: 'Какое качество делает вас особенным?' },
      { id: 'orig-64-2', text: 'Какая еда улучшает ваше самочувствие после плохого дня?' },
      { id: 'orig-64-3', text: 'Что вы в первую очередь делаете после секса?' },
    ],
  },
  {
    cardId: 'orig-62',
    label: '№ 62',
    questions: [
      { id: 'orig-62-1', text: 'В каком телешоу вы могли бы с лёгкостью выиграть?' },
      { id: 'orig-62-2', text: 'Какой ваш самый большой детский страх?' },
      { id: 'orig-62-3', text: 'Если бы ваш партнёр захотел связать вас, на что бы вы согласились?' },
    ],
  },
  {
    cardId: 'orig-45',
    label: '№ 45',
    questions: [
      { id: 'orig-45-1', text: 'Какое правило номер один, чтобы оставаться в форме?' },
      { id: 'orig-45-2', text: 'Какой личной победой вы больше всего гордитесь?' },
      { id: 'orig-45-3', text: 'Что бы вы написали в своём завещании?' },
    ],
  },
  {
    cardId: 'orig-10',
    questions: [
      { id: 'orig-10-1', text: 'После чего вы бы могли сказать: «Да, жизнь удалась»?' },
      { id: 'orig-10-2', text: 'Как лучше всего разбудить человека, который вас бесит?' },
      { id: 'orig-10-3', text: 'Татуировку с каким словом или фразой вы бы сделали на своей заднице?' },
    ],
  },
];

const ORIGINAL_CARDS_EN: AuthenticCard[] = [
  {
    cardId: 'orig-1',
    questions: [
      { id: 'orig-1-1', text: 'What is the best way to ignore an annoying person?' },
      { id: 'orig-1-2', text: 'If you were a sound, which sound would you be?' },
      { id: 'orig-1-3', text: 'What is your biggest regret in your intimate life?' },
    ],
  },
  {
    cardId: 'orig-2',
    questions: [
      { id: 'orig-2-1', text: 'What kind of grandparent would you be?' },
      { id: 'orig-2-2', text: 'What is the best part about living abroad?' },
      { id: 'orig-2-3', text: 'What is your number-one secret fantasy?' },
    ],
  },
  {
    cardId: 'orig-18',
    label: '#18',
    questions: [
      { id: 'orig-18-1', text: 'What is the most ridiculous reason to break up with someone?' },
      { id: 'orig-18-2', text: 'Who or what would you want to be reincarnated as?' },
      { id: 'orig-18-3', text: 'How do you dodge getting sick right after the first symptoms hit?' },
    ],
  },
  {
    cardId: 'orig-n1',
    label: '#1',
    questions: [
      { id: 'orig-n1-1', text: 'What single adjective best describes your very first time?' },
      { id: 'orig-n1-2', text: 'What is the dumbest human invention in history?' },
      { id: 'orig-n1-3', text: 'Which part of your daily life would you put on permanent autopilot?' },
    ],
  },
  {
    cardId: 'orig-4',
    questions: [
      { id: 'orig-4-1', text: 'What would your famous last words be?' },
      { id: 'orig-4-2', text: 'What do you intentionally do just to push other people’s buttons?' },
      { id: 'orig-4-3', text: 'What makes a place truly feel “like home” to you?' },
    ],
  },
  {
    cardId: 'orig-n3',
    label: '#3',
    questions: [
      { id: 'orig-n3-1', text: 'What would you change about yourself to feel sexier?' },
      { id: 'orig-n3-2', text: 'Which personal failure are you secretly proudest of?' },
      { id: 'orig-n3-3', text: 'Name a wildly memorable way to go out that makes every front page.' },
    ],
  },
  {
    cardId: 'orig-64',
    label: '#64',
    questions: [
      { id: 'orig-64-1', text: 'What quality makes you genuinely one of a kind?' },
      { id: 'orig-64-2', text: 'What comfort food instantly rescues a terrible day?' },
      { id: 'orig-64-3', text: 'What is the very first thing you do right after intimacy?' },
    ],
  },
  {
    cardId: 'orig-62',
    label: '#62',
    questions: [
      { id: 'orig-62-1', text: 'Which TV game show could you effortlessly win?' },
      { id: 'orig-62-2', text: 'What was your biggest childhood fear?' },
      { id: 'orig-62-3', text: 'If your partner suggested tying you up, what would you agree to?' },
    ],
  },
  {
    cardId: 'orig-45',
    label: '#45',
    questions: [
      { id: 'orig-45-1', text: 'What is your number-one rule for staying in shape?' },
      { id: 'orig-45-2', text: 'Which personal victory are you proudest of?' },
      { id: 'orig-45-3', text: 'What unexpected line would you put in your will?' },
    ],
  },
  {
    cardId: 'orig-10',
    questions: [
      { id: 'orig-10-1', text: 'What moment would make you say: “Yep, life was a success”?' },
      { id: 'orig-10-2', text: 'What is the ultimate way to wake up someone who annoys you?' },
      { id: 'orig-10-3', text: 'What word or phrase would you tattoo on your backside?' },
    ],
  },
];

const ORIGINAL_DECK: Deck = {
  id: 'deck-original',
  icon: '🃏',
  accent: 'violet',
  featured: true,
  name: {
    ru: 'Оригинальные карты',
    en: 'Original Cards',
  },
  description: {
    ru: '10 настоящих карт из коробки: по 3 разноплановых вопроса на каждой.',
    en: '10 authentic cards from the box: 3 mixed-tone prompts per card.',
  },
  questions: {
    ru: ORIGINAL_CARDS_RU.flatMap((c) => c.questions),
    en: ORIGINAL_CARDS_EN.flatMap((c) => c.questions),
  },
  authenticCards: {
    ru: ORIGINAL_CARDS_RU,
    en: ORIGINAL_CARDS_EN,
  },
};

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

const OTHER_DECKS: Deck[] = rawRuDecks.map((ruDeck) => {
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

export const DECKS: Deck[] = [ORIGINAL_DECK, ...OTHER_DECKS];

/**
 * Authentic clockwise responder queue starting strictly left of the Host:
 * players[(hostIndex + 1) % n], ..., players[(hostIndex + n - 1) % n].
 * Ensures the last responder (who chooses the screen) rotates fairly every single round!
 */
export function getRespondersInOrder(players: Player[], hostIndex: number): Player[] {
  const n = players.length;
  if (n <= 1) return [];
  const normalizedHost = ((hostIndex % n) + n) % n;
  return Array.from({ length: n - 1 }, (_, offset) => players[(normalizedHost + 1 + offset) % n]);
}

export function getPoolQuestions(
  selectedDeckIds: string[],
  lang: Language
): Array<Question & { deckId: string }> {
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

/**
 * Draws a balanced 3-question card:
 * 1. If ONLY `deck-original` is selected (or randomly when it has untouched authentic cards),
 *    deals a real grouped 3-question card from the box!
 * 2. When multiple themed decks are selected, tries to draw 1 question from different decks
 *    so the Host always gets varied tones (like real cards in the box!).
 * 3. Respects `playedIds` (never repeats until pool exhausted) AND `cooldownIds`
 *    (avoids showing recently rejected options back-to-back).
 */
export function drawThreeQuestions(
  selectedDeckIds: string[],
  lang: Language,
  playedIds: string[],
  cooldownIds: string[] = []
): { picks: Question[]; deckExhaustedReset: boolean } {
  const activeDecks = DECKS.filter((d) => selectedDeckIds.includes(d.id));
  const decksToUse = activeDecks.length > 0 ? activeDecks : [DECKS[0]];
  const playedSet = new Set(playedIds);
  const cooldownSet = new Set(cooldownIds);

  // Authentic grouped card draw when `deck-original` is the sole deck (or 35% chance when mixed)
  const originalDeck = decksToUse.find((d) => d.authenticCards);
  if (
    originalDeck?.authenticCards &&
    (decksToUse.length === 1 || Math.random() < 0.35)
  ) {
    const cards = originalDeck.authenticCards[lang];
    const freshCards = cards.filter(
      (c) =>
        c.questions.every((q) => !playedSet.has(q.id)) &&
        c.questions.every((q) => !cooldownSet.has(q.id))
    );
    if (freshCards.length > 0) {
      const card = freshCards[Math.floor(Math.random() * freshCards.length)];
      return { picks: [...card.questions], deckExhaustedReset: false };
    }
  }

  const pool = getPoolQuestions(selectedDeckIds, lang);

  // Tier 1: unplayed & not in recent rejected cooldown
  let candidates = pool.filter((q) => !playedSet.has(q.id) && !cooldownSet.has(q.id));
  let deckExhaustedReset = false;

  // Tier 2: unplayed even if recently rejected
  if (candidates.length < 3) {
    const allUnplayed = pool.filter((q) => !playedSet.has(q.id));
    if (allUnplayed.length > 0) {
      candidates = allUnplayed;
    } else {
      // Tier 3: Selected deck pool is genuinely exhausted -> start fresh cycle!
      deckExhaustedReset = true;
      candidates = pool.filter((q) => !cooldownSet.has(q.id));
      if (candidates.length < 3) candidates = [...pool];
    }
  }

  const picks: Question[] = [];
  const usedIds = new Set<string>();

  // If multiple decks are active, pick from distinct decks first for rich tone variety
  if (decksToUse.length >= 2) {
    const shuffledDecks = [...decksToUse].sort(() => Math.random() - 0.5);
    for (const d of shuffledDecks) {
      if (picks.length >= 3) break;
      const fromDeck = candidates.filter((q) => q.deckId === d.id && !usedIds.has(q.id));
      if (fromDeck.length > 0) {
        const chosen = fromDeck[Math.floor(Math.random() * fromDeck.length)];
        picks.push({ id: chosen.id, text: chosen.text });
        usedIds.add(chosen.id);
      }
    }
  }

  // Fill remaining slots from candidates
  const remainingCandidates = candidates
    .filter((q) => !usedIds.has(q.id))
    .sort(() => Math.random() - 0.5);

  for (const q of remainingCandidates) {
    if (picks.length >= 3) break;
    picks.push({ id: q.id, text: q.text });
    usedIds.add(q.id);
  }

  // Fallback top-up if fewer than 3 remain in the whole pool
  if (picks.length < 3 && pool.length >= 3) {
    const fallback = pool
      .filter((q) => !usedIds.has(q.id))
      .sort(() => Math.random() - 0.5);
    for (const q of fallback) {
      if (picks.length >= 3) break;
      picks.push({ id: q.id, text: q.text });
      usedIds.add(q.id);
    }
  }

  return { picks, deckExhaustedReset };
}
