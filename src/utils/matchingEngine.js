// SiteSync AI - Smart Entity Extraction & Fuzzy Matching Engine

// Levenshtein distance calculation
export function calculateLevenshteinDistance(a, b) {
  if (!a || !b) return (a || b || "").length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1).toLowerCase() === a.charAt(j - 1).toLowerCase()) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

// Normalized string similarity (0 to 1)
export function stringSimilarity(str1, str2) {
  if (!str1 || !str2) return 0;
  const s1 = str1.toLowerCase().trim();
  const s2 = str2.toLowerCase().trim();
  if (s1 === s2) return 1.0;
  const maxLen = Math.max(s1.length, s2.length);
  if (maxLen === 0) return 1.0;
  const dist = calculateLevenshteinDistance(s1, s2);
  return Math.max(0, 1 - dist / maxLen);
}

// Token set Jaccard similarity
export function tokenSimilarity(str1, str2) {
  if (!str1 || !str2) return 0;
  const cleanTokens = (str) =>
    str
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 1);

  const tokens1 = new Set(cleanTokens(str1));
  const tokens2 = new Set(cleanTokens(str2));
  if (tokens1.size === 0 || tokens2.size === 0) return 0;

  let intersection = 0;
  tokens1.forEach((t) => {
    if (tokens2.has(t)) intersection++;
  });

  const union = new Set([...tokens1, ...tokens2]).size;
  return union === 0 ? 0 : intersection / union;
}

