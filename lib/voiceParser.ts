/**
 * Smart voice parser that extracts structured data from natural speech
 * This uses pattern matching and NLP-like techniques to identify fields
 */

interface ParsedJobData {
  jobName?: string;
  customer?: string;
  customerContact?: string;
  siteAddress?: string;
  billingAddress?: string;
  generalContractor?: string;
  gcPM?: string;
  gcSuper?: string;
  projectManager?: string;
  estimator?: string;
  projectBidAmt?: string;
  laborAmt?: string;
  overhead?: string;
  markup?: string;
}

export function parseJobVoiceInput(transcript: string): ParsedJobData {
  const data: ParsedJobData = {};
  const lowerTranscript = transcript.toLowerCase();

  // Extract job name
  const jobNamePatterns = [
    /(?:job|project|this is for|working on|building|site is)\s+(?:the\s+)?([^.]+?)(?:\.|customer|site|address|located|contact)/i,
    /^([^.]+?)(?:\s+(?:customer|site|address|located|contact))/i
  ];

  for (const pattern of jobNamePatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      data.jobName = match[1].trim();
      break;
    }
  }

  // Extract customer
  const customerPatterns = [
    /customer\s+is\s+([^.,]+)/i,
    /for\s+([^.,]+?)\s+(?:contact|at|site|address)/i,
    /client\s+is\s+([^.,]+)/i
  ];

  for (const pattern of customerPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1] && !match[1].match(/the|a |an |this/i)) {
      data.customer = match[1].trim();
      break;
    }
  }

  // Extract customer contact
  const contactPatterns = [
    /contact\s+(?:person\s+)?(?:is\s+)?([A-Z][a-z]+\s+[A-Z][a-z]+)/,
    /(?:speak|talk|reach)\s+(?:to\s+)?([A-Z][a-z]+\s+[A-Z][a-z]+)/,
  ];

  for (const pattern of contactPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      data.customerContact = match[1].trim();
      break;
    }
  }

  // Extract addresses
  const addressPatterns = [
    /(?:site\s+)?address\s+is\s+([^.]+?)(?:\.|customer|billing|general)/i,
    /located\s+at\s+([^.]+?)(?:\.|customer|billing|general)/i,
    /site\s+is\s+(?:at\s+)?([^.]+?)(?:\.|customer|billing|general)/i
  ];

  for (const pattern of addressPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      data.siteAddress = match[1].trim();
      break;
    }
  }

  // Extract billing address
  const billingPattern = /billing\s+address\s+is\s+([^.]+)/i;
  const billingMatch = transcript.match(billingPattern);
  if (billingMatch) {
    data.billingAddress = billingMatch[1].trim();
  }

  // Extract general contractor
  const gcPatterns = [
    /general\s+contractor\s+is\s+([^.,]+)/i,
    /GC\s+is\s+([^.,]+)/i,
    /working\s+with\s+([^.,]+?)\s+(?:as\s+)?(?:general\s+contractor|GC)/i
  ];

  for (const pattern of gcPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      data.generalContractor = match[1].trim();
      break;
    }
  }

  // Extract GC PM
  const gcPMPatterns = [
    /(?:GC\s+)?(?:project\s+manager|PM)\s+is\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/,
    /their\s+PM\s+is\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/,
  ];

  for (const pattern of gcPMPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1] && !data.customerContact?.includes(match[1])) {
      data.gcPM = match[1].trim();
      break;
    }
  }

  // Extract GC Superintendent
  const gcSuperPatterns = [
    /superintendent\s+is\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/,
    /super\s+is\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/,
  ];

  for (const pattern of gcSuperPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1]) {
      data.gcSuper = match[1].trim();
      break;
    }
  }

  // Extract project manager (Spectra)
  const pmPatterns = [
    /(?:our\s+)?project\s+manager\s+(?:is\s+)?([A-Z][a-z]+\s+[A-Z][a-z]+)/,
    /PM\s+(?:is\s+)?([A-Z][a-z]+\s+[A-Z][a-z]+)/,
    /(?:assign|assigned)\s+to\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/
  ];

  for (const pattern of pmPatterns) {
    const match = transcript.match(pattern);
    if (match && match[1] && !data.gcPM?.includes(match[1])) {
      data.projectManager = match[1].trim();
      break;
    }
  }

  // Extract estimator
  const estimatorPattern = /estimator\s+(?:is\s+)?([A-Z][a-z]+\s+[A-Z][a-z]+)/;
  const estimatorMatch = transcript.match(estimatorPattern);
  if (estimatorMatch) {
    data.estimator = estimatorMatch[1].trim();
  }

  // Extract dollar amounts
  const dollarAmounts = extractDollarAmounts(transcript);

  // Try to identify which amount is which based on context
  for (const amount of dollarAmounts) {
    const contextBefore = transcript.substring(Math.max(0, amount.index - 100), amount.index).toLowerCase();

    if (contextBefore.includes('bid') || contextBefore.includes('total') || contextBefore.includes('contract')) {
      if (!data.projectBidAmt) data.projectBidAmt = amount.value;
    } else if (contextBefore.includes('labor')) {
      if (!data.laborAmt) data.laborAmt = amount.value;
    }
  }

  // Extract percentages
  const percentages = extractPercentages(transcript);
  for (const pct of percentages) {
    const contextBefore = transcript.substring(Math.max(0, pct.index - 50), pct.index).toLowerCase();

    if (contextBefore.includes('overhead')) {
      data.overhead = pct.value;
    } else if (contextBefore.includes('markup') || contextBefore.includes('profit')) {
      data.markup = pct.value;
    }
  }

  return data;
}

