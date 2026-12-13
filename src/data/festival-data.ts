export type DayNumber = 1 | 2 | 3;

export type SheetKey = "lineup" | "soundcheck" | "schedule";

export type TaskStatus = "pending" | "done";

export interface ArtistScheduleEntry {
  id: string;
  day: DayNumber;
  dateLabel: string;
  fullDateLabel: string;
  artistName: string;
  aliases?: string[];
  onStageCount: number | null;
  // Sheet 1: Artist Line-up
  genre: string;
  actType: string;
  suggestedSetTime: string;
  // Sheet 2: Sound Check Slots
  callTime: string;
  soundCheckSlot: string;
  defaultRemarks: string;
  // Sheet 3: HIFAF Music Lineup Schedule
  setDuration: string;
  timeSlot: string;
  changeOverAfter: string | null;
}

export interface DaySummary {
  day: DayNumber;
  label: string;
  shortDate: string;
  fullDate: string;
  venue: string;
  totalRuntimeSummary: string;
}

export interface DeckDocument {
  id: string;
  title: string;
  subtitle: string;
  vertical: string;
  tagline: string;
  filePath: string;
  pages: number;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  badgeColor: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  partners?: string[];
}

export const FESTIVAL_INFO = {
  shortName: "HiFAF",
  fullName: "Himachal International Film & Art Festival",
  tagline: "A Festival That Evolves",
  closingLine: "We Don't Just Host A Festival — We Make What Outlives Us",
  legacyPillars: [
    "A sound library",
    "A sculpture trail",
    "A climate archive",
    "A film catalogue",
  ],
  edition: "Manali Edition · Dec 11–13, 2026",
  venue: "Devlok, Baragrahan, Manali",
  organizer: "Oriole Entertainment",
  contacts: [
    {
      name: "Tushant Satija",
      role: "Festival Contact · Production & Artist Relations",
      phone: "7838490001",
      phoneHref: "tel:+917838490001",
    },
    {
      name: "Abhishek",
      role: "Point of Contact · Day 1 & Day 3",
      phone: "9041219579",
      phoneHref: "tel:+919041219579",
    },
    {
      name: "Navneet Singh",
      role: "Point of Contact · Day 2 & Day 3",
      phone: "7905340710",
      phoneHref: "tel:+917905340710",
    },
  ],
  dayPointsOfContact: [
    { day: "Day 1 · 11 Dec", poc: "Abhishek", phone: "9041219579" },
    { day: "Day 2 · 12 Dec", poc: "Navneet Singh", phone: "7905340710" },
    { day: "Day 3 · 13 Dec", poc: "Abhishek & Navneet Singh", phone: "Both" },
  ],
};

export const UPCOMING_SHOWS: DaySummary[] = [
  {
    day: 1,
    label: "Day 1",
    shortDate: "11th Dec",
    fullDate: "Dec 11, 2026",
    venue: "Devlok, Baragrahan, Manali",
    totalRuntimeSummary: "Total - 235 min + 65 min (changeover time) = 300 mins",
  },
  {
    day: 2,
    label: "Day 2",
    shortDate: "12th Dec",
    fullDate: "Dec 12, 2026",
    venue: "Devlok, Baragrahan, Manali",
    totalRuntimeSummary: "Total - 230 min + 70 min (changeover time) = 300 mins",
  },
  {
    day: 3,
    label: "Day 3",
    shortDate: "13th Dec",
    fullDate: "Dec 13, 2026",
    venue: "Devlok, Baragrahan, Manali",
    totalRuntimeSummary: "Total - 235 min + 65 min (changeover time) = 300 mins",
  },
];

