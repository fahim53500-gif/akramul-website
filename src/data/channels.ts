import { Channel, CountryInfo } from '../types/tv';

export const SAMIYA_CHANNEL: Channel = {
  id: 'samiya-ch-001',
  number: '001',
  name: 'SAMIYA SMART LIVE TV+ স্বাগতম ও বিশেষ সম্মাননা',
  countryCode: 'ALL',
  countryName: 'Global Flagship',
  category: 'Special Tribute',
  streamUrl: '',
  quality: '4K UHD+',
  description:
    'সামিয়া স্মার্ট লাইভ টিভি প্লাস-এর প্রথম চ্যানেল — সামিয়ার অনন্য ব্যক্তিত্ব, মেধা ও সৌন্দর্যের বিশেষ প্রশংসা এবং লাইভ টিভি ডাউনলোড লিংক।',
  isTributeChannel: true,
};

export const COUNTRIES: CountryInfo[] = [
  { code: 'ALL', name: 'All Countries', nativeName: 'সকল দেশ', region: 'Global', flag: '🌍' },
  { code: 'bd', name: 'Bangladesh', nativeName: 'বাংলাদেশ', region: 'South Asia', flag: '🇧🇩' },
  { code: 'in', name: 'India', nativeName: 'ভারত', region: 'South Asia', flag: '🇮🇳' },
  { code: 'pk', name: 'Pakistan', nativeName: 'পাকিস্তান', region: 'South Asia', flag: '🇵🇰' },
  { code: 'sa', name: 'Saudi Arabia', nativeName: 'সৌদি আরব', region: 'Middle East', flag: '🇸🇦' },
  { code: 'ae', name: 'United Arab Emirates', nativeName: 'সংযুক্ত আরব আমিরাত', region: 'Middle East', flag: '🇦🇪' },
  { code: 'qa', name: 'Qatar', nativeName: 'কাতার', region: 'Middle East', flag: '🇶🇦' },
  { code: 'gb', name: 'United Kingdom', nativeName: 'যুক্তরাজ্য', region: 'Europe', flag: '🇬🇧' },
  { code: 'us', name: 'United States', nativeName: 'যুক্তরাষ্ট্র', region: 'Americas', flag: '🇺🇸' },
  { code: 'ca', name: 'Canada', nativeName: 'কানাডা', region: 'Americas', flag: '🇨🇦' },
  { code: 'au', name: 'Australia', nativeName: 'অস্ট্রেলিয়া', region: 'Oceania', flag: '🇦🇺' },
  { code: 'tr', name: 'Turkey', nativeName: 'তুরস্ক', region: 'Middle East', flag: '🇹🇷' },
  { code: 'jp', name: 'Japan', nativeName: 'জাপান', region: 'East Asia', flag: '🇯🇵' },
  { code: 'kr', name: 'South Korea', nativeName: 'দক্ষিণ কোরিয়া', region: 'East Asia', flag: '🇰🇷' },
  { code: 'de', name: 'Germany', nativeName: 'জার্মানি', region: 'Europe', flag: '🇩🇪' },
  { code: 'fr', name: 'France', nativeName: 'ফ্রান্স', region: 'Europe', flag: '🇫🇷' },
  { code: 'es', name: 'Spain', nativeName: 'স্পেন', region: 'Europe', flag: '🇪🇸' },
  { code: 'it', name: 'Italy', nativeName: 'ইতালি', region: 'Europe', flag: '🇮🇹' },
  { code: 'my', name: 'Malaysia', nativeName: 'মালয়েশিয়া', region: 'Southeast Asia', flag: '🇲🇾' },
  { code: 'id', name: 'Indonesia', nativeName: 'ইন্দোনেশিয়া', region: 'Southeast Asia', flag: '🇮🇩' },
  { code: 'sg', name: 'Singapore', nativeName: 'সিঙ্গাপুর', region: 'Southeast Asia', flag: '🇸🇬' },
  { code: 'br', name: 'Brazil', nativeName: 'ব্রাজিল', region: 'Americas', flag: '🇧🇷' },
  { code: 'eg', name: 'Egypt', nativeName: 'মিশর', region: 'Africa', flag: '🇪🇬' },
  { code: 'za', name: 'South Africa', nativeName: 'দক্ষিণ আফ্রিকা', region: 'Africa', flag: '🇿🇦' },
  { code: 'cn', name: 'China', nativeName: 'চীন', region: 'East Asia', flag: '🇨🇳' },
  { code: 'ru', name: 'Russia', nativeName: 'রাশিয়া', region: 'Europe', flag: '🇷🇺' },
];

