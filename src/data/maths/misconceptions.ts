import {MisconceptionPoster} from '../../types/curriculum';

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-misc-1',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 · గణితంతో గమ్మత్తు (WB p. 180)',
    question: '255 కు దగ్గరి వంద ఏది? / What is the nearest hundred to 255?',
    visualHint: '200 ←—— 250 — 255 ——→ 300',
    options: [
      {label: 'A', text: '200', pct: 12},
      {label: 'B', text: '260', pct: 29},
      {label: 'C', text: '300', pct: 56, isCorrect: true},
    ],
    mistakeSummary:
      '29% మంది దగ్గరి పది అనుకుని 260 ఎంచుకున్నారు. 12% మంది 200 వైపు తగ్గించారు. / 29% picked 260 (nearest ten) and 12% rounded down to 200.',
    explanation:
      '255 అనేది 200 మరియు 300 మధ్యలో ఉంటుంది. పదుల స్థానంలో 5 (అంటే 250 లేదా అంతకంటే ఎక్కువ) ఉంది కాబట్టి ఇది 300 కు దగ్గరగా ఉంటుంది. / Since 255 is past the midpoint 250, it rounds up to 300.',
    correctionTips: [
      '200 నుండి 300 వరకు సంఖ్యా రేఖ గీసి మధ్య బిందువు 250 ను స్పష్టంగా గుర్తించండి. / Draw a number line 200–300 and mark midpoint 250.',
      '145, 150, 155, 255 వంటి సంఖ్యలను ఏ వందకు దగ్గరగా ఉన్నాయో సాధన చేయించండి. / Practice placing 145, 150, 155, 255 on the line.',
      'చివరి రెండు అంకెలు 50 లేదా అంతకంటే ఎక్కువ అయితే తర్వాతి వందకు సవరించాలి. / Rule: last two digits 50+ → round up.',
    ],
  },
  {
    id: 'ma-misc-2',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 · గణితంతో గమ్మత్తు (WB p. 181)',
    question: '4 × 3 యొక్క సంకలన రూపాన్ని రాయండి. / Write the addition form for 4 × 3.',
    visualHint: '4 సమూహాలు × 3 / 4 groups of 3 = 3 + 3 + 3 + 3',
    options: [
      {label: 'A', text: '7', pct: 12.4},
      {label: 'B', text: '12', pct: 15.4},
      {label: 'C', text: '3 + 3 + 3 + 3', pct: 77.9, isCorrect: true},
    ],
    mistakeSummary:
      '15.4% మంది సంకలన రూపం బదులు లబ్ధం 12 రాశారు. 12.4% మంది × బదులు + అనుకుని 4 + 3 = 7 రాశారు. / 15.4% gave product 12; 12.4% confused × with +.',
    explanation:
      'గుణకారం అంటే పునరావృత సంకలనం. 4 × 3 అంటే 3 ను నాలుగు సార్లు కలపడం: 3 + 3 + 3 + 3. / Multiplication means repeated addition.',
    correctionTips: [
      'కౌంటర్లు లేదా బ్లాక్‌లను సమాన వరుసల్లో పెట్టి చూపించండి (ఉదా: 3 వరుసల్లో 4 = 4 + 4 + 4 = 12). / Use counters in equal rows.',
      '× (సమూహాలుగా) మరియు + (కలపడం) గుర్తుల మధ్య తేడాను ముందుగా స్పష్టం చేయండి. / Clearly contrast × and + symbols.',
    ],
  },
  {
    id: 'ma-misc-3',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 · గణితంతో గమ్మత్తు (WB p. 182)',
    question: '10 → 8 → 6 → 4 → 2 → 0 (2ను 5 సార్లు తీసివేయడం) ఏ ప్రక్రియను సూచిస్తుంది? / Which operation?',
    visualHint: '10 నుండి 0 వరకు −2 తో 5 గెంతులు / 5 jumps of −2',
    options: [
      {label: 'A', text: '10 ÷ 2 = 0', pct: 27.5},
      {label: 'B', text: '5 × 2 = 10', pct: 18},
      {label: 'C', text: '10 ÷ 2 = 5', pct: 49.3, isCorrect: true},
    ],
    mistakeSummary:
      '27.5% మంది 5 గెంతులు లెక్కించకుండా చివర సున్నా ఉందని 10 ÷ 2 = 0 రాశారు. 18% మంది గుణకారంతో గందరగోళం పడ్డారు. / 27.5% ended at 0 instead of counting 5 jumps.',
    explanation:
      '10 నుండి 2 ను 5 సార్లు తీసివేస్తే 0 వస్తుంది. దీనిని భాగహార రూపంలో 10 ÷ 2 = 5 అని రాస్తాం. / Subtracting 2 five times gives 10 ÷ 2 = 5.',
    correctionTips: [
      'ఉదాహరణ చెప్పండి: “12 బిస్కెట్లు ఉన్నాయి, రోజుకు 3 తింటే ఎన్ని రోజులకు పూర్తవుతాయి?” తీసివేతల సంఖ్యను లెక్కించండి. / Act out daily subtraction.',
      'సంఖ్యా రేఖపై వెనుకకు గెంతులు గీసి, ఎన్ని గెంతులు ఉన్నాయో అదే సమాధానం అని చెప్పండి. / Count the backward jumps as the quotient.',
    ],
  },
  {
    id: 'ma-misc-4',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 · గణితంతో గమ్మత్తు (WB p. 183)',
    question: 'గుణించి సరైన సమాధానం ఎంచుకోండి: 14 × 5 = ? / Multiply: 14 × 5 = ?',
    visualHint: '(10 × 5) + (4 × 5) = 50 + 20 = 70',
    options: [
      {label: 'A', text: '520', pct: 6.4},
      {label: 'B', text: '145', pct: 10.5},
      {label: 'C', text: '70', pct: 79.4, isCorrect: true},
    ],
    mistakeSummary:
      '6.4% మంది 5×1=5, 5×4=20 పక్కపక్కన రాసి 520 అన్నారు. 10.5% మంది 14, 5 కలిపి రాసి 145 అన్నారు. / 6.4% wrote partial products side by side.',
    explanation:
      '14 ను 10 + 4 గా విడగొట్టాలి. రెండింటినీ 5 తో గుణించి కలపాలి: (10 × 5) + (4 × 5) = 50 + 20 = 70. / Break 14 into tens and ones.',
    correctionTips: [
      '2-అంకెల సంఖ్యను పదులు, ఒకట్లుగా విడగొట్టి గుణించండి (14 = 10 + 4). / Split into tens and ones before multiplying.',
      '14 × 5 అంటే 14 ను 5 సార్లు కలపడం (14 + 14 + 14 + 14 + 14 = 70) అని కూడా చూపించండి. / Also show as repeated addition.',
    ],
  },
  {
    id: 'ma-misc-5',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 · గణితంతో గమ్మత్తు (WB p. 184)',
    question: 'బంతి 1, బంతి 2 కంటే తేలికైనదని ఏ చిత్రం చూపిస్తుంది? / Which shows Ball 1 is LIGHTER?',
    visualHint: '⚖️ బరువు/Heavy: కిందికి ↓ · తేలిక/Light: పైకి ↑',
    options: [
      {label: 'A', text: 'ఎడమ పళ్ళెం (బంతి 1) కిందికి, కుడి పళ్ళెం (బంతి 2) పైకి / Left DOWN', pct: 25},
      {label: 'B', text: 'రెండు పళ్ళాలు సమానంగా / Both pans LEVEL', pct: 11},
      {label: 'C', text: 'ఎడమ పళ్ళెం (బంతి 1) పైకి, కుడి పళ్ళెం (బంతి 2) కిందికి / Left UP', pct: 59, isCorrect: true},
    ],
    mistakeSummary:
      '25% మంది పైనున్న పళ్ళెం బరువైనది అని తప్పుగా భావించారు. 11% మంది సమానంగా ఉన్న చిత్రాన్ని ఎంచుకున్నారు. / 25% assumed the higher pan is heavier.',
    explanation:
      'త్రాసులో బరువుగా ఉన్న వస్తువు పళ్ళెం కిందికి దిగుతుంది, తేలికైన వస్తువు పళ్ళెం పైకి లేస్తుంది. కాబట్టి బంతి 1 పైకి, బంతి 2 కిందికి (C) సరైనది. / Lighter pan goes UP, heavier pan goes DOWN.',
    correctionTips: [
      'తరగతిలో పుస్తకం, పెన్సిల్‌తో త్రాసు చూపించి ఏది కిందికి దిగుతుందో పిల్లలకు స్వయంగా చూపించండి. / Demonstrate with a real balance scale.',
      'సీసా (see-saw) ఆటతో పోల్చండి — బరువైనవారు కిందికి, తేలికైనవారు పైకి! / Compare with a playground see-saw.',
    ],
  },
];
