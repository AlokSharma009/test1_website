// Dynamic Relationship Milestone Data & Romance Engine

export const MILESTONE_TIERS = [
  {
    month: 1,
    title: "The Spark of Forever",
    subtitle: "1 Month of Pure Magic",
    badge: "✨ The Honeymoon Spark",
    symbol: "💖",
    gemstone: "Rose Quartz",
    themeQuote: "Every second with you feels like a new beginning filled with butterflies.",
    letter: (p1, p2) => 
      `My dearest ${p2},\n\nCan you believe it has already been 30 beautiful days since our story began? From the very first glance and our first conversation, my world has shifted in the most enchanting way. Thank you for filling this past month with endless laughter, late-night talks, and sweet butterflies. Here is to month one of our infinite journey together. I love you, ${p1}.`,
    vows: "I promise to cherish every butterfly and smile you give me each day.",
    vibeTag: "Sweet & Fresh"
  },
  {
    month: 2,
    title: "The Sweet Blossom",
    subtitle: "2 Months of Unfolding Love",
    badge: "🌸 Springtime Heart",
    symbol: "🌷",
    gemstone: "Moonstone",
    themeQuote: "Like blossoms in the spring sun, our bond grows deeper with each passing sunrise.",
    letter: (p1, p2) => 
      `Dearest ${p2},\n\nTwo months together, and my heart still skips a beat whenever your name appears on my screen. You have made every ordinary day extraordinary. Thank you for being my favorite part of every morning and my sweetest thought every night. Forever yours, ${p1}.`,
    vows: "I promise to make you laugh on your hardest days and celebrate all your wins.",
    vibeTag: "Blooming Connection"
  },
  {
    month: 3,
    title: "The First Season",
    subtitle: "3 Months (Quarter of a Year) Together",
    badge: "🌟 Radiant Harmony",
    symbol: "✨",
    gemstone: "Aquamarine",
    themeQuote: "A whole season has turned, and my love for you has only blossomed brighter.",
    letter: (p1, p2) => 
      `Sweetest ${p2},\n\nThree wonderful months—a full season of discovering all the little things that make you so uniquely incredible. The way your eyes light up, your infectious smile, and the effortless comfort of holding your hand. Thank you for being my constant warmth. With all my love, ${p1}.`,
    vows: "I promise to always be your safe haven and your biggest fan in everything you do.",
    vibeTag: "Quarter Milestone"
  },
  {
    month: 4,
    title: "The Rhythm of Two",
    subtitle: "4 Months of Perfect Sync",
    badge: "🎶 Sweet Melody",
    symbol: "🎀",
    gemstone: "Amethyst",
    themeQuote: "In the chaos of this world, your heartbeat is my favorite song.",
    letter: (p1, p2) => 
      `My beloved ${p2},\n\nFour months in, and we have found a rhythm that is so effortlessly ours. We finish each other's sentences, share secret smiles, and turn simple moments into unforgettable memories. I am so lucky to walk beside you. Love always, ${p1}.`,
    vows: "I promise to dance with you in the kitchen and never let our melody fade.",
    vibeTag: "Soul Synchronicity"
  },
  {
    month: 5,
    title: "The Golden Glow",
    subtitle: "5 Months of Deepening Roots",
    badge: "🍯 Honey & Gold",
    symbol: "💫",
    gemstone: "Topaz",
    themeQuote: "Five months of turning dreams into shared realities and smiles into warmth.",
    letter: (p1, p2) => 
      `Darling ${p2},\n\nFive months have flown by like a golden dream. With every conversation, we build something stronger, truer, and infinitely more beautiful. You make love feel like coming home. Forever and always, ${p1}.`,
    vows: "I promise to keep learning new ways to make you smile.",
    vibeTag: "Deep Comfort"
  },
  {
    month: 6,
    title: "The Half-Year Harmony",
    subtitle: "Half a Year of Endless Love",
    badge: "🥂 Golden Half-Year",
    symbol: "💍",
    gemstone: "Ruby & Pearl",
    themeQuote: "Six whole months of falling in love with you a thousand times over.",
    letter: (p1, p2) => 
      `My everything, ${p2},\n\nHalf a year! Half a year of inside jokes, unforgettable dates, cozy hugs, and finding the missing piece of my soul in you. We've weathered busy days and celebrated sweet victories together. You aren't just my partner; you're my best friend and greatest blessing. Cheers to our 6-month milestone! All my heart, ${p1}.`,
    vows: "I promise to choose you, stand by you, and hold your hand through all of life's seasons.",
    vibeTag: "Major Milestone"
  },
  {
    month: 7,
    title: "The Lucky Constellation",
    subtitle: "7 Months of Cosmic Magic",
    badge: "🌌 Celestial Luck",
    symbol: "🌠",
    gemstone: "Sapphire",
    themeQuote: "Lucky number seven, but having you in my life is far greater than luck—it's destiny.",
    letter: (p1, p2) => 
      `Dearest ${p2},\n\nSeven months together. They say 7 is the luckiest number, but I don't believe in mere luck—I believe our souls were meant to cross paths. Thank you for bringing magic into every corner of my existence. With endless devotion, ${p1}.`,
    vows: "I promise to always remind you how truly special and cherished you are.",
    vibeTag: "Cosmic Connection"
  },
  {
    month: 8,
    title: "The Infinite Horizon",
    subtitle: "8 Months of Boundless Joy",
    badge: "♾️ Eternal Loop",
    symbol: "🦋",
    gemstone: "Emerald",
    themeQuote: "Eight turned sideways is infinity—just like the depth of our devotion.",
    letter: (p1, p2) => 
      `My love ${p2},\n\nEight months of building memories that will last a lifetime. With every shared glance, I see an infinite future of adventures, dreams, and quiet mornings together. Thank you for being my rock and my joy. Yours endlessly, ${p1}.`,
    vows: "I promise to listen with empathy, support your ambitions, and love you without limits.",
    vibeTag: "Infinity Milestone"
  },
  {
    month: 9,
    title: "The Sacred Haven",
    subtitle: "9 Months of Unshakable Trust",
    badge: "🛡️ Heart's Sanctuary",
    symbol: "🕊️",
    gemstone: "Lapis Lazuli",
    themeQuote: "Three quarters of a year together, and my love for you runs deeper than the oceans.",
    letter: (p1, p2) => 
      `Sweetest ${p2},\n\nNine months of growing together, learning together, and creating our own little sanctuary of love. With you, I am my truest self. Thank you for protecting my heart with such tenderness. Always and forever, ${p1}.`,
    vows: "I promise to be your refuge whenever the world gets loud.",
    vibeTag: "Unshakable Bond"
  },
  {
    month: 10,
    title: "A Decade of Weeks",
    subtitle: "10 Months of Pure Radiance",
    badge: "🔥 Unstoppable Flame",
    symbol: "⚡",
    gemstone: "Opal",
    themeQuote: "Ten months of laughter that echoes through time and love that knows no bounds.",
    letter: (p1, p2) => 
      `My sweetest ${p2},\n\nTen months together! It feels like just yesterday we took our first step, yet I can no longer imagine my life without your warmth. You are the fire that lights up my darkest skies. Forever yours, ${p1}.`,
    vows: "I promise to never take a single day with you for granted.",
    vibeTag: "Radiant Power"
  },
  {
    month: 11,
    title: "The Eve of One Year",
    subtitle: "11 Months — Countdown to 365 Days",
    badge: "⏳ The Golden Eve",
    symbol: "👑",
    gemstone: "Citrine",
    themeQuote: "Eleven months of perfection leading to the grandest milestone of our lives.",
    letter: (p1, p2) => 
      `My beloved ${p2},\n\nWe are standing on the eve of our first anniversary. Eleven months of pure bliss, deep companionship, and endless adventure. Thank you for making every second count. Next month we celebrate a whole year, but today I celebrate you! All my love, ${p1}.`,
    vows: "I promise to keep falling in love with you every single day of our future.",
    vibeTag: "Anniversary Eve"
  },
  {
    month: 12,
    title: "The Golden Anniversary",
    subtitle: "1 Full Year (365 Days) of Eternal Devotion",
    badge: "👑 1 Year of Pure Majesty",
    symbol: "🏆",
    gemstone: "Diamond & 24K Gold",
    themeQuote: "365 days, 52 weeks, 12 months, and 1 unforgettable love story.",
    letter: (p1, p2) => 
      `My dearest ${p2},\n\nHappy 1st Anniversary! Exactly 365 days ago, our paths merged into the greatest love story I could have ever hoped for. We have laughed through triumphs, held each other close through doubts, and created memories that sparkle in my mind like stars. You are my home, my anchor, and my future. Thank you for 12 months of perfection. Happy 1 Year, my love! Forever your soulmate, ${p1}.`,
    vows: "I promise to love you unconditionally, to stand by your side forever, and to make year two even more magical.",
    vibeTag: "1 Year Monumental"
  },
  {
    month: 18,
    title: "The 1.5-Year Symphony",
    subtitle: "18 Months of Unbreakable Resonance",
    badge: "💎 Crystal Devotion",
    symbol: "💖",
    gemstone: "Crystal Diamond",
    themeQuote: "A year and a half of unwavering devotion and pure happiness.",
    letter: (p1, p2) => 
      `My darling ${p2},\n\n18 months of sharing our lives, dreams, and hearts. You continue to amaze me with your kindness, strength, and love. Life with you is the sweetest adventure. Forever yours, ${p1}.`,
    vows: "I promise to keep building our kingdom of memories and cherish you above all else.",
    vibeTag: "18-Month Milestone"
  },
  {
    month: 24,
    title: "Two Years of Magic",
    subtitle: "2 Full Years (730 Days) of Forever Love",
    badge: "✨ Master of Hearts",
    symbol: "👑",
    gemstone: "Emerald & Platinum",
    themeQuote: "Two years, two hearts beating as one unbreakable rhythm.",
    letter: (p1, p2) => 
      `My eternal love, ${p2},\n\nHappy 2nd Anniversary! Two entire years of walking hand in hand. You have shown me what genuine partnership, deep respect, and true passion feel like. I wouldn't trade a single second of our journey for anything in the universe. Happy 24 months, my soulmate! Always yours, ${p1}.`,
    vows: "I promise to love you fiercely and protect what we have built together with my whole heart.",
    vibeTag: "2 Year Epic"
  },
  {
    month: 36,
    title: "Three Years of Legend",
    subtitle: "3 Years (1,095+ Days) of True Royalty",
    badge: "🔱 Legendary Romance",
    symbol: "🌌",
    gemstone: "Sapphire & Gold",
    themeQuote: "Three years of turning our dreams into an everlasting reality.",
    letter: (p1, p2) => 
      `My forever, ${p2},\n\nThree years of standing side by side. We have grown together, loved deeply, and proven that our bond is built to withstand time itself. Thank you for being my anchor and my greatest joy. Forever yours, ${p1}.`,
    vows: "I promise to keep dreaming with you, growing with you, and loving you through all eternity.",
    vibeTag: "3 Year Legend"
  }
];

