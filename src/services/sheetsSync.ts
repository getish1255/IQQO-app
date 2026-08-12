import { Announcement, ResearchProject, TechnologyReleased, Directorate, ResearchCenter, SheetSyncConfig } from '../types/oari';
import { INITIAL_ANNOUNCEMENTS, INITIAL_PROJECTS, INITIAL_TECHNOLOGIES, INITIAL_DIRECTORATES, INITIAL_RESEARCH_CENTERS } from '../data/initialOariData';

/**
 * Robust CSV parser that handles commas inside quotes, line breaks, and trim headers.
 */
export function parseCSV(csvText: string): Record<string, string>[] {
  const lines: string[] = [];
  let currentLine = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentLine += '"';
        i++; // skip escaped quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      if (currentLine.trim()) {
        lines.push(currentLine);
      }
      currentLine = '';
    } else {
      currentLine += char;
    }
  }
  if (currentLine.trim()) {
    lines.push(currentLine);
  }

  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase().replace(/[^a-z0-9]/g, ''));
  const results: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length === 0 || values.every(v => !v.trim())) continue;

    const rowObj: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowObj[header] = values[index] ? values[index].trim() : '';
    });
    results.push(rowObj);
  }

  return results;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

/**
 * Extract Google Sheet ID from full URL or return ID as-is
 */
export function extractSpreadsheetId(inputUrlOrId: string): string {
  if (!inputUrlOrId) return '';
  const match = inputUrlOrId.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    return match[1];
  }
  return inputUrlOrId.trim();
}

/**
 * Fetch CSV text for a given sheet ID and tab name/gid via server proxy or direct fallback
 */
export async function fetchSheetTabCSV(spreadsheetId: string, sheetName: string, accessToken?: string): Promise<string> {
  const cleanId = extractSpreadsheetId(spreadsheetId);
  if (!cleanId) throw new Error('Invalid Spreadsheet ID');

  // Strategy 1: If Google OAuth accessToken is available, call Google Sheets v4 API directly
  if (accessToken) {
    try {
      const range = encodeURIComponent(sheetName);
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${cleanId}/values/${range}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (res.ok) {
        const json = await res.json();
        if (json.values && Array.isArray(json.values)) {
          return json.values.map((row: string[]) =>
            row.map(cell => `"${(cell || '').replace(/"/g, '""')}"`).join(',')
          ).join('\n');
        }
      }
    } catch (e) {
      console.warn('OAuth Sheets API fetch failed, falling back to proxy/CSV export', e);
    }
  }

  // Strategy 2: Use local Express server proxy /api/sheets/fetch-csv
  try {
    const proxyUrl = `/api/sheets/fetch-csv?sheetId=${cleanId}&sheetName=${encodeURIComponent(sheetName)}`;
    const res = await fetch(proxyUrl);
    if (res.ok) {
      return await res.text();
    }
  } catch (err) {
    console.warn('Proxy fetch error, trying direct Google export URL', err);
  }

  // Strategy 3: Direct fetch from Google docs export URL
  const directUrl = `https://docs.google.com/spreadsheets/d/${cleanId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const directRes = await fetch(directUrl);
  if (!directRes.ok) {
    throw new Error(`Could not fetch tab '${sheetName}' from Google Sheet. Make sure the sheet is shared or published to web.`);
  }
  return await directRes.text();
}

/**
 * Convert parsed CSV rows to OARI Announcements
 */
export function mapRowsToAnnouncements(rows: Record<string, string>[]): Announcement[] {
  if (!rows || rows.length === 0) return INITIAL_ANNOUNCEMENTS;

  return rows.map((row, idx) => {
    const title = row.title || row.announcementtitle || row.heading || `Announcement #${idx + 1}`;
    const titleOromo = row.titleoromo || row.oromotitle || title;
    const categoryRaw = row.category || row.type || 'Institutional Update';
    const content = row.content || row.description || row.details || '';
    const date = row.date || row.posteddate || new Date().toISOString().split('T')[0];
    const sourceLocation = row.sourcelocation || row.center || row.location || 'OARI HQ Finfinnee';
    const isUrgent = (row.isurgent || row.urgent || '').toLowerCase() === 'true' || (row.isurgent || '').toLowerCase() === 'yes';
    const imageUrl = row.imageurl || row.image || row.picture || row.photo || row.img || undefined;

    let category: Announcement['category'] = 'Institutional Update';
    if (/breakthrough/i.test(categoryRaw)) category = 'Research Breakthrough';
    else if (/technology/i.test(categoryRaw)) category = 'Technology Release';
    else if (/field/i.test(categoryRaw)) category = 'Field Day';
    else if (/proposal/i.test(categoryRaw)) category = 'Call for Proposals';

    return {
      id: `sheet-ann-${idx + 1}`,
      title,
      titleOromo,
      category,
      sourceLocation,
      date,
      content,
      isUrgent,
      imageUrl,
      sheetRowIndex: idx + 2
    };
  });
}