export const ARTISTS_SCHEDULE: ArtistScheduleEntry[] = [
  // DAY 1 — 11TH DECEMBER
  {
    id: "day1-ahen-gurmoh",
    day: 1,
    dateLabel: "11th Dec",
    fullDateLabel: "Dec 11, 2026",
    artistName: "Ahen & Gurmoh",
    aliases: ["Ahen", "Gurmoh"],
    onStageCount: 2,
    genre: "Punjabi - pop",
    actType: "Intimate Set",
    suggestedSetTime: "30 mins",
    callTime: "9:25 AM",
    soundCheckSlot: "9:40 AM - 9:55 AM -- 15 mins",
    defaultRemarks: "",
    setDuration: "30 mins",
    timeSlot: "5:00 PM - 5:30 PM",
    changeOverAfter: "5:30 PM - 5:40 PM -- 10 MINS",
  },
  {
    id: "day1-renee",
    day: 1,
    dateLabel: "11th Dec",
    fullDateLabel: "Dec 11, 2026",
    artistName: "Renee",
    onStageCount: 4,
    genre: "Indian Classical",
    actType: "Intimate Set",
    suggestedSetTime: "30 mins",
    callTime: "9:00 AM",
    soundCheckSlot: "9:15 AM - 9:35 AM -- 20 mins",
    defaultRemarks: "",
    setDuration: "30 mins",
    timeSlot: "5:40 PM - 6:10 PM",
    changeOverAfter: "6:10 PM - 6:25 PM -- 15 MINS",
  },
  {
    id: "day1-burraah",
    day: 1,
    dateLabel: "11th Dec",
    fullDateLabel: "Dec 11, 2026",
    artistName: "Burraah",
    onStageCount: 4,
    genre: "POP/ Hip-Hop/ R&B",
    actType: "High Energy Set",
    suggestedSetTime: "40 mins",
    callTime: "8:20 AM",
    soundCheckSlot: "8:35 AM - 9:05 AM -- 30 mins",
    defaultRemarks: "",
    setDuration: "40 mins",
    timeSlot: "6:25 PM - 7:05 PM",
    changeOverAfter: "7:05 PM - 7:30 PM -- 25 MINS",
  },
  {
    id: "day1-ac-bhardwaj",
    day: 1,
    dateLabel: "11th Dec",
    fullDateLabel: "Dec 11, 2026",
    artistName: "AC Bhardwaj",
    aliases: ["Bhardwaj"],
    onStageCount: 9,
    genre: "Himachali Folk",
    actType: "High Energy Set",
    suggestedSetTime: "45 mins",
    callTime: "7:40 AM",
    soundCheckSlot: "7:55 AM - 8:25 AM -- 30 mins",
    defaultRemarks: "",
    setDuration: "45 mins",
    timeSlot: "7:30 PM - 8:15 PM",
    changeOverAfter: "8:15 PM - 8:30 PM -- 15 MINS",
  },
  {
    id: "day1-osho-jain",
    day: 1,
    dateLabel: "11th Dec",
    fullDateLabel: "Dec 11, 2026",
    artistName: "Osho Jain",
    aliases: ["Osho"],
    onStageCount: 6,
    genre: "Indie",
    actType: "Intimate Set",
    suggestedSetTime: "90 mins",
    callTime: "6:50 AM",
    soundCheckSlot: "7:00 AM - 7:45 AM -- 45 mins",
    defaultRemarks: "",
    setDuration: "90 mins",
    timeSlot: "8:30 PM - 10:00 PM",
    changeOverAfter: null,
  },

  // DAY 2 — 12TH DECEMBER
  {
    id: "day2-kalra-saab",
    day: 2,
    dateLabel: "12th Dec",
    fullDateLabel: "Dec 12, 2026",
    artistName: "Kalra Saab",
    aliases: ["Kalra", "Karan Kalra"],
    onStageCount: null,
    genre: "—",
    actType: "—",
    suggestedSetTime: "30 mins",
    callTime: "TBA",
    soundCheckSlot: "TBA",
    defaultRemarks: "",
    setDuration: "30 mins",
    timeSlot: "5:00 PM - 5:30 PM",
    changeOverAfter: "5:30 PM - 5:40 PM -- 10 MINS",
  },
  {
    id: "day2-tarun",
    day: 2,
    dateLabel: "12th Dec",
    fullDateLabel: "Dec 12, 2026",
    artistName: "Tarun",
    onStageCount: 4,
    genre: "Hip-hop",
    actType: "High Energy Set",
    suggestedSetTime: "30 mins",
    callTime: "9:25 AM",
    soundCheckSlot: "9:40 AM - 9:55 AM -- 15 mins",
    defaultRemarks: "",
    setDuration: "30 mins",
    timeSlot: "5:40 PM - 6:10 PM",
    changeOverAfter: "6:10 PM - 6:25 PM -- 15 MINS",
  },
  {
    id: "day2-divyam-khwaab",
    day: 2,
    dateLabel: "12th Dec",
    fullDateLabel: "Dec 12, 2026",
    artistName: "Divyam - Khwaab",
    aliases: ["Divyam", "Khwaab", "Divyam & Khwaab"],
    onStageCount: 4,
    genre: "Indie pop/ Ghazal",
    actType: "Intimate Set",
    suggestedSetTime: "40 mins",
    callTime: "9:00 AM",
    soundCheckSlot: "9:15 AM - 9:35 AM -- 20 mins",
    defaultRemarks: "",
    setDuration: "35 mins",
    timeSlot: "6:25 PM - 7:00 PM",
    changeOverAfter: "7:00 PM - 7:15 PM -- 15 MINS",
  },
  {
    id: "day2-uniyal",
    day: 2,
    dateLabel: "12th Dec",
    fullDateLabel: "Dec 12, 2026",
    artistName: "Uniyal",
    onStageCount: 5,
    genre: "UK - POP",
    actType: "High Energy Set",
    suggestedSetTime: "35 mins",
    callTime: "8:20 AM",
    soundCheckSlot: "8:35 AM - 9:05 AM -- 30 mins",
    defaultRemarks: "",
    setDuration: "30 mins",
    timeSlot: "7:15 PM - 7:45 PM",
    changeOverAfter: "7:45 PM - 8:00 PM -- 15 MINS",
  },
  {
    id: "day2-taba-chake",
    day: 2,
    dateLabel: "12th Dec",
    fullDateLabel: "Dec 12, 2026",
    artistName: "Taba Chake",
    aliases: ["Taba"],
    onStageCount: 5,
    genre: "Indie, Folk",
    actType: "Intimate Set",
    suggestedSetTime: "50 mins",
    callTime: "7:40 AM",
    soundCheckSlot: "7:55 AM - 8:25 AM -- 30 mins",
    defaultRemarks: "",
    setDuration: "40 mins",
    timeSlot: "8:00 PM - 8:40 PM",
    changeOverAfter: "8:40 PM - 8:55 PM -- 15 MINS",
  },
  {
    id: "day2-rabbi-shergil",
    day: 2,
    dateLabel: "12th Dec",
    fullDateLabel: "Dec 12, 2026",
    artistName: "Rabbi Shergil",
    aliases: ["Rabbi Shergill", "Rabbi"],
    onStageCount: 5,
    genre: "Punjabi Rock",
    actType: "High Energy Set",
    suggestedSetTime: "90 mins",
    callTime: "6:50 AM",
    soundCheckSlot: "7:00 AM - 7:45 AM -- 45 mins",
    defaultRemarks: "",
    setDuration: "65 mins",
    timeSlot: "8:55 PM - 10:00 PM",
    changeOverAfter: null,
  },

  // DAY 3 — 13TH DECEMBER
  {
    id: "day3-sumira-ajasra",
    day: 3,
    dateLabel: "13th Dec",
    fullDateLabel: "Dec 13, 2026",
    artistName: "Sumira - Ajasra",
    aliases: ["Sumira", "Ajasra", "Sumira X Ajasra"],
    onStageCount: 2,
    genre: "R&B, Sufi & Pop",
    actType: "High Energy Set",
    suggestedSetTime: "30 mins",
    callTime: "9:25 AM",
    soundCheckSlot: "9:40 AM - 9:55 AM -- 15 mins",
    defaultRemarks: "",
    setDuration: "30 mins",
    timeSlot: "5:00 PM - 5:30 PM",
    changeOverAfter: "5:30 PM - 5:50 PM -- 20 MINS",
  },
  {
    id: "day3-naalayak",
    day: 3,
    dateLabel: "13th Dec",
    fullDateLabel: "Dec 13, 2026",
    artistName: "Naalayak",
    onStageCount: 4,
    genre: "Indie Rock / Pop Rock",
    actType: "High Energy Set",
    suggestedSetTime: "45 mins",
    callTime: "8:20 AM",
    soundCheckSlot: "8:35 AM - 9:05 AM -- 30 mins",
    defaultRemarks: "",
    setDuration: "45 mins",
    timeSlot: "5:50 PM - 6:35 PM",
    changeOverAfter: "6:35 PM - 6:50 PM -- 15 MINS",
  },
  {
    id: "day3-dig-v",
    day: 3,
    dateLabel: "13th Dec",
    fullDateLabel: "Dec 13, 2026",
    artistName: "Dig V",
    aliases: ["DigV", "Digvijay"],
    onStageCount: 4,
    genre: "Indian Folk / Semi-Classical",
    actType: "Intimate Set",
    suggestedSetTime: "40 mins",
    callTime: "9:00 AM",
    soundCheckSlot: "9:15 AM - 9:35 AM -- 20 mins",
    defaultRemarks: "",
    setDuration: "45 mins",
    timeSlot: "6:50 PM - 7:35 PM",
    changeOverAfter: "7:35 PM - 7:50 PM -- 15 MINS",
  },
  {
    id: "day3-akansha-grover",
    day: 3,
    dateLabel: "13th Dec",
    fullDateLabel: "Dec 13, 2026",
    artistName: "Akansha Grover",
    aliases: ["Akanksha Grover", "Akansha"],
    onStageCount: 4,
    genre: "Ghazal set",
    actType: "Intimate Set",
    suggestedSetTime: "55 mins",
    callTime: "7:40 AM",
    soundCheckSlot: "7:55 AM - 8:25 AM -- 30 mins",
    defaultRemarks: "",
    setDuration: "50 mins",
    timeSlot: "7:50 PM - 8:40 PM",
    changeOverAfter: "8:40 PM - 8:55 PM -- 15 MINS",
  },
  {
    id: "day3-bharat-chauhan",
    day: 3,
    dateLabel: "13th Dec",
    fullDateLabel: "Dec 13, 2026",
    artistName: "Bharat Chauhan",
    aliases: ["Bharat"],
    onStageCount: 5,
    genre: "Indie",
    actType: "Intimate Set",
    suggestedSetTime: "65 mins",
    callTime: "6:50 AM",
    soundCheckSlot: "7:00 AM - 7:45 AM -- 45 mins",
    defaultRemarks: "",
    setDuration: "65 mins",
    timeSlot: "8:55 PM - 10:00 PM",
    changeOverAfter: null,
  },
];