// Helper to get or dynamically generate milestone information for ANY month count
export function getMilestoneInfo(monthsCount, p1 = "You", p2 = "Your Partner") {
  const m = Math.max(1, Math.floor(monthsCount));
  const found = MILESTONE_TIERS.find(t => t.month === m);
  if (found) {
    return {
      ...found,
      letterText: found.letter(p1, p2)
    };
  }

  // Dynamic generator for non-standard or larger numbers
  let years = Math.floor(m / 12);
  let remMonths = m % 12;
  let timeStr = "";
  if (years > 0) {
    timeStr = `${years} Year${years > 1 ? "s" : ""}${remMonths > 0 ? ` and ${remMonths} Month${remMonths > 1 ? "s" : ""}` : ""}`;
  } else {
    timeStr = `${m} Months`;
  }

  const badges = [
    "💫 Celestial Lovers", "💖 Heart of Gold", "🌌 Cosmic Connection",
    "👑 Royal Devotion", "✨ Stardust Odyssey", "💎 Diamond Harmony"
  ];
  const badge = badges[m % badges.length];

  return {
    month: m,
    title: `Celebrating ${timeStr} of Endless Love`,
    subtitle: `${timeStr} Together and Falling Deeper Every Day`,
    badge: `${badge} (${timeStr})`,
    symbol: "💖",
    gemstone: m >= 12 ? "Diamond & Platinum" : "Rose Quartz & Pearl",
    themeQuote: `Every single one of the ${m} months spent with you has been a priceless gift to my heart.`,
    letterText: `My dearest ${p2},\n\nHappy ${timeStr} milestone! Every single day of these ${m} months has reaffirmed just how blessed I am to have you by my side. You bring peace to my storms, laughter to my days, and boundless joy to my heart. Thank you for your love, your kindness, and for walking this journey with me. Here is to our past, our present, and our infinite future together. With all my love, ${p1}.`,
    vows: "I promise to keep choosing you, loving you, and making every new month even more unforgettable than the last.",
    vibeTag: `${timeStr} Milestone`
  };
}