// Curated reliable public free-to-air HLS streams across regions
export const CURATED_CHANNELS: Omit<Channel, 'number'>[] = [
  {
    id: 'curated-aljazeera-en',
    name: 'Al Jazeera English HD',
    countryCode: 'qa',
    countryName: 'Qatar',
    category: 'World News',
    streamUrl: 'https://live-hls-web-aje.getaj.net/AJE/01.m3u8',
    quality: 'HD+ CLEAR',
    description: '24/7 Live International News & Global Affairs in HD+ Clear.',
  },
  {
    id: 'curated-aljazeera-ar',
    name: 'Al Jazeera Arabic HD',
    countryCode: 'qa',
    countryName: 'Qatar',
    category: 'World News',
    streamUrl: 'https://live-hls-web-aja.getaj.net/AJA/01.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Live Middle East and Global News Broadcast.',
  },
  {
    id: 'curated-france24-en',
    name: 'France 24 English HD',
    countryCode: 'fr',
    countryName: 'France',
    category: 'World News',
    streamUrl: 'https://static.france24.com/live/F24_EN_HI_HLS/live_web.m3u8',
    quality: 'HD+ CLEAR',
    description: 'International News, Culture & European Coverage.',
  },
  {
    id: 'curated-france24-fr',
    name: 'France 24 Français HD',
    countryCode: 'fr',
    countryName: 'France',
    category: 'World News',
    streamUrl: 'https://static.france24.com/live/F24_FR_HI_HLS/live_web.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Direct Live French International Television.',
  },
  {
    id: 'curated-dw-en',
    name: 'DW English (Deutsche Welle)',
    countryCode: 'de',
    countryName: 'Germany',
    category: 'News & Documentary',
    streamUrl: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Made for Minds — German International News & Science.',
  },
  {
    id: 'curated-dw-es',
    name: 'DW Español HD',
    countryCode: 'es',
    countryName: 'Spain',
    category: 'World News',
    streamUrl: 'https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Live Global News & Documentaries in Spanish.',
  },
  {
    id: 'curated-nhk-world',
    name: 'NHK World-Japan HD',
    countryCode: 'jp',
    countryName: 'Japan',
    category: 'Culture & News',
    streamUrl: 'https://nhkwlive-ojp.akamaized.net/hls/live/2003459/nhkwlive-ojp-en/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Japanese Public Broadcaster — Culture, Tech & World News.',
  },
  {
    id: 'curated-arirang',
    name: 'Arirang TV Korea HD',
    countryCode: 'kr',
    countryName: 'South Korea',
    category: 'Entertainment & News',
    streamUrl: 'https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/playlist.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Korean Wave Entertainment, K-Culture & World News.',
  },
  {
    id: 'curated-trt-world',
    name: 'TRT World HD',
    countryCode: 'tr',
    countryName: 'Turkey',
    category: 'World News',
    streamUrl: 'https://tv-trtworld.medya.trt.com.tr/master.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Live Turkish & International News Coverage.',
  },
  {
    id: 'curated-trt-avaz',
    name: 'TRT Avaz HD',
    countryCode: 'tr',
    countryName: 'Turkey',
    category: 'Culture & General',
    streamUrl: 'https://tv-trtavaz.medya.trt.com.tr/master.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Cultural and Lifestyle Programming from Turkey.',
  },
  {
    id: 'curated-makkah-tv',
    name: 'Makkah Quran Live HD',
    countryCode: 'sa',
    countryName: 'Saudi Arabia',
    category: 'Spiritual & Live',
    streamUrl: 'https://win.holol.com/live/quran/playlist.m3u8',
    quality: 'HD+ CLEAR',
    description: '24/7 Live Masjid al-Haram Broadcast from Makkah.',
  },
  {
    id: 'curated-madinah-tv',
    name: 'Madinah Sunnah Live HD',
    countryCode: 'sa',
    countryName: 'Saudi Arabia',
    category: 'Spiritual & Live',
    streamUrl: 'https://win.holol.com/live/sunnah/playlist.m3u8',
    quality: 'HD+ CLEAR',
    description: '24/7 Live Masjid an-Nabawi Broadcast from Madinah.',
  },
  {
    id: 'curated-abc-news',
    name: 'ABC News Live USA',
    countryCode: 'us',
    countryName: 'United States',
    category: 'World News',
    streamUrl: 'https://content.uplynk.com/channel/3324f2467c414329b3b0cc5cd987b6be.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Breaking US & World News Streaming Live.',
  },
  {
    id: 'curated-redbull-tv',
    name: 'Red Bull TV Sports 4K',
    countryCode: 'us',
    countryName: 'United States',
    category: 'Sports & Adventure',
    streamUrl: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
    quality: '4K UHD+',
    description: 'Live Extreme Sports, Motorsport & Music Festivals.',
  },
  {
    id: 'curated-sky-news',
    name: 'Sky News International',
    countryCode: 'gb',
    countryName: 'United Kingdom',
    category: 'World News',
    streamUrl: 'https://linear901-oo-hls0-prd-cf.delivery.skycdp.com/17501/sde-fast-skynews/master.m3u8',
    quality: 'HD+ CLEAR',
    description: 'UK & Global Breaking News Live from London.',
  },
  {
    id: 'curated-cgtn',
    name: 'CGTN Global HD',
    countryCode: 'cn',
    countryName: 'China',
    category: 'World News',
    streamUrl: 'https://news.cgtn.com/resource/live/english/cgtn-news.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Global News, Business & Science Perspectives.',
  },
  {
    id: 'curated-dd-india',
    name: 'DD India HD',
    countryCode: 'in',
    countryName: 'India',
    category: 'News & Culture',
    streamUrl: 'https://d3eyhgoylams0m.cloudfront.net/v1/manifest/93ce20f0f52760bf38be911ff4c91ed02aa2fd92/ed7bd2c7-8d10-4051-b397-2f6b90f99acb/2e9e32a4-c4f7-49c3-96d6-c4e3660c7a3f/3.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Prasar Bharati International News & Indian Culture.',
  },
  {
    id: 'curated-cna',
    name: 'CNA (Channel NewsAsia)',
    countryCode: 'sg',
    countryName: 'Singapore',
    category: 'Asia News',
    streamUrl: 'https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'Live Asian Business, Tech & Current Affairs.',
  },
  {
    id: 'curated-somoy-alt',
    name: 'Channel 24 / Bangladesh Live Feed',
    countryCode: 'bd',
    countryName: 'Bangladesh',
    category: 'Bangladesh TV',
    streamUrl: 'https://owrcovcrpy.gpcdn.net/bpk-tv/1703/output/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'বাংলাদেশের জনপ্রিয় লাইভ সংবাদ ও অনুষ্ঠানমালা।',
  },
  {
    id: 'curated-bd-btv',
    name: 'BTV World (Bangladesh Television)',
    countryCode: 'bd',
    countryName: 'Bangladesh',
    category: 'Bangladesh TV',
    streamUrl: 'https://owrcovcrpy.gpcdn.net/bpk-tv/1701/output/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'বাংলাদেশ টেলিভিশন — জাতীয় সংবাদ, সংস্কৃতি ও বিনোদন।',
  },
  {
    id: 'curated-bd-ekattor',
    name: 'Bangla Live Sports & News HD',
    countryCode: 'bd',
    countryName: 'Bangladesh',
    category: 'Bangladesh TV',
    streamUrl: 'https://owrcovcrpy.gpcdn.net/bpk-tv/1704/output/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'বাংলাদেশের সরাসরি লাইভ সম্প্রচার HD+ Clear মানের সাথে।',
  },
  {
    id: 'curated-bd-jamuna',
    name: 'Jamuna / Bangla News HD+',
    countryCode: 'bd',
    countryName: 'Bangladesh',
    category: 'Bangladesh TV',
    streamUrl: 'https://owrcovcrpy.gpcdn.net/bpk-tv/1702/output/index.m3u8',
    quality: 'HD+ CLEAR',
    description: 'বাংলাদেশের ২৪ ঘণ্টার লাইভ নিউজ ও টকশো।',
  },
];