/**
 * Convert parsed CSV rows to Research Projects
 */
export function mapRowsToProjects(rows: Record<string, string>[]): ResearchProject[] {
  if (!rows || rows.length === 0) return INITIAL_PROJECTS;

  return rows.map((row, idx) => {
    const title = row.title || row.projecttitle || row.name || `Project #${idx + 1}`;
    const directorateName = row.directorate || row.directoratename || 'Crop Research Directorate';
    const centerName = row.center || row.centername || 'Bako Agricultural Research Center';
    const leadScientist = row.leadscientist || row.lead || row.pi || 'Dr. OARI Lead Scientist';
    const statusRaw = row.status || 'Ongoing';
    const commodities = (row.commodities || row.commodity || 'Maize, Wheat').split(',').map(s => s.trim());
    const impactSummary = row.impactsummary || row.impact || row.summary || 'Enhancing regional food security and agricultural yields.';
    const startDate = row.startdate || '2024-01-01';
    const targetCompletion = row.targetcompletion || row.enddate || '2026-12-31';
    const budgetETB = row.budgetetb || row.budget || '3,500,000';
    const fundingSource = row.fundingsource || row.funder || 'IQQO Core Budget';
    const lastUpdated = row.lastupdated || new Date().toISOString().split('T')[0];

    let status: ResearchProject['status'] = 'Ongoing';
    if (/field|testing/i.test(statusRaw)) status = 'Field Testing';
    else if (/scaling|scale/i.test(statusRaw)) status = 'Scaling Up';
    else if (/complete|done/i.test(statusRaw)) status = 'Completed';

    return {
      id: `sheet-proj-${idx + 1}`,
      title,
      directorateId: 'crop-research',
      directorateName,
      centerId: 'bako-agricultural',
      centerName,
      leadScientist,
      status,
      commodities,
      impactSummary,
      startDate,
      targetCompletion,
      budgetETB,
      fundingSource,
      lastUpdated
    };
  });
}

/**
 * Convert parsed CSV rows to Technologies Released
 */
export function mapRowsToTechnologies(rows: Record<string, string>[]): TechnologyReleased[] {
  if (!rows || rows.length === 0) return INITIAL_TECHNOLOGIES;

  return rows.map((row, idx) => {
    const name = row.name || row.technologyname || row.variety || `Technology #${idx + 1}`;
    const categoryRaw = row.category || 'Crop Variety';
    const releasingCenter = row.releasingcenter || row.center || 'Sinana Agricultural Research Center';
    const releaseYear = parseInt(row.releaseyear || row.year || '2024') || 2024;
    const targetAgroEcology = row.targetagroecology || row.ecology || 'Highland & Mid-altitude';
    const yieldPotential = row.yieldpotential || row.yield || '5.5 t/ha';
    const description = row.description || row.details || 'Released technology package by Oromia Agricultural Research Institute.';

    let category: TechnologyReleased['category'] = 'Crop Variety';
    if (/livestock|breed/i.test(categoryRaw)) category = 'Livestock Breed';
    else if (/machinery|machine|engineer/i.test(categoryRaw)) category = 'Farm Machinery';
    else if (/soil|lime|fertilizer/i.test(categoryRaw)) category = 'Soil Management';
    else if (/food|product/i.test(categoryRaw)) category = 'Food Product';
    else if (/biotech|tissue/i.test(categoryRaw)) category = 'Biotech Solution';

    return {
      id: `sheet-tech-${idx + 1}`,
      name,
      category,
      releasingCenter,
      releaseYear,
      targetAgroEcology,
      yieldPotential,
      description
    };
  });
}

/**
 * Convert parsed CSV rows to Directorates
 */
/**
 * Convert parsed CSV rows to Directorates, overlaying on INITIAL_DIRECTORATES if sheet rows are partial.
 */
