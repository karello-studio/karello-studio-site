export interface ShotItem {
  file: string;
  caption: string;
  alt?: string;
}

export const THREE_PEBBLES_PHONE: ShotItem[] = [
  { file: '01-gameplay.jpg', caption: 'Line up three. Nothing is ever captured.' },
  { file: '07-nearby.jpg', caption: 'Play a friend nearby, no internet needed' },
  { file: '02-customize.jpg', caption: 'Make it yours: dozens of themes, boards and pebbles' },
  { file: '03-advanced.jpg', caption: 'Three boards, from a quick game to a deep one' },
  { file: '04-daily.jpg', caption: 'A new puzzle every day' },
  { file: '05-win-from-here.jpg', caption: 'Find the forced win' },
  { file: '06-career.jpg', caption: 'Earn belts and achievements' },
];

export const THREE_PEBBLES_TABLET: ShotItem[] = [
  { file: 'tablet-01-gameplay.jpg', caption: 'The board gets the big screen; the match sits beside it.' },
  { file: 'tablet-07-nearby.jpg', caption: 'Host a game and wait for your friend to join' },
  { file: 'tablet-02-customize.jpg', caption: 'Every look at a glance while you try them on' },
  { file: 'tablet-04-daily.jpg', caption: 'Daily Puzzle with your moves and streak alongside' },
  { file: 'tablet-06-career.jpg', caption: 'Your belt road, record and achievements on one screen' },
];

export const CATEGROVE_PHONE: ShotItem[] = [
  {
    file: 'host.jpg',
    caption: 'Host a room: friends join from their own phones',
    alt: "Hosting a room: a lit lantern hangs from a branch with four players' name tags tied around it, and a Start stamp",
  },
  {
    file: 'round.jpg',
    caption: 'One letter, every category, before the clock runs out',
    alt: 'A round with the letter B: each category on its own leaf, Bella, Boston, Brazil, Basketball, Bear and Begonia filled in, and the clock at 42 seconds',
  },
  {
    file: 'grove.jpg',
    caption: 'After each round, the grove grows with your score',
    alt: 'The grove after round 2 of 3: eight players, each a tree growing with their score',
  },
  {
    file: 'solo.jpg',
    caption: 'No one around? Play against the computer',
    alt: 'The end of a solo game: you win by 4 over the computer, and your best find is Tennis, worth 4 points',
  },
  {
    file: 'shelf.jpg',
    caption: 'Your Word Shelf keeps the words you found, letter by letter',
    alt: 'The Word Shelf: 17 words kept in rows of jars on three shelves, with Charlie on the bottom shelf',
  },
  {
    file: 'look.jpg',
    caption: 'Earn new looks by playing',
    alt: 'The Blueprint look: white ink trees on a deep blue night, with Charlie and the moon',
  },
  {
    file: 'categories.jpg',
    caption: 'Pick the categories for each game',
    alt: 'Choosing the categories: Name, City, Country, Sport, Animal, Plant, Fruit and Color, 8 of 8 picked',
  },
];

export const CATEGROVE_TABLET: ShotItem[] = [
  {
    file: 'tablet-grove.jpg',
    caption: 'The whole grove at a glance on a big screen',
    alt: 'The grove on a tablet after round 2 of 3: eight trees with their scores',
  },
  {
    file: 'tablet-host.jpg',
    caption: 'Your lantern, and the room around it',
    alt: "Hosting on a tablet: the lit lantern with the players' name tags around it and a Start stamp",
  },
  {
    file: 'tablet-shelf.jpg',
    caption: 'The Word Shelf, shelf by shelf',
    alt: 'The Word Shelf on a tablet: rows of jars on three shelves',
  },
  {
    file: 'tablet-look.jpg',
    caption: 'Your look, full size',
    alt: 'The Blueprint look on a tablet: white ink trees on a deep blue night, with Charlie',
  },
];

export const WORD_TRAY_PHONE: ShotItem[] = [
  {
    file: 'home.jpg',
    caption: 'Home: the Daily Tray on the hill, your next Quilt on the boat',
    alt: "Word Tray's Home screen: indigo cloth with a stitched house on a hill for the Daily Tray, a rust Play sail for Quilt 1, and Bobbin the mender on the shore",
  },
  {
    file: 'near-miss.jpg',
    caption: 'Three of a group right? Word Tray tells you',
    alt: 'A board with one group found and four words linked by a red thread, and the note 3 of 4 match, 1 word away!',
  },
  {
    file: 'won.jpg',
    caption: 'Find all four groups before the needles run out',
    alt: 'A finished Daily Tray: four dyed patches over the 16 words, and a Share button',
  },
  {
    file: 'race.jpg',
    caption: 'Race a friend nearby on the same board',
    alt: "A Nearby 2P Race, round 1: your board below and your opponent's progress above",
  },
  {
    file: 'race-result.jpg',
    caption: 'Most trays wins. A tie goes to fewer mistakes, then the faster time',
    alt: "The end of a race: a You Win! rosette, both players' trays, mistakes and times, and a Rematch button",
  },
  {
    file: 'persian.jpg',
    caption: '15 languages, Arabic, Persian and Hebrew included',
    alt: 'A board in Persian, laid out right to left, with one group found',
  },
  {
    file: 'sampler.jpg',
    caption: 'Stitch 24 achievements on your Sampler to earn new themes',
    alt: 'The Sampler: 11 of 24 achievements sewn in a grid of embroidered badges',
  },
  {
    file: 'archive.jpg',
    caption: 'Keep your streak and look back at past days in the Archive',
    alt: 'The Daily Tray Archive: a current streak of 6, a best of 7, and a month of days as small quilts',
  },
  {
    file: 'daylight.jpg',
    caption: 'Light themes too: Home in Aizome Day',
    alt: 'The Home screen in the light Aizome Day theme: indigo stitches on unbleached linen',
  },
];

