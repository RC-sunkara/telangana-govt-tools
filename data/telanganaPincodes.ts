/**
 * Telangana 33-District Postal PIN Prefix Mapping (500xxx – 509xxx)
 * Used for 100% browser-side, anonymous NEHS district & wellness centre lookup.
 * Minor overlaps can occur along mandal boundaries between adjacent districts.
 */
export interface TgPinPrefixInfo {
  prefix: string;
  regionEn: string;
  regionTe: string;
  districts: string[];
  wellnessCentres: string[];
}

export const TG_PIN_PREFIX_MAP: Record<string, TgPinPrefixInfo> = {
  '500': {
    prefix: '500',
    regionEn: 'Greater Hyderabad Urban Region',
    regionTe: 'గ్రేటర్ హైదరాబాద్ పట్టణ ప్రాంతం',
    districts: ['Hyderabad', 'Medchal-Malkajgiri', 'Ranga Reddy'],
    wellnessCentres: ['Khairatabad', 'Kukatpally', 'Vanasthalipuram'],
  },
  '501': {
    prefix: '501',
    regionEn: 'Ranga Reddy & Vikarabad',
    regionTe: 'రంగారెడ్డి & వికారాబాద్',
    districts: ['Ranga Reddy', 'Vikarabad'],
    wellnessCentres: ['Khairatabad', 'Kukatpally', 'Vanasthalipuram'],
  },
  '502': {
    prefix: '502',
    regionEn: 'Medak / Sangareddy Belt',
    regionTe: 'మెదక్ / సంగారెడ్డి ప్రాంతం',
    districts: ['Sangareddy', 'Medak', 'Siddipet'],
    wellnessCentres: ['Sangareddy', 'Siddipet'],
  },
  '503': {
    prefix: '503',
    regionEn: 'Nizamabad & Kamareddy',
    regionTe: 'నిజామాబాద్ & కామారెడ్డి',
    districts: ['Nizamabad', 'Kamareddy'],
    wellnessCentres: ['Nizamabad'],
  },
  '504': {
    prefix: '504',
    regionEn: 'Adilabad Zone',
    regionTe: 'ఆదిలాబాద్ జోన్',
    districts: ['Adilabad', 'Nirmal', 'Mancherial', 'Komaram Bheem Asifabad'],
    wellnessCentres: ['Adilabad'],
  },
  '505': {
    prefix: '505',
    regionEn: 'Karimnagar Zone',
    regionTe: 'కరీంనగర్ జోన్',
    districts: ['Karimnagar', 'Jagtial', 'Peddapalli', 'Rajanna Sircilla', 'Siddipet'],
    wellnessCentres: ['Karimnagar', 'Siddipet'],
  },
  '506': {
    prefix: '506',
    regionEn: 'Warangal / Hanumakonda Zone',
    regionTe: 'వరంగల్ / హనుమకొండ జోన్',
    districts: [
      'Hanumakonda',
      'Warangal',
      'Jangaon',
      'Jayashankar Bhupalpally',
      'Mulugu',
      'Mahabubabad',
    ],
    wellnessCentres: ['Warangal'],
  },
  '507': {
    prefix: '507',
    regionEn: 'Khammam & Bhadradri Zone',
    regionTe: 'ఖమ్మం & భద్రాద్రి జోన్',
    districts: ['Khammam', 'Bhadradri Kothagudem'],
    wellnessCentres: ['Khammam'],
  },
  '508': {
    prefix: '508',
    regionEn: 'Nalgonda Zone',
    regionTe: 'నల్గొండ జోన్',
    districts: ['Nalgonda', 'Suryapet', 'Yadadri Bhuvanagiri'],
    wellnessCentres: ['Nalgonda'],
  },
  '509': {
    prefix: '509',
    regionEn: 'Mahabubnagar Zone',
    regionTe: 'మహబూబ్‌నగర్ జోన్',
    districts: ['Mahabubnagar', 'Nagarkurnool', 'Wanaparthy', 'Jogulamba Gadwal', 'Narayanpet'],
    wellnessCentres: ['Mahabubnagar'],
  },
};

export const TG_ALL_DISTRICTS: string[] = [
  'Adilabad',
  'Bhadradri Kothagudem',
  'Hanumakonda',
  'Hyderabad',
  'Jagtial',
  'Jangaon',
  'Jayashankar Bhupalpally',
  'Jogulamba Gadwal',
  'Kamareddy',
  'Karimnagar',
  'Khammam',
  'Komaram Bheem Asifabad',
  'Mahabubabad',
  'Mahabubnagar',
  'Mancherial',
  'Medak',
  'Medchal-Malkajgiri',
  'Mulugu',
  'Nagarkurnool',
  'Nalgonda',
  'Narayanpet',
  'Nirmal',
  'Nizamabad',
  'Peddapalli',
  'Rajanna Sircilla',
  'Ranga Reddy',
  'Sangareddy',
  'Siddipet',
  'Suryapet',
  'Vikarabad',
  'Wanaparthy',
  'Warangal',
  'Yadadri Bhuvanagiri',
];

export type PincodeLookupStatus = 'empty' | 'partial' | 'outside_tg' | 'matched';

export interface PincodeLookupResult {
  status: PincodeLookupStatus;
  pin: string;
  info: TgPinPrefixInfo | null;
}

export function resolveTgPincode(rawInput: string): PincodeLookupResult {
  const pin = rawInput.replace(/\D/g, '').slice(0, 6);
  if (pin.length === 0) return { status: 'empty', pin, info: null };
  if (pin.length < 3) return { status: 'partial', pin, info: null };
  const prefix = pin.slice(0, 3);
  const info = TG_PIN_PREFIX_MAP[prefix] ?? null;
  if (!info) return { status: 'outside_tg', pin, info: null };
  return { status: 'matched', pin, info };
}