export function mapRowsToDirectorates(rows: Record<string, string>[]): Directorate[] {
  if (!rows || rows.length === 0) return INITIAL_DIRECTORATES;

  const sheetDirectorates: Directorate[] = rows.map((row, idx) => {
    const name = row.name || row.directoratename || row.title || `Directorate #${idx + 1}`;
    const nameOromo = row.nameoromo || row.oromoname || name;
    const description = row.description || row.mandate || 'Oromia Agricultural Research Directorate driving specialized innovation.';
    const head = row.head || row.director || row.lead || 'Dr. OARI Directorate Director';
    const email = row.email || row.contactemail || `directorate.${idx + 1}@oari.gov.et`;
    const researchFocus = (row.researchfocus || row.focus || 'Crop Science, Yield Optimization').split(',').map(s => s.trim());
    const activeProjectsCount = parseInt(row.activeprojectscount || row.activeprojects || '5') || 5;
    const technologiesReleasedCount = parseInt(row.technologiesreleasedcount || row.techcount || '12') || 12;
    const iconName = row.iconname || row.icon || 'Sprout';

    return {
      id: row.id || `sheet-dir-${idx + 1}`,
      name,
      nameOromo,
      description,
      head,
      email,
      researchFocus,
      activeProjectsCount,
      technologiesReleasedCount,
      iconName
    };
  });

  // If the sheet provides 10 or more rows, assume it's the full catalog
  if (sheetDirectorates.length >= 10) {
    return sheetDirectorates;
  }

  // Otherwise, overlay sheet directorates on top of INITIAL_DIRECTORATES so full 10 are preserved
  const mergedMap = new Map<string, Directorate>();
  INITIAL_DIRECTORATES.forEach(d => mergedMap.set(d.id, d));
  sheetDirectorates.forEach(sd => {
    // Try to match existing by id or name
    const existingKey = Array.from(mergedMap.keys()).find(
      k => k === sd.id || mergedMap.get(k)?.name.toLowerCase() === sd.name.toLowerCase()
    );
    if (existingKey) {
      mergedMap.set(existingKey, { ...mergedMap.get(existingKey)!, ...sd, id: existingKey });
    } else {
      mergedMap.set(sd.id, sd);
    }
  });

  return Array.from(mergedMap.values());
}

/**
 * Convert parsed CSV rows to Research Centers, overlaying on INITIAL_RESEARCH_CENTERS if sheet rows are partial.
 */
export function mapRowsToCenters(rows: Record<string, string>[]): ResearchCenter[] {
  if (!rows || rows.length === 0) return INITIAL_RESEARCH_CENTERS;

  const sheetCenters: ResearchCenter[] = rows.map((row, idx) => {
    const name = row.name || row.centername || `Center #${idx + 1}`;
    const nameOromo = row.nameoromo || row.oromoname || name;
    const typeRaw = row.type || row.centertype || 'Research Center';
    const zone = row.zone || row.region || 'Oromia Region';
    const location = row.location || row.town || name;
    const establishedYear = parseInt(row.establishedyear || row.year || '1998') || 1998;
    const mandate = row.mandate || row.description || 'Agricultural research and technology dissemination.';
    const directorName = row.directorname || row.director || row.head || 'Dr. Center Director';
    const contactEmail = row.contactemail || row.email || `center.${idx + 1}@oari.gov.et`;
    const contactPhone = row.contactphone || row.phone || '+251 11 000 0000';
    const lat = parseFloat(row.lat || row.latitude || '8.5');
    const lng = parseFloat(row.lng || row.longitude || '38.8');
    const activeProjects = parseInt(row.activeprojects || '8') || 8;
    const staffCount = parseInt(row.staffcount || row.staff || '45') || 45;
    const featuredCommodities = (row.featuredcommodities || row.commodities || 'Wheat, Maize, Pulses').split(',').map(s => s.trim());

    let type: ResearchCenter['type'] = 'Research Center';
    if (/hq|headquarters/i.test(typeRaw)) type = 'HQ';
    else if (/soil/i.test(typeRaw)) type = 'Soil Center';
    else if (/engineering|machinery/i.test(typeRaw)) type = 'Engineering Center';

    return {
      id: row.id || `sheet-center-${idx + 1}`,
      name,
      nameOromo,
      type,
      zone,
      location,
      establishedYear,
      mandate,
      directorName,
      contactEmail,
      contactPhone,
      coordinates: { lat: isNaN(lat) ? 8.5 : lat, lng: isNaN(lng) ? 38.8 : lng },
      activeProjects,
      staffCount,
      featuredCommodities
    };
  });

  // If sheet provides 19 or more rows, treat as full catalog
  if (sheetCenters.length >= 19) {
    return sheetCenters;
  }

  // Otherwise, overlay sheet centers on top of INITIAL_RESEARCH_CENTERS
  const mergedMap = new Map<string, ResearchCenter>();
  INITIAL_RESEARCH_CENTERS.forEach(c => mergedMap.set(c.id, c));
  sheetCenters.forEach(sc => {
    const existingKey = Array.from(mergedMap.keys()).find(
      k => k === sc.id || mergedMap.get(k)?.name.toLowerCase() === sc.name.toLowerCase()
    );
    if (existingKey) {
      mergedMap.set(existingKey, { ...mergedMap.get(existingKey)!, ...sc, id: existingKey });
    } else {
      mergedMap.set(sc.id, sc);
    }
  });

  return Array.from(mergedMap.values());
}