export const WORD_TRAY_TABLET: ShotItem[] = [
  {
    file: 'tablet-home.jpg',
    caption: 'Home spread across an iPad',
    alt: "Word Tray's Home on an iPad in landscape: the hill and the Daily Tray on the left, the Play sail on the right",
  },
  {
    file: 'tablet-board.jpg',
    caption: 'The board on one half, Bobbin on the other',
    alt: "A board on an iPad in landscape, with the found groups' tags and Bobbin beside it",
  },
  {
    file: 'tablet-settings.jpg',
    caption: 'Pick the app language and the word language apart',
    alt: 'Settings on an iPad: sound, haptics and words on the left, App Language and Word Language on the right',
  },
];

export const COUCH_SPY_PHONE: ShotItem[] = [
  {
    file: 'home.jpg',
    caption: 'Home: pick a mode, player count and categories on one street corner',
    alt: "Couch Spy's Home screen in Midnight Trench: brick alley, sodium streetlamp over the player counter and trench agent, Case files and Wardrobe doorway, Spy toggle, players strip, Deal the cards, Host and Join",
  },
  {
    file: 'peek.jpg',
    caption: 'Hold to open the coat, peek at the word, let go to lock it shut',
    alt: 'Holding the coat open to reveal the stitched silk secret word card Cello in Musical Instrument, while keeping every edge uniform',
  },
  {
    file: 'clues.jpg',
    caption: 'Say one clue out loud, starting from the spotlight',
    alt: 'Six players standing on two ledges against a dark brick wall, with Maya marked Starts under a warm spotlight above the Time to vote button',
  },
  {
    file: 'vote.jpg',
    caption: 'Point together and accuse: ties go straight to a runoff',
    alt: 'Accusing Leo from the kerbstone lineup: spotlight locks on Leo above an Accuse Leo call-box button',
  },
  {
    file: 'reveal.jpg',
    caption: 'Spot the caught spy, and watch if they steal the word',
    alt: 'Reveal screen: Ana was the spy under an amber spotlight with her red Spy badge and the secret word Cello below',
  },
  {
    file: 'lobby.jpg',
    caption: 'Link up to 8 phones nearby over Wi-Fi or Bluetooth, offline',
    alt: 'Nearby Room host lobby with 3 of 8 joined players (Sam, Ana, Leo) standing on kerbstone plaques above Start',
  },
  {
    file: 'wardrobe.jpg',
    caption: 'Wear 50 coats across night and daylight themes',
    alt: 'The Wardrobe: toggles for Sound, Buzz and Motion above racks of locked and unlocked Night and Day trench coats',
  },
  {
    file: 'persian.jpg',
    caption: '15 languages, including Arabic, Persian and Hebrew',
    alt: "Couch Spy's Home screen mirrored in Persian right-to-left with Vazirmatn type and sodium lighting",
  },
  {
    file: 'daylight.jpg',
    caption: 'Daylight palettes recolour every brick, tag and coat',
    alt: "Couch Spy's Home screen in a bright daylight coat palette with crisp dark ink",
  },
];

