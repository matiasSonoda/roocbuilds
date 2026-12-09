export const BUILD_FORM_DEFAULT_VALUES = {
  title: '',
  author: '',
  jobClass: '',
  buildType: '',
  server: '',
  isVideo: false,
  content: '',
};

export const JOB_CLASSES = [
  'Lord Knight',
  'Paladin',
  'Sniper',
  'Minstrel',
  'Gypsy',
  'Assasin Cross',
  'Stalker',
  'High Priest',
  'Champion',
  'High Wizzard',
  'Professor',
  'Mastersmith',
  'Biochemist',
  'Summoner',
  'Rebellion'
];

export const LANGUAGE_CODES = { English: 'en', Portuguese: 'pt', Spanish: 'es' };
export const LANGUAGE = Object.keys(LANGUAGE_CODES);

export function getLanguageLabel(language) {
  const name = language?.trim();
  return LANGUAGE.find(label => LANGUAGE_CODES[label] === name?.toLowerCase()) ?? name;
}

export const SERVERS = [
  { value: 'asia', label: 'Asia' },
  { value: 'america', label: 'America' },
  { value: 'unknow', label: 'Unknown' },
];

export function getServerLabel(server) {
  const name = server?.trim();
  return SERVERS.find(({ value }) => value === name?.toLowerCase())?.label ?? name;
}

export const BUILD_TYPES = [
  { value: 'PVE', label: 'PvE (MVP)' },
  { value: 'PVP', label: 'PvP (Player vs Player)' },
  { value: 'WOE', label: 'Woe (War of Emperium)' },
];

export const SANITIZE_BUILD_CONTENT_OPTIONS = {
  ALLOWED_TAGS: [
    'p',
    'h1',
    'h2',
    'h3',
    'h4',
    'strong',
    'em',
    'u',
    's',
    'mark',
    'ul',
    'ol',
    'li',
    'img',
    'iframe',
  ],
  ALLOWED_ATTR: [
    'src',
    'alt',
    'class',
    'width',
    'height',
    'allow',
    'allowfullscreen',
    'frameborder',
    'referrerpolicy',
    'title',
  ],
};