/**
 * Helper to generate CSV templates for downloading or creating Google Sheets
 */
export function generateSampleCSV(type: 'announcements' | 'projects' | 'technologies' | 'directorates' | 'centers'): string {
  if (type === 'announcements') {
    return `Title,TitleOromo,Category,SourceLocation,Date,Content,IsUrgent
"New Cold-tolerant Barley Varieties Released","Sanyii Qamadii fi Garbuu Haarawaa","Technology Release","Sinana Agricultural Research Center","2026-08-12","Sinana ARC developed two barley varieties resistant to frost.","False"
"Emergency Fall Armyworm IPM Field Advisory","Akeekkachiisa Ballama Caffee Qonnaa","Research Breakthrough","Crop Protection Research Directorate","2026-08-11","Use recommended biocontrol agents across early maize plantings.","True"`;
  }
  if (type === 'projects') {
    return `Title,Directorate,Center,LeadScientist,Status,Commodities,ImpactSummary,StartDate,TargetCompletion,BudgetETB,FundingSource
"Acid Soil Reclamation using Agricultural Lime","Natural Resource Research Directorate","Nekemte Soil Research Center","Mr. Getachew Alemu","Scaling Up","Soil Lime, Fertilizer","Neutralized 12,000 hectares of high acidity soils in East Wollega.","2024-01-15","2027-12-31","9,500,000","Oromia Regional Govt"
"Coffee Berry Disease Resistant Variety Multiplication","Coffee and Tea Research Directorate","Mechara Agricultural Research Center","Dr. Chala Jidda","Ongoing","Coffee, Seedlings","Distributed 2.5M resistant seedlings to smallholder farmers.","2023-05-01","2026-11-30","6,200,000","IQQO Core"`;
  }
  if (type === 'technologies') {
    return `Name,Category,ReleasingCenter,ReleaseYear,TargetAgroEcology,YieldPotential,Description
"Bako Yellow Hybrid Maize (BH-661)","Crop Variety","Bako Agricultural Research Center","2023","Sub-humid mid-altitude","10.2 t/ha","Drought resilient yellow hybrid with high protein quality."
"Holeta Queen Bee Breeder Strain","Livestock Breed","Holeta Bee Research Center","2024","All Oromia highlands","35 kg honey/hive","High propolis gatherer and gentle temperament."`;
  }
  if (type === 'directorates') {
    return `Name,NameOromo,Head,Email,ResearchFocus,ActiveProjectsCount,TechnologiesReleasedCount,Description
"Crop Research Directorate","Qaqqaba Qorannoo Biqiltuu","Dr. Gemechu Keneni","crop.directorate@oari.gov.et","Cereals, Pulses, Oil crops","18","42","Directing regional crop breeding and agronomic performance trials."
"Livestock & Fisheries Directorate","Qorannoo Beeyladaa fi Qubannoo Beeyladaa","Dr. Tadesse Birhanu","livestock@oari.gov.et","Dairy, Poultry, Animal Health","12","15","Enhancing livestock genetic productivity and animal health."`;
  }
  return `Name,NameOromo,Type,Zone,Location,EstablishedYear,Mandate,DirectorName,ContactEmail,ContactPhone,ActiveProjects,StaffCount,FeaturedCommodities
"Bako Agricultural Research Center","Wiirtuu Qorannoo Qonnaa Baakoor","Research Center","West Shewa","Bako Town","1968","Highland & mid-altitude crop breeding & farm mechanization","Dr. Desta Fekadu","bako.arc@oari.gov.et","+251 57 665 0012","14","85","Maize, Lime, Poultry"
"Sinana Agricultural Research Center","Wiirtuu Qorannoo Qonnaa Sinaanaa","Research Center","Bale Zone","Robe / Sinana","1986","Highland wheat, barley, and pulse crop innovation","Dr. Worku Abebe","sinana.arc@oari.gov.et","+251 22 661 0044","16","92","Durum Wheat, Barley, Faba Bean"`;
}