const countryPlaylistCache = new Map<string, Omit<Channel, 'number'>[]>();

function parseM3U(m3uText: string, country: CountryInfo): Omit<Channel, 'number'>[] {
  const lines = m3uText.split(/\r?\n/);
  const parsed: Omit<Channel, 'number'>[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line.startsWith('#EXTINF:')) continue;

    const urlLine = lines[i + 1]?.trim();
    if (!urlLine || urlLine.startsWith('#') || !urlLine.startsWith('https://')) {
      continue;
    }

    const logoMatch = line.match(/tvg-logo="([^"]*)"/i);
    const groupMatch = line.match(/group-title="([^"]*)"/i);
    const commaIdx = line.lastIndexOf(',');
    const rawName = commaIdx !== -1 ? line.slice(commaIdx + 1).trim() : 'Live TV Channel';
    const cleanName = rawName.replace(/\s*\[.*?\]\s*/g, ' ').trim();

    if (!cleanName) continue;

    parsed.push({
      id: `iptv-${country.code}-${parsed.length}-${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      name: cleanName,
      countryCode: country.code,
      countryName: country.name,
      category: groupMatch?.[1]?.split(';')[0] || 'General TV',
      streamUrl: urlLine,
      quality: 'HD+ CLEAR',
      description: `${country.name} (${country.nativeName}) Free-to-Air Live Broadcast.`,
      logo: logoMatch?.[1] || undefined,
    });

    if (parsed.length >= 60) break;
  }

  return parsed;
}

export async function fetchCountryChannels(countryCode: string): Promise<Channel[]> {
  const normalized = countryCode.toLowerCase();

  if (normalized === 'all') {
    return assignChannelNumbers(CURATED_CHANNELS);
  }

  const country = COUNTRIES.find((c) => c.code === normalized) || {
    code: normalized,
    name: normalized.toUpperCase(),
    nativeName: normalized.toUpperCase(),
    region: 'World',
    flag: '📺',
  };

  const curatedForCountry = CURATED_CHANNELS.filter((c) => c.countryCode === normalized);

  if (countryPlaylistCache.has(normalized)) {
    const cached = countryPlaylistCache.get(normalized)!;
    return assignChannelNumbers([...curatedForCountry, ...cached]);
  }

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch(`https://iptv-org.github.io/iptv/countries/${normalized}.m3u`, {
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);

    if (res.ok) {
      const text = await res.text();
      const parsed = parseM3U(text, country).filter(
        (p) => !curatedForCountry.some((c) => c.streamUrl === p.streamUrl)
      );
      countryPlaylistCache.set(normalized, parsed);
      const merged = [...curatedForCountry, ...parsed];
      if (merged.length > 0) {
        return assignChannelNumbers(merged);
      }
    }
  } catch {
    // Graceful fallback to curated streams below
  }

  if (curatedForCountry.length > 0) {
    return assignChannelNumbers(curatedForCountry);
  }

  // Fallback international feeds if specific small country list fails to fetch
  return assignChannelNumbers(CURATED_CHANNELS.slice(0, 12));
}

export function assignChannelNumbers(list: Omit<Channel, 'number'>[]): Channel[] {
  const numbered: Channel[] = [SAMIYA_CHANNEL];
  list.forEach((item, index) => {
    const numStr = String(index + 2).padStart(3, '0');
    numbered.push({
      ...item,
      number: numStr,
    });
  });
  return numbered;
}
