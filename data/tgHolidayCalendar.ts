export interface TgHolidayItem {
  date: string;
  day: string;
  nameEN: string;
  nameTE: string;
  type: 'General Holiday' | 'IFMIS Cut-off';
}

export const TG_HOLIDAY_AND_IFMIS_CALENDAR: TgHolidayItem[] = [
  { date: '01-Jan', day: 'Thu', nameEN: "New Year's Day", nameTE: 'నూతన సంవత్సర దినోత్సవం', type: 'General Holiday' },
  { date: '14-Jan', day: 'Wed', nameEN: 'Bhogi / Makara Sankranti', nameTE: 'భోగి / మకర సంక్రాంతి', type: 'General Holiday' },
  { date: '26-Jan', day: 'Mon', nameEN: 'Republic Day', nameTE: 'గణతంత్ర దినోత్సవం', type: 'General Holiday' },
  { date: '20-Monthly', day: '—', nameEN: 'IFMIS Regular Salary Bill Lock Cut-off', nameTE: 'IFMIS నెలవారీ జీతాల బిల్లు కటాఫ్', type: 'IFMIS Cut-off' },
  { date: '25-Monthly', day: '—', nameEN: 'Treasury Supplementary & Arrear Bill Window', nameTE: 'ట్రెజరీ సప్లిమెంటరీ & బకాయి బిల్లుల గడువు', type: 'IFMIS Cut-off' },
  { date: '02-Jun', day: 'Tue', nameEN: 'Telangana Formation Day', nameTE: 'తెలంగాణ ఆవిర్భావ దినోత్సవం', type: 'General Holiday' },
  { date: '15-Aug', day: 'Sat', nameEN: 'Independence Day', nameTE: 'స్వాతంత్ర్య దినోత్సవం', type: 'General Holiday' },
  { date: '02-Oct', day: 'Fri', nameEN: 'Gandhi Jayanti', nameTE: 'గాంధీ జయంతి', type: 'General Holiday' },
];
