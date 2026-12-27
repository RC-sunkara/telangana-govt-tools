#!/usr/bin/env node
/**
 * Sanitizes a manually downloaded OFFICIAL public NEHS Network Hospitals CSV export
 * (from nehs.telangana.gov.in) into a privacy-safe static JSON bundle for tgdesk.in.
 *
 * Privacy / Legal Safeguards:
 * - Zero automated scraping: runs strictly on a local CSV file provided by the maintainer.
 * - Strict institutional allow-list: DROPS personal names, Aarogya Mithra/MEDCO contacts,
 *   10-digit mobile numbers, and email addresses (DPDP Act 2023 alignment).
 * - Adds prominent EHCT source attribution & lastUpdated date.
 *
 * Usage:
 *   node scripts/build-nehs-hospitals.mjs data/raw/nehs-hospitals.csv
 */
import fs from 'node:fs';
import path from 'node:path';

const inputPath = process.argv[2];
if (!inputPath || !fs.existsSync(inputPath)) {
  console.error('Usage: node scripts/build-nehs-hospitals.mjs <path-to-official-csv>');
  process.exit(1);
}

// Minimal RFC-4180 CSV parser (handles quoted commas, escaped quotes, CRLF/LF)
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.length > 0));
}

function scrubPersonalInfo(str) {
  if (!str) return '';
  return str
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '') // emails
    .replace(/\b(?:\+91[\s-]?)?[6-9]\d{9}\b/g, '') // 10-digit Indian mobile numbers
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function pickCol(headerMap, candidates) {
  for (const key of Object.keys(headerMap)) {
    if (candidates.some((re) => re.test(key))) return headerMap[key];
  }
  return -1;
}

const rawText = fs.readFileSync(inputPath, 'utf8').replace(/^\uFEFF/, '');
const rows = parseCsv(rawText);
if (rows.length < 2) {
  console.error('CSV has no data rows.');
  process.exit(1);
}

const headerMap = {};
rows[0].forEach((h, i) => {
  headerMap[h.toLowerCase().replace(/\s+/g, ' ').trim()] = i;
});

const idxName = pickCol(headerMap, [/hospital\s*name/, /^name$/, /institution/]);
const idxDistrict = pickCol(headerMap, [/district/]);
const idxType = pickCol(headerMap, [/hospital\s*type/, /category/, /^type$/, /govt|private/]);
const idxNabh = pickCol(headerMap, [/nabh/, /accredit/]);
const idxAddress = pickCol(headerMap, [/address/, /location/]);
const idxPin = pickCol(headerMap, [/pin\s*code/, /^pin$/, /postal/]);
const idxSpec = pickCol(headerMap, [/specialit/, /specialty/, /services/]);

if (idxName === -1 || idxDistrict === -1) {
  console.error('Missing required Hospital Name or District column. Headers found:', Object.keys(headerMap));
  process.exit(1);
}

const hospitals = [];
for (let r = 1; r < rows.length; r++) {
  const row = rows[r];
  const name = scrubPersonalInfo(row[idxName] || '');
  const district = scrubPersonalInfo(row[idxDistrict] || '');
  if (!name || !district) continue;

  const rawType = (idxType >= 0 ? row[idxType] : '') || '';
  const type = /\b(gov|govt|government|public|district|area|chc|phc|teaching)\b/i.test(rawType) || /\b(govt|government|ggh|area hospital|district hospital|chc|phc|nims|osmania|gandhi|mgm)\b/i.test(name)
    ? 'Govt'
    : 'Private';

  const rawNabh = (idxNabh >= 0 ? row[idxNabh] : '') || '';
  const nabh = /\bnabh\b/i.test(rawNabh) && !/\bnon[\s-]*nabh\b/i.test(rawNabh);

  const address = scrubPersonalInfo(idxAddress >= 0 ? row[idxAddress] : '');
  const explicitPin = idxPin >= 0 ? (row[idxPin] || '').replace(/\D/g, '') : '';
  const addrPinMatch = address.match(/\b(50[0-9]{4})\b/);
  const pincode = /^50\d{4}$/.test(explicitPin)
    ? explicitPin
    : addrPinMatch
      ? addrPinMatch[1]
      : null;

  const specialties = scrubPersonalInfo(idxSpec >= 0 ? row[idxSpec] : '');

  hospitals.push({
    id: r,
    name,
    type,
    nabh,
    district,
    ...(address ? { address } : {}),
    ...(pincode ? { pincode } : {}),
    ...(specialties ? { specialties } : {}),
  });
}

const today = new Date().toISOString().slice(0, 10);
const output = {
  source: 'Employee Health Care Trust, Govt. of Telangana (nehs.telangana.gov.in)',
  lastUpdated: today,
  count: hospitals.length,
  hospitals,
};

const outPath = path.join(process.cwd(), 'public', 'data', 'nehs-hospitals.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf8');

const serialized = JSON.stringify(output);
const leakedMobiles = serialized.match(/\b[6-9]\d{9}\b/g) || [];
const withPins = hospitals.filter((h) => h.pincode).length;
console.log(
  JSON.stringify(
    {
      outPath,
      count: hospitals.length,
      withPincodes: withPins,
      lastUpdated: today,
      potentialMobileMatchesRemaining: leakedMobiles.length,
    },
    null,
    2
  )
);