export function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return Number.MAX_SAFE_INTEGER;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export const FESTIVAL_DECKS: DeckDocument[] = [
  {
    id: "mountains-sound-lab",
    title: "Mountains Sound Lab",
    subtitle: "Sampling the Himalayas, Composing the Future",
    vertical: "Sound & Music",
    tagline:
      "Preserving vanishing Himalayan folk instruments like the Nar Singh bugle while 12 artists compose new works in a 24-hour sprint.",
    filePath: "/decks/mountains-sound-lab.pdf",
    pages: 8,
    accentBg: "#DCEAF0",
    accentBorder: "#7FA9BA",
    accentText: "#13352D",
    badgeColor: "#2C6B80",
    highlights: [
      "Documents Kullu Valley heritage sounds including the 3-century-old Nar Singh brass bugle, Kinnauri Chappu, Nati, Algoza, Dhol & Karak Singha.",
      "Aligned with 3 government bodies: Ministry of Culture (MOC), Sangeet Natak Akademi, and IGNCA.",
      "Finals judged live at HiFAF via Audience Votes + Jury Panel, with digital archive release via first.wav / JioSaavn.",
    ],
    metrics: [
      { label: "Selected Artists", value: "12" },
      { label: "Composition Sprint", value: "24 Hours" },
      { label: "Gov. Bodies Aligned", value: "3" },
    ],
    partners: ["Audio Technology Partner", "Music Distribution Partner"],
  },
  {
    id: "reforge-himalayas",
    title: "Reforge Himalayas",
    subtitle: "From Waste to Wonder — Permanent Public Sculpture",
    vertical: "Sculpture & Sustainability",
    tagline:
      "Transforming discarded automotive and industrial waste into permanent public sculptures across Manali parks.",
    filePath: "/decks/reforge-himalayas.pdf",
    pages: 8,
    accentBg: "#DFE7D6",
    accentBorder: "#8DA37E",
    accentText: "#163526",
    badgeColor: "#48683A",
    highlights: [
      "Response to the Rohtang Glacier retreating 1.4 km over 30 years and changing the Beas River ecosystem.",
      "5 teams of engineers, sculptors, metalworkers & industrial designers transform discarded parts over 3 festival days.",
      "All 5+ sculptures remain permanently installed across Manali public parks with QR codes tracking waste diverted and glacier data.",
    ],
    metrics: [
      { label: "Sculptor Teams", value: "5 Teams" },
      { label: "Build Window", value: "3 Days" },
      { label: "Glacier Retreat", value: "1.4 km" },
    ],
    partners: ["Automobile Partner", "Sustainability Partner"],
  },
  {
    id: "colours-of-hifaf",
    title: "Colours of HiFAF",
    subtitle: "A Living Canvas of Himalayan Stories — Art as Testimony",
    vertical: "Painting & Climate Art",
    tagline:
      "On-site plein-air creation building a permanent climate archive documenting how the Himalayas are transforming.",
    filePath: "/decks/colours-of-hifaf.pdf",
    pages: 5,
    accentBg: "#F7EDB9",
    accentBorder: "#D2B954",
    accentText: "#3D3107",
    badgeColor: "#8A6D08",
    highlights: [
      "Explores four annual themes: Rivers of Himachal, Vanishing Villages, Climate Migration, and Mountain Architecture.",
      "Every canvas painted live in presence at HiFAF becomes a dated testimony in a permanent Himalayan climate archive.",
      "Open-call curated painters creating alongside musicians, sculptors, and mountain filmmakers.",
    ],
    metrics: [
      { label: "Annual Themes", value: "4 Themes" },
      { label: "Creation Mode", value: "On-Site Live" },
      { label: "Legacy", value: "Climate Archive" },
    ],
  },
  {
    id: "adventure-film",
    title: "Ride. Shoot. Edit.",
    subtitle: "The Mountain Is the Studio — Adventure Film",
    vertical: "Adventure Film",
    tagline:
      "Filmmakers hit Himalayan mountain roads at 7 AM on motorcycles with a creative brief and deliver a short film by 10 AM next morning.",
    filePath: "/decks/adventure-film-ride-shoot-edit.pdf",
    pages: 8,
    accentBg: "#F6DDD7",
    accentBorder: "#D06C5D",
    accentText: "#4A1811",
    badgeColor: "#B63A2A",
    highlights: [
      "20–30 riders and filmmakers per edition receive a motorcycle, an assigned Himalayan route, and a brand creative brief.",
      "18 hours of raw ride-and-shoot production with no sets, no controlled studios — only whatever the Himalayas reveal.",
      "Final short films premiere publicly on the closing evening of HiFAF before the audience and jury.",
    ],
    metrics: [
      { label: "Ride & Shoot", value: "18 Hours" },
      { label: "Filmmakers", value: "20–30" },
      { label: "Flag-Off", value: "7:00 AM" },
    ],
    partners: ["Automobile Partner", "Mobile / Camera Partner"],
  },
];