export const SUMICROSS_PHONE: ShotItem[] = [
  {
    file: 'board.jpg',
    caption: '7×7 mini crosswords washed in sumi ink: tap any clue and spell from 8 letter tiles',
    alt: 'A Sumicross puzzle in Night Enso: a 7x7 grid with four-tier solved ink contrast, crossing lock dots, dashed draft borders, vermilion active cursor, and an 8-tile row below',
  },
  {
    file: 'home.jpg',
    caption: 'Home in Night Enso: Sora perched on the dry-brush circle above Play Level 12',
    alt: 'Sumicross Home screen in Night Enso with Sora perched on the enso brush ring, Play Level 12 hanko chop, 6d streak indicator, and bottom links for Levels, Daily, Pass and Atelier',
  },
  {
    file: 'solved.jpg',
    caption: 'Intersections lock as you solve, turning each board into a Keepsake',
    alt: 'A solved Sumicross grid on warm Morning Washi paper with distinct across, down and crossing ink tiers and a Keepsake summary footer',
  },
  {
    file: 'daily.jpg',
    caption: 'A fresh Daily board every day, plus a 365-day Archive',
    alt: "Daily and Archive calendar on warm paper showing Today's enso seal, monthly grid, streak tallies and Pass archive link",
  },
  {
    file: 'arabic.jpg',
    caption: '15 languages with full RTL mirroring, including Arabic, Persian and Hebrew',
    alt: 'A Sumicross puzzle in Arabic laid out right to left in Night Enso',
  },
  {
    file: 'levels.jpg',
    caption: 'Follow numbered Levels along a quiet brush spine at your own pace',
    alt: 'Levels screen showing numbered stepping stones along a winding dry-brush line with Starter 24 and All 90 tabs',
  },
  {
    file: 'atelier.jpg',
    caption: 'Ink Atelier: adjust sounds, music, Reduce Motion, 52 Night & Day looks and any language',
    alt: 'Ink Atelier showing Night Enso specimen tiles, audio toggles, 24 Hanko Seals progress, How to Play and language sheet trigger',
  },
  {
    file: 'celadon.jpg',
    caption: '52 craft palettes earned by playing, including Night Enso, Morning Washi and Celadon Mist',
    alt: 'Sumicross Home screen in the pale sage Celadon Mist look',
  },
];

export const SUMICROSS_TABLET: ShotItem[] = [
  {
    file: 'tablet-play.jpg',
    caption: 'Split-pane board on tablets: puzzle grid beside your clue and 8-tile tray',
    alt: 'Sumicross Play screen in landscape on an iPad: 7x7 grid on the left pane separated by a vertical brush hairline from the FISH clue, 8 letter tiles and Check button on the right',
  },
  {
    file: 'tablet-home.jpg',
    caption: 'Home balanced across wide displays and foldables',
    alt: 'Sumicross Home screen in landscape on an iPad: enso circle and perched Sora on the left, Sumicross title, Play Level 12 hanko chop and bottom nav on the right',
  },
  {
    file: 'tablet-atelier.jpg',
    caption: 'Looks, toggles and navigation balanced side by side in Ink Atelier',
    alt: 'Ink Atelier in landscape on an iPad: Night Enso specimen, language picker and audio toggles on the left, Hanko Seals, How to Play, Lifetime Pass and legal links on the right',
  },
];

export const BROWCARD_PHONE: ShotItem[] = [
  {
    file: 'home.jpg',
    caption: 'Forehead, Act and Reverse party charades from one clean Folded Monolith screen',
    alt: 'Browcard Home screen in Gallery Slate: Play card with Forehead, Act and Reverse modes, Decks counter, Nearby Room, and Custom deck button',
  },
  {
    file: 'play.jpg',
    caption: 'Forehead tilt down for Got it, tilt up to Pass, or tap in Act and Reverse mode',
    alt: 'Browcard Act round screen displaying the prompt card Flamingo above Pass and Got it action bars',
  },
  {
    file: 'decks.jpg',
    caption: '20 themed offline decks across Act, Sound and Describe categories in 15 languages',
    alt: 'Browcard Decks browser with All, Act, Sound and Describe filters and 20 themed decks starting with Animals and Actions',
  },
  {
    file: 'lobby.jpg',
    caption: 'Link 2 to 8 phones over Wi-Fi and Bluetooth Nearby Rooms for secret actor cards',
    alt: 'Browcard Nearby Room lobby showing the host player seat, active deck and turn mode controls',
  },
  {
    file: 'fa.jpg',
    caption: 'Native right-to-left layout and full deck translations across 15 bundled languages',
    alt: 'Browcard Home screen in Persian with right-to-left alignment and localized deck labels',
  },
  {
    file: 'summary.jpg',
    caption: 'Every round ends with a clean Got it vs Passed recap you can copy and share',
    alt: 'Browcard round summary screen showing 4 of 5 cards got right, passed words, Play Again and Decks buttons',
  },
  {
    file: 'settings.jpg',
    caption: 'Customize round timer, card-switch delay, 5 paper looks and 15 languages with zero account',
    alt: 'Browcard Settings in warm Gallery Bone paper look showing 5 look swatches, 15 languages, round timer and card-switch delay slider',
  },
];

export const BROWCARD_TABLET: ShotItem[] = [
  {
    file: 'tablet-home.jpg',
    caption: 'Split-screen tabletop layout on iPad, tablets and foldables',
    alt: 'Browcard Home screen in landscape on iPad with title on the left and Play, Decks, Nearby Room and Custom tiles on the right',
  },
  {
    file: 'tablet-decks.jpg',
    caption: 'Browse all 20 themed decks side by side across Act, Sound and Describe filters',
    alt: 'Browcard Decks browser in two-column landscape view on iPad showing Starter and Lifetime decks',
  },
  {
    file: 'tablet-settings.jpg',
    caption: 'Two-column Settings with paper looks, 15 languages, round timer and card delay',
    alt: 'Browcard Settings in Gallery Bone paper look in landscape two-column iPad layout',
  },
];