function extractDollarAmounts(text: string): Array<{value: string, index: number}> {
  const amounts: Array<{value: string, index: number}> = [];

  // Match written numbers like "one hundred twenty five thousand"
  const writtenPattern = /(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)[\s\w]*(?:dollars?)/gi;
  let match;

  while ((match = writtenPattern.exec(text)) !== null) {
    const converted = convertWordsToNumber(match[0]);
    if (converted) {
      amounts.push({ value: converted, index: match.index });
    }
  }

  // Match numeric amounts like "$125,000" or "125000"
  const numericPattern = /\$?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/g;

  while ((match = numericPattern.exec(text)) !== null) {
    // Check if this is near a "dollar" or financial context
    const contextBefore = text.substring(Math.max(0, match.index - 30), match.index).toLowerCase();
    const contextAfter = text.substring(match.index, Math.min(text.length, match.index + match[0].length + 20)).toLowerCase();

    if (contextBefore.match(/bid|amount|cost|price|budget|labor|material/) ||
        contextAfter.match(/dollar|usd|\$|bid|amount/)) {
      amounts.push({ value: match[1].replace(/,/g, ''), index: match.index });
    }
  }

  return amounts;
}

function convertWordsToNumber(text: string): string | null {
  const words = text.toLowerCase().replace(/dollars?/g, '').trim().split(/\s+/);

  const numberMap: {[key: string]: number} = {
    'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
    'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19,
    'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
    'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90,
    'hundred': 100, 'thousand': 1000, 'million': 1000000
  };

  let total = 0;
  let current = 0;

  for (const word of words) {
    const num = numberMap[word];
    if (num !== undefined) {
      if (num >= 1000) {
        current = (current || 1) * num;
        total += current;
        current = 0;
      } else if (num === 100) {
        current = (current || 1) * 100;
      } else {
        current += num;
      }
    }
  }

  total += current;
  return total > 0 ? total.toString() : null;
}

function extractPercentages(text: string): Array<{value: string, index: number}> {
  const percentages: Array<{value: string, index: number}> = [];

  // Match patterns like "15%" or "15 percent"
  const pattern = /(\d+(?:\.\d+)?)\s*(?:%|percent)/gi;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    percentages.push({ value: match[1], index: match.index });
  }

  return percentages;
}