export const STAGE_GUIDELINES = {
  welcomeParagraphs: [
    "Welcome to Devlok, Baragrahan, Manali for the Himachal International Film & Art Festival (HiFAF) — three days where sculpture, cinema, climate painting, and Himalayan sound converge in the mountains.",
    "This live call sheet keeps every artist, band crew member, sound engineer, and stage manager aligned in real time across Artist Lineup check-ins, morning Sound Check slots, and evening Music Lineup sets from December 11 to December 13, 2026.",
  ],
  dos: [
    "Report at Devlok, Baragrahan at least 15 minutes before your morning Call Time with valid photo ID.",
    "Keep morning Sound Check slots tight (15–45 mins); your Stage Manager will coordinate line checks and monitor mixes.",
    "Respect changeover windows (10–25 mins) in the evening so every act hits their scheduled start time.",
    "Tag @hifaf and Oriole Entertainment when sharing behind-the-scenes mountain sessions and live performances.",
  ],
  donts: [
    "Do not miss your morning Sound Check call time — Manali mountain weather shifts quickly after sunset.",
    "Avoid single-use plastics on stage or in green rooms; HiFAF is built around zero-waste Himalayan stewardship.",
    "Do not bring unapproved pyrotechnics, confetti cannons, or heavy stage props without prior production clearance.",
    "Avoid extended over-runs on set durations so artist changeovers stay smooth for the audience.",
  ],
  mountainBrief: {
    title: "Manali Mountain & Stage Brief",
    subtitle: "December Temperatures · Devlok Open-Air Amphitheatre",
    palette: [
      {
        name: "Himalayan Pine & Forest",
        hex: "#13352D",
        notes: "Deep greens, woollens, textured layers",
      },
      {
        name: "Warm Parchment & Wool",
        hex: "#EAE1CE",
        notes: "Ivory, ecru, Pashmina neutrals, raw linen",
      },
      {
        name: "Terracotta & Ember",
        hex: "#C84534",
        notes: "Earth reds, burnt rust, copper accents",
      },
    ],
    tips: [
      "Morning sound checks start at 6:50 AM — expect crisp sub-5°C mountain air; wear thermal layers and gloves between line checks.",
      "Evenings run 5:00 PM – 10:00 PM outdoors; warm tonal outer layers look great under amber stage wash.",
      "Acoustic instruments should remain acclimatized near stage-side tents before set time.",
    ],
  },
};