// Romantic Love Stats calculated based on months/days
export function calculateLoveStats(monthsCount, daysExact = null) {
  const totalDays = daysExact !== null ? daysExact : Math.round(monthsCount * 30.4375);
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;
  
  // Fun estimated romantic metrics:
  const heartbeats = Math.round(totalDays * 24 * 60 * 75); // ~75 bpm average sync
  const sharedSmiles = Math.round(totalDays * 18);
  const hugsShared = Math.round(totalDays * 7.5);
  const kissesShared = Math.round(totalDays * 12);
  const dreamsShared = Math.round(totalDays * 3.2);
  const orbitalKm = Math.round(totalDays * 2.57 * 1000000); // Earth orbit around Sun (~2.57M km/day)

  return {
    totalDays,
    totalHours,
    totalMinutes,
    heartbeats: heartbeats.toLocaleString(),
    sharedSmiles: sharedSmiles.toLocaleString(),
    hugsShared: hugsShared.toLocaleString(),
    kissesShared: kissesShared.toLocaleString(),
    dreamsShared: dreamsShared.toLocaleString(),
    orbitalKm: (orbitalKm / 1000000).toFixed(1) + "M km"
  };
}

// Scratch / Reveal Love Vouchers for interactive fun
export const ROMANTIC_VOUCHERS = [
  { id: 1, title: "Midnight Stargazing Date", icon: "🌌", perk: "Valid for one spontaneous stargazing adventure with cozy blankets & warm drinks." },
  { id: 2, title: "Breakfast in Bed Masterpiece", icon: "🥞", perk: "Redeemable anytime for your favorite breakfast served with extra love." },
  { id: 3, title: "10-Minute Relaxing Massage", icon: "💆", perk: "Instantly relieves all stress with gentle hands & soothing background music." },
  { id: 4, title: "Chef's Candlelit Dinner", icon: "🍷", perk: "A romantic homemade or favorite restaurant dinner fully planned for you." },
  { id: 5, title: "One Secret Wish Granted", icon: "✨", perk: "Good for any request, surprise adventure, or movie marathon of your choice!" },
  { id: 6, title: "Unlimited Cuddle Session", icon: "🧸", perk: "Zero distractions, phones away, 100% warm embrace." }
];

// Romantic Compliments Generator
export const ROMANTIC_COMPLIMENTS = [
  "Your smile is the brightest constellation in my universe.",
  "Holding your hand makes everything in life feel calm and right.",
  "You are my favorite notification, my favorite hello, and my hardest goodbye.",
  "Every love song suddenly makes sense whenever I look at you.",
  "Thank you for being my greatest listener, biggest cheerleader, and sweetest dream.",
  "If I had to live my life over again, I would find you sooner so I could love you longer."
];