// Extract structured attributes from free-text supervisor logs / DPRs
export function extractEntitiesFromText(rawText) {
  const text = rawText || "";
  const lower = text.toLowerCase();

  // Discipline detection
  let discipline = "General";
  if (/pipe|piping|spool|hydrotest|weld|flange|valve/i.test(lower)) {
    discipline = "Piping";
  } else if (/civil|concrete|pour|foundation|grout|rebar|mason/i.test(lower)) {
    discipline = "Civil";
  } else if (/electric|cable|tray|substation|transformer|gland|pulling/i.test(lower)) {
    discipline = "Electrical";
  } else if (/mechanic|pump|column|compressor|vessel|align|rigging|crane lift/i.test(lower)) {
    discipline = "Mechanical";
  } else if (/instrument|tubing|loop|transmitter|dcs/i.test(lower)) {
    discipline = "Instrumentation";
  } else if (/safety|hse|permit|gas test|confined/i.test(lower)) {
    discipline = "HSE";
  }

  // Location / Area detection
  let location = "Site Wide";
  if (/area\s+[a-c]/i.test(lower)) {
    const match = text.match(/area\s+[a-c]/i);
    if (match) location = match[0].toUpperCase();
  } else if (/substation|pump shelter|piperack|yard/i.test(lower)) {
    const match = text.match(/substation\s*\d*|piperack\s*\d*|pump shelter/i);
    if (match) location = match[0];
  }

  // Equipment / Line tag detection
  let tag = null;
  const lineMatch = text.match(/line\s*([0-9]+["']?[-_][a-zA-Z0-9]+)/i) || text.match(/line\s*24["']?-[a-zA-Z0-9]+/i);
  const pumpMatch = text.match(/p-\d{3}/i);
  const vesselMatch = text.match(/v-\d{3}/i);
  const foundMatch = text.match(/f-\d{3}/i);
  const trayMatch = text.match(/ele-\d{3}|pip-\d{4}|civ-\d{3}/i);

  if (lineMatch) tag = lineMatch[0];
  else if (pumpMatch) tag = pumpMatch[0].toUpperCase();
  else if (vesselMatch) tag = vesselMatch[0].toUpperCase();
  else if (foundMatch) tag = foundMatch[0].toUpperCase();
  else if (trayMatch) tag = trayMatch[0].toUpperCase();

  // Progress & Completion keywords
  let progress = 50;
  let eventType = "In Progress";
  if (/100%|complete|completed|finished|curing is finished|erected|poured/i.test(lower)) {
    progress = 100;
    eventType = "Completed";
  } else if (/start|started|commenced|kicked off/i.test(lower)) {
    progress = 25;
    eventType = "Started";
  } else {
    const pctMatch = text.match(/(\d{1,3})\s*%/);
    if (pctMatch) {
      progress = parseInt(pctMatch[1], 10);
      eventType = progress === 100 ? "Completed" : "In Progress";
    }
  }

  // Dates
  const todayStr = "2026-08-30";
  let actualFinish = null;
  let actualStart = null;

  if (/today/i.test(lower) || /30\s*aug/i.test(lower)) {
    if (progress === 100) actualFinish = "2026-08-30";
  }
  if (/yesterday|29\s*aug/i.test(lower)) {
    actualStart = "2026-08-29";
  } else if (/28\s*aug/i.test(lower)) {
    actualStart = "2026-08-28";
  } else if (/27\s*aug/i.test(lower)) {
    actualStart = "2026-08-27";
  } else if (/started/i.test(lower)) {
    actualStart = "2026-08-28";
  }

  if (progress === 100 && !actualFinish) {
    actualFinish = "2026-08-30";
  }
  if (!actualStart && actualFinish) {
    actualStart = "2026-08-27";
  }

  // Delay & Blocker extraction
  let delayReason = null;
  if (/delay|blocker|waiting|shortage|deficit|late|weather|rain|absent/i.test(lower)) {
    const delaySentences = text.split(/[.\n]/).filter((s) => /delay|blocker|waiting|shortage|deficit|late|rain/i.test(s));
    if (delaySentences.length > 0) {
      delayReason = delaySentences[0].trim();
    }
  }

  // Manpower & Equipment
  let manpower = null;
  const mpMatch = text.match(/\d+\s+(pipefitters|welders|riggers|electricians|concreters|millwrights|techs|workers)/i);
  if (mpMatch) manpower = mpMatch[0];

  return {
    rawStatement: text,
    discipline,
    location,
    tag,
    progress,
    eventType,
    actualStart,
    actualFinish,
    delayReason,
    manpower,
    confidenceBase: tag ? 85 : 65
  };
}

// Match extracted field item to master schedule WBS activities
export function matchFieldItemToSchedule(extractedItem, masterSchedule) {
  const statement = (extractedItem.rawStatement || "").toLowerCase();
  const itemDiscipline = extractedItem.discipline;
  const itemTag = (extractedItem.tag || "").toLowerCase();
  const itemLocation = (extractedItem.location || "").toLowerCase();

  const scoredCandidates = masterSchedule.map((act) => {
    let score = 0;
    const reasons = [];

    // 1. Exact Tag Match
    const actCode = act.code.toLowerCase();
    const actName = act.name.toLowerCase();

    if (itemTag && (actCode.includes(itemTag) || actName.includes(itemTag))) {
      score += 0.45;
      reasons.push(`Exact tag match with ${act.code}`);
    }

    // 2. Discipline Match
    if (itemDiscipline && act.discipline.toLowerCase() === itemDiscipline.toLowerCase()) {
      score += 0.25;
      reasons.push(`Discipline aligned to ${act.discipline}`);
    }

    // 3. Token & Semantic Similarity
    const tokenSim = tokenSimilarity(statement, `${act.code} ${act.name} ${act.area}`);
    const stringSim = stringSimilarity(statement, act.name);
    const semanticContribution = tokenSim * 0.2 + stringSim * 0.1;
    score += semanticContribution;

    if (tokenSim > 0.3) {
      reasons.push(`High terminology overlap (${Math.round(tokenSim * 100)}%)`);
    }

    // 4. Area / Location Match
    if (itemLocation && act.area.toLowerCase().includes(itemLocation.toLowerCase())) {
      score += 0.1;
      reasons.push(`Location matches ${act.area}`);
    }

    // Cap score at 0.99
    const finalScore = Math.min(0.99, Math.max(0.2, score));
    const confidencePct = Math.round(finalScore * 100);

    return {
      activity: act,
      confidence: confidencePct,
      reasons,
      score: finalScore
    };
  });

  // Sort descending by confidence
  scoredCandidates.sort((a, b) => b.confidence - a.confidence);

  const topMatch = scoredCandidates[0];
  const alternatives = scoredCandidates.slice(1, 4);

  let matchStatus = "AUTO_MATCHED";
  if (topMatch.confidence < 50) {
    matchStatus = "UNMATCHED";
  } else if (topMatch.confidence < 85 || (alternatives.length > 0 && topMatch.confidence - alternatives[0].confidence < 8)) {
    matchStatus = "NEEDS_REVIEW";
  }

  return {
    topMatch: topMatch.activity,
    confidence: topMatch.confidence,
    reasons: topMatch.reasons,
    matchStatus,
    alternatives: alternatives.map((alt) => ({
      id: alt.activity.id,
      code: alt.activity.code,
      name: alt.activity.name,
      discipline: alt.activity.discipline,
      area: alt.activity.area,
      confidence: alt.confidence
    }))
  };
}
