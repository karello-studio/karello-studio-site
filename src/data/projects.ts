import type { ShotItem } from './shots';
import {
  THREE_PEBBLES_PHONE,
  THREE_PEBBLES_TABLET,
  CATEGROVE_PHONE,
  CATEGROVE_TABLET,
  WORD_TRAY_PHONE,
  WORD_TRAY_TABLET,
  COUCH_SPY_PHONE,
  SUMICROSS_PHONE,
  SUMICROSS_TABLET,
  BROWCARD_PHONE,
  BROWCARD_TABLET,
} from './shots';

/**
 * Single source of truth for Karello Studio projects.
 *
 * To unhide a project:
 * 1. Set `published: true` on its entry below.
 * 2. If it is Sumicross or Browcard, move its asset folder + icon from
 *    `assets-hidden/` into `public/assets/` before building.
 */
export interface ProjectFeature {
  title: string;
  body: string;
}

export interface ProjectTier {
  name: string;
  perks: string[];
  highlighted?: boolean;
}

export interface ProjectEntry {
  published: boolean;
  category: 'app' | 'game';
  slug: string;
  name: string;
  pageTitle: string;
  metaDescription: string;
  tagline: string;
  railSummary: string;
  lede: string;
  status: 'live' | 'beta' | 'soon';
  statusLabel: string;
  icon?: string;
  shareImage?: string;
  shareAlt?: string;
  externalUrl?: string;
  storeLinks?: {
    appStore?: string;
    googlePlay?: string;
    testflight?: string;
    webDemo?: string;
    languagesBadge?: string;
  };
  heroMedia?: {
    kind: 'video' | 'image';
    src: string;
    poster?: string;
    alt: string;
    caption: string;
  };
  trailer?: {
    youtubeId: string;
    poster: string;
    label: string;
  };
  features?: ProjectFeature[];
  shotsDir?: string;
  phoneShots?: ShotItem[];
  tabletShots?: ShotItem[];
  tabletDims?: { width: number; height: number };
  howTitle?: string;
  howSteps?: ProjectFeature[];
  tiersTitle?: string;
  tiersSubtitle?: string;
  tiers?: ProjectTier[];
  tiersNote?: string;
  fairSubtitle?: string;
  fairPoints?: ProjectFeature[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    published: false,
    category: 'app',
    slug: 'sekry',
    name: 'Sekry',
    pageTitle: 'Sekry',
    metaDescription: 'Offline encrypted vault for private records, with local-only architecture.',
    tagline: 'Offline encrypted vault.',
    railSummary: 'Offline encrypted vault · sekry.app',
    lede: 'An offline-first encrypted vault designed so private records never depend on a cloud account or remote server.',
    status: 'soon',
    statusLabel: 'sekry.app · In development',
    externalUrl: 'https://sekry.app',
  },
  {
    published: true,
    category: 'game',
    slug: 'three-pebbles',
    name: 'Three Pebbles',
    pageTitle: 'Three Pebbles: Mill Game',
    metaDescription:
      'Three Pebbles is a two-player mill strategy game for iOS and Android. Play a friend nearby over Bluetooth with no internet, or solve daily logic puzzles.',
    tagline: 'Line up three.',
    railSummary: 'Line up three.',
    lede: "A calm two-player mill game in the tradition of Nine Men's Morris. Place and slide your pebbles to make a line. Nothing is ever captured: on the bigger boards, a scored line returns to your hand. Play a friend nearby over Bluetooth with no internet, pass one phone, take on the computer, or solve a new logic puzzle every day.",
    status: 'live',
    statusLabel: 'App Store · Google Play · Play in browser',
    icon: '/assets/three-pebbles-icon.png',
    shareImage: '/assets/three-pebbles-share.png',
    shareAlt: 'Three Pebbles: Line up three.',
    storeLinks: {
      appStore: 'https://apps.apple.com/app/id6829056961',
      googlePlay:
        'https://play.google.com/store/apps/details?id=com.karellostudio.threepebbles&utm_source=karellostudio&utm_campaign=site-game',
      webDemo: '/three-pebbles/play/',
      languagesBadge: '15 languages',
    },
    heroMedia: {
      kind: 'video',
      src: '/assets/three-pebbles/loop.mp4',
      poster: '/assets/three-pebbles/loop-poster.jpg',
      alt: 'Three Pebbles: solving a puzzle, joining a friend nearby, then trying new looks',
      caption: 'Plate 01 · Live board state',
    },
    trailer: {
      youtubeId: 'RbCOsy_Vqhs',
      poster: '/assets/three-pebbles/trailer-poster.jpg',
      label: 'Play the Three Pebbles trailer',
    },
    features: [
      {
        title: 'Play friends nearby',
        body: 'Two phones connect over Bluetooth or local Wi-Fi, no account or signal needed. iPhone and Android play together. No online play.',
      },
      {
        title: 'Three boards',
        body: 'Classic, Standard and the bigger four-ring Advanced, part of Strategist. Try a game of it by watching an ad.',
      },
      {
        title: 'Puzzles every day',
        body: 'A Daily Puzzle with a streak to keep, plus three free Win from Here a day and one free Pebble Rush run.',
      },
      {
        title: 'Make it yours',
        body: 'Earn boards, pebbles, strikes and themes by playing. Climb eight belts and chase 30 achievements.',
      },
    ],
    shotsDir: '/assets/three-pebbles/',
    phoneShots: THREE_PEBBLES_PHONE,
    tabletShots: THREE_PEBBLES_TABLET,
    tabletDims: { width: 1400, height: 1050 },
    tiersTitle: 'Free to play. Two ways to go further.',
    tiersSubtitle: 'If you enjoy it, a one-time upgrade unlocks more and supports an independent developer.',
    tiers: [
      {
        name: 'Strategist',
        perks: [
          'The four-ring Advanced board',
          '12-month puzzle archive',
          'Unlimited Pebble Rush',
          'Unlimited Win from Here',
          'Puzzle hints',
        ],
      },
      {
        name: 'Grandmaster',
        highlighted: true,
        perks: [
          'Everything in Strategist',
          'Premium themes',
          'Premium boards',
          'Premium pebbles',
          'Premium strikes',
        ],
      },
    ],
    tiersNote: "One-time purchases, no subscription. Both are in the app's shop.",
    fairSubtitle: 'The kind of game you can trust to leave you alone.',
    fairPoints: [
      {
        title: 'Ads only when you ask',
        body: 'No banners or pop-ups. Ads play only when you choose, suit all ages and are never personalised.',
      },
      {
        title: 'No timers or loot boxes',
        body: 'Nothing random for sale and no in-game currency. Upgrades are one-time purchases.',
      },
      {
        title: 'No accounts or servers',
        body: 'Your progress stays on your device. Google handles ads, and Apple and Google handle purchases and any Game Center or Play Games scores.',
      },
    ],
  },
  {
    published: true,
    category: 'game',
    slug: 'categrove',
    name: 'Categrove',
    pageTitle: 'Categrove: Party Word Game',
    metaDescription:
      'Categrove is a party word game from Karello Studio for friends in the same room, each on their own phone, with no accounts and no internet needed. Coming soon to the App Store and Google Play.',
    tagline: 'One letter. Fill the grove.',
    railSummary: 'One letter. Fill the grove.',
    lede: 'A party word game for friends in the same room. Everyone gets the same letter and races to fill a handful of categories. Answers nobody else thought of score more.',
    status: 'beta',
    statusLabel: 'iOS Beta · TestFlight',
    icon: '/assets/categrove-icon.png',
    shareImage: '/assets/categrove/categrove-share.png',
    shareAlt: 'Categrove: a party word game, coming soon.',
    storeLinks: {
      testflight: 'https://testflight.apple.com/join/8xp8H2Zt',
    },
    heroMedia: {
      kind: 'image',
      src: '/assets/categrove/home-night.jpg',
      alt: "Categrove's Home screen at night: white ink trees on dark paper, an orange Play stamp, and Charlie the cat sitting at the foot of a tree",
      caption: 'Plate 01 · Home screen at night',
    },
    features: [
      {
        title: 'Together in one room',
        body: '2 to 8 players, each on their own phone, over local Wi-Fi or Bluetooth (a host and up to 3 friends). No account and no internet needed. Or play solo against the computer on Easy, Medium or Hard.',
      },
      {
        title: 'Seven word languages',
        body: 'Play with words in English, German, French, Spanish, Italian, Dutch or Portuguese. Pick one for each game; the menus are in English.',
      },
      {
        title: 'Drawn in ink',
        body: 'A quiet grove drawn in ink, with new looks to earn as you play.',
      },
      {
        title: 'Charlie lives here',
        body: 'Charlie, the studio cat, keeps an eye on every game.',
      },
    ],
    shotsDir: '/assets/categrove/',
    phoneShots: CATEGROVE_PHONE,
    tabletShots: CATEGROVE_TABLET,
    tabletDims: { width: 1050, height: 1362 },
    howTitle: 'How a round works',
    howSteps: [
      {
        title: 'One letter for everyone',
        body: "Everyone gets the same letter, and it's already typed on every row.",
      },
      {
        title: 'Fill the categories',
        body: '4 to 8 categories a game. Fill as many as you can before the clock runs out.',
      },
      {
        title: 'Done early?',
        body: 'Filled every row? End the round early, and the clock drops to 5 seconds for everyone else.',
      },
      {
        title: 'The rare word wins',
        body: "+4 if yours is the only valid answer in the category, +2 if nobody else gave yours, +1 if it's shared. A word the list doesn't know can be challenged; in a room, the host makes the call.",
      },
    ],
    tiersTitle: 'Free to play. Packs to go further.',
    tiers: [
      {
        name: 'Free',
        perks: ['8 categories in every word language: Name, City, Country, Sport, Animal, Plant, Fruit and Color.'],
      },
      {
        name: 'Category packs',
        highlighted: true,
        perks: [
          'Wildlife: 16 categories',
          'Food: 11 categories',
          'Each pack is bought once and covers every word language',
          'The Whole grove: every pack, in every language, now and later. Bought once, yours for good.',
        ],
      },
    ],
    tiersNote: "One-time purchases. No subscription and no currency. In the app's shop.",
    fairPoints: [
      {
        title: 'Ads only when you ask',
        body: "No banners or pop-ups. An ad plays only when you choose to watch one, to borrow a locked category for a round. Ads suit all ages and aren't personalised.",
      },
      {
        title: 'No account',
        body: 'Your words, looks and seals stay on your device. Nearby play uses Wi-Fi and Bluetooth only for the room in front of you.',
      },
    ],
  },
  {
    published: true,
    category: 'game',
    slug: 'word-tray',
    name: 'Word Tray',
    pageTitle: 'Word Tray: Daily Associations',
    metaDescription:
      'Word Tray is a daily word puzzle from Karello Studio. Link 16 words into 4 groups, play offline in 15 languages, or race a friend nearby. Coming soon.',
    tagline: 'Sixteen words. Four groups of four.',
    railSummary: 'Sixteen words. Four groups of four.',
    lede: 'A daily word puzzle you can play offline. Stitch together four words that belong together, find all four groups before the needles run out, or race a friend nearby on the same board.',
    status: 'beta',
    statusLabel: 'iOS Beta · TestFlight',
    icon: '/assets/word-tray-icon.png',
    shareImage: '/assets/word-tray/word-tray-share.png',
    shareAlt: 'Word Tray: a daily word puzzle, coming soon.',
    storeLinks: {
      testflight: 'https://testflight.apple.com/join/A1haY5qD',
    },
    heroMedia: {
      kind: 'image',
      src: '/assets/word-tray/board.jpg',
      alt: 'A Word Tray board: 16 words on indigo cloth, one group found as a rust patch, and a red thread linking the next words',
      caption: 'Plate 01 · Active puzzle board',
    },
    features: [
      {
        title: 'A new tray every day',
        body: 'A fresh Daily Tray every day: three everyday categories and one more from all 90. Keep your streak going.',
      },
      {
        title: 'Race a friend nearby',
        body: 'Play the same board side by side, over Wi-Fi or Bluetooth. No internet needed.',
      },
      {
        title: '15 languages',
        body: 'English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Swedish, Turkish, Russian, Indonesian, Arabic, Persian and Hebrew. Read the menus in one and solve in another. Every puzzle is already on your device.',
      },
      {
        title: 'Earn your themes',
        body: 'Start with four themes. Stitch the 24 achievements on your Sampler to earn 48 more, a Night and a Daylight theme for each.',
      },
    ],
    shotsDir: '/assets/word-tray/',
    phoneShots: WORD_TRAY_PHONE,
    tabletShots: WORD_TRAY_TABLET,
    tabletDims: { width: 1400, height: 965 },
    howTitle: 'How it plays',
    howSteps: [
      {
        title: 'Stitch four',
        body: 'Each board is a small quilt of 16 words. Drag or tap side by side to stitch together four that belong together.',
      },
      {
        title: 'One word away',
        body: 'Get three of a group right and Word Tray tells you: "3 of 4 match, 1 word away!"',
      },
      {
        title: 'Three needles',
        body: 'Each wrong guess costs a needle, and you have 3. Find all four groups before they run out.',
      },
      {
        title: 'Ask Bobbin',
        body: 'Stuck? Every board comes with one free hint. Bobbin names one of the groups or shows you two words that belong together.',
      },
    ],
    tiersTitle: 'Free to play. One unlock for everything.',
    tiers: [
      {
        name: 'Free',
        perks: [
          'A Daily Tray every day',
          '15 numbered Quilts to play at your own pace',
          "The Archive's last 30 days: today and any day you played",
          'One hint a board',
          '4 themes to start, and 48 more to earn through play. Themes are never sold.',
        ],
      },
      {
        name: 'Lifetime Unlock',
        highlighted: true,
        perks: [
          'All 90 categories in all 15 languages, and the categories we add later',
          'Endless Quilts from #16 on',
          'The full 12-month Archive',
          'Unlimited hints',
        ],
      },
    ],
    tiersNote: "One-time purchase. No subscription. In the app's shop.",
    fairPoints: [
      {
        title: 'Ads only when you ask',
        body: 'An ad only plays when you choose to watch one, for an extra hint, a bonus puzzle or one more needle.',
      },
      {
        title: 'No account',
        body: 'Your progress, streaks and themes stay on your device. Wi-Fi and Bluetooth are used only when you host or join a race.',
      },
    ],
  },
  {
    published: true,
    category: 'game',
    slug: 'couch-spy',
    name: 'Couch Spy',
    pageTitle: 'Couch Spy: Imposter Word Game',
    metaDescription:
      'Couch Spy is an offline imposter word party game from Karello Studio. Pass one phone or link nearby over Wi-Fi and Bluetooth across 15 languages.',
    tagline: 'One secret word. One spy at the table.',
    railSummary: 'One secret word. One spy at the table.',
    lede: 'An offline imposter word party game for 3-12 friends. Pass one phone around the couch or link up to 8 nearby over Wi-Fi and Bluetooth, with 100 curated categories across 15 languages.',
    status: 'beta',
    statusLabel: 'iOS Beta · TestFlight',
    icon: '/assets/couch-spy-icon.png',
    shareImage: '/assets/couch-spy/couch-spy-share.png',
    shareAlt: 'Couch Spy: one secret word, one spy at the table, coming soon.',
    storeLinks: {
      testflight: 'https://testflight.apple.com/join/jNGm7dHk',
    },
    heroMedia: {
      kind: 'image',
      src: '/assets/couch-spy/peek.jpg',
      alt: "Couch Spy's secret peek screen: holding the agent's trench coat open to see the secret word Cello inside the stitched pocket card",
      caption: 'Plate 01 · Secret peek card',
    },
    features: [
      {
        title: 'One phone or nearby rooms',
        body: 'Pass a single phone around 3-12 players, or host a local room for up to 8 phones over Wi-Fi and Bluetooth (Bluetooth alone links up to 4). No internet or account.',
      },
      {
        title: 'Spy & Split Word',
        body: 'In Spy, everyone shares a secret word while the spy sees the category or nothing at all. In Split Word, the odd one holds a close related word.',
      },
      {
        title: '100 categories in 15 languages',
        body: 'Arabic, Dutch, English, French, German, Hebrew, Indonesian, Italian, Persian, Polish, Portuguese, Russian, Spanish, Swedish and Turkish. Pick any deck language independently.',
      },
      {
        title: '50 coats to collect',
        body: 'Crack 12 local Case files to unlock 49 more night and daylight trench coats alongside Sodium Mist in the Wardrobe, each recolouring the whole game. Coats are never sold.',
      },
    ],
    shotsDir: '/assets/couch-spy/',
    phoneShots: COUCH_SPY_PHONE,
    howTitle: 'How a round works',
    howSteps: [
      {
        title: 'Hold to peek',
        body: "Hold to open the agent's coat and read your stitched silk card, then lock and pass the phone. Card boxes match across every role so nobody peeks a tell.",
      },
      {
        title: 'Give one clue each',
        body: 'Starting from the spotlight player, say one word out loud around the table without handing the secret word to someone bluffing.',
      },
      {
        title: 'Point & accuse',
        body: 'Vote together on the suspect. Ties move to a runoff: tie again and the spy walks clean away.',
      },
      {
        title: 'Last shot at the word',
        body: 'Caught? If enabled, the spy gets one final out-loud guess to steal the round cleanly.',
      },
    ],
    tiersTitle: 'Free to play. One unlock for everything.',
    tiers: [
      {
        name: 'Free',
        perks: [
          '7 everyday categories across all 15 word languages',
          'Both modes (Spy with 1 spy, and Split Word)',
          '1-Phone Pass & Play for 3-12 players and Nearby Rooms up to 8 phones',
          'Borrow any locked category for one round with an optional G-rated ad',
          'All 50 Wardrobe coats unlockable through Case files',
        ],
      },
      {
        name: 'All-In Lifetime',
        highlighted: true,
        perks: [
          'All 100 curated categories in every language',
          '2 spies at 6+ players, 3 spies at 9+ players',
          'Host unlocks share every category in Nearby Rooms',
          'Zero ad prompts anywhere in the game',
        ],
      },
    ],
    tiersNote: "One-time purchase. No subscription. In the app's Categories screen.",
    fairPoints: [
      {
        title: 'Ads only when you ask',
        body: 'An ad only starts when you choose to borrow a locked category for a round. Every ad request is child-directed, with no personal tracking.',
      },
      {
        title: 'No account',
        body: 'Your settings, coats and case files stay on your device. Wi-Fi and Bluetooth are used only when hosting or joining a nearby room.',
      },
    ],
  },
  {
    published: false,
    category: 'game',
    slug: 'sumicross',
    name: 'Sumicross',
    pageTitle: 'Sumicross: Mini Crossword',
    metaDescription:
      'Calm 7x7 mini crosswords offline in 15 languages from Karello Studio. Category clues, 8 letter tiles, Daily & Archive, and zero timers. Coming soon.',
    tagline: 'Calm 7×7 mini crosswords in sumi ink.',
    railSummary: 'Calm 7×7 mini crosswords in sumi ink.',
    lede: 'Untimed 7×7 crosswords in deep Night Ensō ink and warm washi paper. Pick a clue with a clear category and one-sentence rule, place ink tiles from an 8-letter tray, and watch crossing letters lock cleanly as you go.',
    status: 'soon',
    statusLabel: 'Coming soon',
    icon: '/assets/sumicross-icon.png',
    shareImage: '/assets/sumicross/sumicross-share.png',
    shareAlt: 'Sumicross: calm 7x7 mini crosswords in sumi ink.',
    storeLinks: {},
    heroMedia: {
      kind: 'image',
      src: '/assets/sumicross/board.jpg',
      alt: 'A Sumicross 7x7 puzzle in Night Enso: solved ink clues, crossing lock dots, a vermilion active cursor and an 8-letter tile tray',
      caption: 'Plate 01 · Night Ensō grid',
    },
    features: [
      {
        title: 'Clear clues, 8 letter tiles',
        body: 'Every clue pairs a real category with a plain one-sentence rule instead of obscure trivia. Place ink tiles from an 8-tile tray to finish each answer.',
      },
      {
        title: '100% offline & untimed',
        body: 'No countdown clocks, no energy bars, and no internet connection required. All word packs stay bundled right on your device.',
      },
      {
        title: '15 languages, full RTL',
        body: 'Play in English, German, French, Spanish, Italian, Dutch, Portuguese, Polish, Swedish, Turkish, Indonesian, Russian, Arabic, Persian and Hebrew with proper RTL mirroring.',
      },
      {
        title: '52 Sumi-e looks, earned by play',
        body: 'Begin with Night Ensō and Morning Washi, then unlock 48 additional dark and light paper palettes by earning 24 solo Hanko Seal achievements, never sold separately.',
      },
    ],
    shotsDir: '/assets/sumicross/',
    phoneShots: SUMICROSS_PHONE,
    tabletShots: SUMICROSS_TABLET,
    tabletDims: { width: 1400, height: 965 },
    howTitle: 'How it plays',
    howSteps: [
      {
        title: 'Pick any clue',
        body: 'Tap an across or down row on the 7×7 grid. A subtle vermilion cursor marks your next square alongside the category and one-sentence clue.',
      },
      {
        title: 'Place 8 tiles',
        body: 'Tap ink tiles to fill unlocked squares, or type directly on a hardware keyboard. Shuffle or Clear drafts at any time.',
      },
      {
        title: 'Intersections lock',
        body: 'Solved words contrast cleanly in ink weight, and shared squares lock automatically with a corner dot for intersecting clues.',
      },
      {
        title: 'Fair tries & keepsakes',
        body: 'Each board starts with 4 fair tries, 1 free hint and an always-free Retry. Finish a board to save its shareable Keepsake card.',
      },
    ],
    tiersTitle: 'Free to play. One unlock for everything.',
    tiers: [
      {
        name: 'Free',
        perks: [
          '24 curated Starter categories across all 15 languages',
          'Numbered Levels along a quiet brush path at your own pace',
          'Daily puzzle + recent 7-day Archive & streak tracker',
          '4 fair tries, 1 free hint per board, and always-free Retry',
          '4 starter looks + 48 paper looks earned via 24 Hanko Seals',
        ],
      },
      {
        name: 'Lifetime Pass',
        highlighted: true,
        perks: [
          'All 90 categories in all 15 languages',
          'Full 365-day Daily Archive',
          'Zero ad prompts forever for rescues and hints',
        ],
      },
    ],
    tiersNote: "One-time purchase. No subscription. In the app's Pass gallery.",
    fairPoints: [
      {
        title: 'Ads only when you ask',
        body: "An optional, child-directed rewarded ad plays only when you choose one for extra tries or a hint, and never with Lifetime.",
      },
      {
        title: 'No account',
        body: 'Every puzzle pack and all progress, streaks and looks stay on your device with zero accounts or servers.',
      },
    ],
  },
  {
    published: false,
    category: 'game',
    slug: 'browcard',
    name: 'Browcard',
    pageTitle: 'Browcard: Charades Party Game',
    metaDescription:
      'Offline forehead, acting and reverse party charades in 15 languages from Karello Studio. 20 bundled decks, 2-8 phone Nearby Rooms, custom decks, and zero forced ads. Coming soon.',
    tagline: 'Forehead, Act & Reverse party charades in Gallery Slate.',
    railSummary: 'Forehead, Act & Reverse party charades.',
    lede: 'Hold the phone to your forehead and tilt to score, pass a phone around the table for silent acting, or flip into Reverse so the whole room acts at once. Everything runs offline in 15 languages with zero accounts.',
    status: 'soon',
    statusLabel: 'Coming soon',
    icon: '/assets/browcard-icon.png',
    shareImage: '/assets/browcard/browcard-share.png',
    shareAlt: 'Browcard: Forehead, Act & Reverse party charades in 15 languages.',
    storeLinks: {},
    heroMedia: {
      kind: 'image',
      src: '/assets/browcard/home.jpg',
      alt: 'Browcard Home screen in Gallery Slate: Play card with Forehead, Act and Reverse modes, Decks, Nearby Room, and Custom deck buttons',
      caption: 'Plate 01 · Gallery Slate Home',
    },
    features: [
      {
        title: 'Forehead tilt, Act & Reverse',
        body: 'Tilt down for Got it and tilt up to Pass in Forehead mode, tap through prompts face-to-face in Act, or turn on Reverse so the whole group acts for one guesser.',
      },
      {
        title: '100% offline & zero accounts',
        body: 'Every prompt deck, custom card, and round recap stays right on your device. No sign-ups, no energy meters, and no waiting on a server at the party.',
      },
      {
        title: '15 languages with native RTL',
        body: 'Play in English, German, French, Spanish, Italian, Dutch, Portuguese, Polish, Swedish, Turkish, Indonesian, Russian, Arabic, Persian and Hebrew with full right-to-left layout.',
      },
      {
        title: '2 to 8 phones over Nearby Rooms',
        body: 'Link friends across nearby iOS and Android devices over local Wi-Fi or Bluetooth so actors see secret prompt cards synced round by round.',
      },
    ],
    shotsDir: '/assets/browcard/',
    phoneShots: BROWCARD_PHONE,
    tabletShots: BROWCARD_TABLET,
    tabletDims: { width: 1400, height: 1050 },
    howTitle: 'Built for real living rooms',
    howSteps: [
      {
        title: 'Adjustable pace & delay',
        body: 'Set round timers from 30 to 120 seconds and tune card-switch delay so kids and fast teams never skip two cards by accident.',
      },
      {
        title: 'Act, Sound & Describe filters',
        body: 'Browse 20 bundled decks tagged by play style, or mix and filter directly on the Decks board before starting a round.',
      },
      {
        title: 'Custom word decks',
        body: 'Write inside jokes, classroom vocabulary, or family topics into your own reusable decks, stored locally with zero limits.',
      },
      {
        title: 'Five paper looks',
        body: 'Switch effortlessly between dark and warm-paper palettes: Gallery Slate, Gallery Bone, Obsidian Ochre, Deep Sage, and Studio Paper.',
      },
    ],
    tiersTitle: 'Generous Starter decks. One unlock for all 20.',
    tiers: [
      {
        name: 'Starter',
        perks: [
          '12 Starter decks unlocked forever across all 15 languages',
          'Forehead, Act, and Reverse modes + full Nearby Rooms (2-8 phones)',
          'Custom deck builder with local save',
          'Optional G-rated rewarded ad to borrow any locked deck for a round',
          'All 5 Folded Monolith paper looks & accessibility controls',
        ],
      },
      {
        name: 'Lifetime Unlock',
        highlighted: true,
        perks: [
          'All 20 bundled decks unlocked permanently across all 15 languages',
          "Everyone in your Nearby Room uses the host's unlocked decks",
          'Zero ad prompts forever across every deck and mode',
        ],
      },
    ],
    tiersNote: 'One-time purchase. No subscription. Shared across your store family.',
    fairPoints: [
      {
        title: 'Ads only when you ask',
        body: 'There are no forced ads between rounds. An optional, child-directed rewarded ad plays only if you choose to borrow a locked deck for a round, and never with Lifetime.',
      },
      {
        title: 'No account',
        body: 'All decks, custom lists, scores and preferences stay on your device. Nearby play only connects over your local room.',
      },
    ],
  },
];

export const publishedApps = PROJECTS.filter((p) => p.published && p.category === 'app');
export const publishedGames = PROJECTS.filter((p) => p.published && p.category === 'game');
