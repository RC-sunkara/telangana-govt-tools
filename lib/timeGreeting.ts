import { AppLang } from '@/data/uiTranslations';

export interface TimeGreetingResult {
  gesture: string;
  headline: string;
  subtext: string;
}

export function getRespectfulTimeGreeting(
  employeeName?: string,
  lang: AppLang = 'EN',
  now: Date = new Date()
): TimeGreetingResult {
  const hour = now.getHours();
  const cleanName = employeeName?.trim();

  if (lang === 'TE') {
    let timePhrase = 'శుభోదయం';
    if (hour >= 12 && hour < 17) timePhrase = 'శుభ మధ్యాహ్నం';
    else if (hour >= 17) timePhrase = 'శుభ సాయంత్రం';

    return {
      gesture: '🙏🏻',
      headline: cleanName
        ? `${timePhrase} ${cleanName} గారు (Sir/Madam)`
        : `${timePhrase} సార్ / మేడమ్`,
      subtext: 'మీ సర్వీస్ కార్డ్ & క్యాలిక్యులేటర్లు సిద్ధంగా ఉన్నాయి.',
    };
  }

  let salutation = 'Good Morning Sir/Madam';
  if (hour >= 12 && hour < 17) salutation = 'Good Afternoon Sir/Madam';
  else if (hour >= 17) salutation = 'Good Evening Sir/Madam';

  return {
    gesture: '🙏🏻',
    headline: cleanName ? `${salutation}, ${cleanName}` : salutation,
    subtext: 'Your Service Card & TG calculators are ready.',
  };
}
