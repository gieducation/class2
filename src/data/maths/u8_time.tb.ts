import type {TextbookLesson} from '../../types/textbook';

export const maU8TimeTb: TextbookLesson = {
  id: 'ma-u8',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Time · కాలం',
  subtitle: 'ఋతువులు, క్యాలెండర్, గడియారాలు & దిక్కులు · Seasons, calendar, clocks & directions (pp. 272–301)',
  pages: 'pp. 272–301',
  focusBadge: '🕒 · కాలం & దిక్కులు',
  lang: 'te-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'spring-season',
      label: 'వసంతం · Spring',
      emoji: '🌸',
      card: {
        type: 'listen-story',
        title: 'వసంత ఋతువు · Spring Season (Vasantha)',
        prompts: [
          'వసంత ఋతువులో పచ్చని ఆకులు, రంగురంగుల పువ్వులు, సీతాకోకచిలుకలతో ప్రకృతి అందంగా ఉంటుంది. / In Spring, nature blooms with fresh leaves, colourful flowers, and butterflies.',
          'అభ్యసన ఫలితాలు / Learning Outcomes: ఋతువులు తెలుసుకోవడం (know seasons) · నెలలు క్రమంలో పెట్టడం (order months) · గడియారం చదవడం (read clock) · దిక్కులు గుర్తించడం (find directions).',
        ],
        image: '/images/textbook/maths/u8/season_spring.jpg',
        imageAlt: 'Children standing amid blooming flowers, green leaves, butterflies, and animals in Spring',
      },
    },
    {
      id: 'summer-season',
      label: 'గ్రీష్మం · Summer',
      emoji: '☀️',
      card: {
        type: 'listen-story',
        title: 'గ్రీష్మ ఋతువు (ఎండాకాలం) · Summer Season (Greeshma)',
        prompts: [
          'గ్రీష్మ ఋతువులో ఎండ వేడిగా ఉంటుంది. మనం చల్లని నీరు తాగుతాం, గొడుగు వాడతాం. / Summer is very hot. We drink cool water and carry umbrellas.',
          'కుండలోని చల్లని నీరు ఎండాకాలంలో దాహం తీరుస్తుంది. / Cool water from an earthen pot refreshes us in summer.',
        ],
        image: '/images/textbook/maths/u8/season_summer.jpg',
        imageAlt: 'Elder holding an umbrella beside a boy drinking water under a hot summer sun',
      },
    },
    {
      id: 'rainy-season',
      label: 'వర్షం · Rainy',
      emoji: '🌧️',
      card: {
        type: 'listen-story',
        title: 'వర్ష ఋతువు (వర్షాకాలం) · Rainy Season (Varsha)',
        prompts: [
          'వర్షాకాలంలో బాగా వర్షాలు కురుస్తాయి. వాగులు, చెరువులు నీటితో నిండుతాయి. / Heavy rains fall in the rainy season and fill streams and ponds.',
          'వర్షంలో నెమళ్ళు ఆనందంగా నాట్యం చేస్తాయి! / Peacocks dance happily in the rain!',
        ],
        image: '/images/textbook/maths/u8/season_rainy.jpg',
        imageAlt: 'Mother and daughter walking with an umbrella in the rain past a dancing peacock',
      },
    },
    {
      id: 'autumn-season',
      label: 'శరత్ · Autumn',
      emoji: '🌕',
      card: {
        type: 'listen-story',
        title: 'శరదృతువు · Autumn Season (Sharad)',
        prompts: [
          'శరదృతువులో ఆకాశం నిర్మలంగా ఉంటుంది. పున్నమి వెన్నెల భూమిని వెలుగులతో నింపుతుంది. / The sky is clear in Autumn and the full moon shines brightly.',
          'కుటుంబసభ్యులు చల్లని వెన్నెలలో ఆనందంగా కూర్చుంటారు. / Families enjoy sitting together in the cool moonlight.',
        ],
        image: '/images/textbook/maths/u8/season_autumn.jpg',
        imageAlt: 'Grandfather sitting with two children under a bright full moon in Autumn',
      },
    },
    {
      id: 'winter-season',
      label: 'హేమంతం · Winter',
      emoji: '🔥',
      card: {
        type: 'listen-story',
        title: 'హేమంత ఋతువు (చలికాలం) · Winter Season (Hemantha)',
        prompts: [
          'హేమంత ఋతువులో చలి ఎక్కువగా ఉంటుంది, మంచు బిందువులు మెరుస్తాయి. / Winter is cold and morning dew sparkles.',
          'చలి తగ్గడానికి ప్రజలు చలిమంట దగ్గర చేతులు కాచుకుంటారు. / People warm their hands beside a campfire.',
        ],
        image: '/images/textbook/maths/u8/season_winter.jpg',
        imageAlt: 'Family wrapped in shawls warming their hands beside a campfire in Winter',
      },
    },
    {
      id: 'dewy-season',
      label: 'శిశిరం · Dewy',
      emoji: '🍂',
      card: {
        type: 'listen-story',
        title: 'శిశిర ఋతువు · Dewy Season (Shishira)',
        prompts: [
          'శిశిర ఋతువులో ఎండుటాకులు చెట్ల నుండి రాలిపోతాయి. / Dry leaves fall from trees in Shishira season.',
          'దీని తర్వాత మళ్ళీ పచ్చని వసంత ఋతువు వస్తుంది! / Green Spring comes right after it!',
        ],
        image: '/images/textbook/maths/u8/season_dewy.jpg',
        imageAlt: 'Two children in warm sweaters catching falling leaves in a forest during Shishira',
      },
    },
    {
      id: 'seasons-festivals',
      label: 'పండుగలు · Festivals',
      emoji: '🎉',
      card: {
        type: 'tb-check',
        title: 'ఋతువులతో పండుగలను జతపరచండి · Seasons & Festivals',
        subtitle: 'ఏ ఋతువులో ఏ పండుగలు వస్తాయో తెలుసుకోండి / Learn which festivals fall in each season',
        items: [
          {
            kind: 'reveal-answer',
            id: 'u8-sf-1',
            number: 1,
            prompt: 'వసంతం/Spring · గ్రీష్మం/Summer · వర్షం/Rainy · శరత్/Autumn · హేమంతం/Winter',
            answer: 'వసంతం/Spring: మహాశివరాత్రి/Shivaratri, హోలీ/Holi · గ్రీష్మం/Summer: శ్రీరామనవమి/Sri Rama Navami · వర్షం/Rainy: కృష్ణాష్టమి/Krishnashtami, రాఖీ/Rakhi, స్వాతంత్ర్య దినోత్సవం/Independence Day · శరత్/Autumn: దసరా/Dasara · హేమంతం/Winter: భోగి/Bhogi, సంక్రాంతి/Sankranti, క్రిస్మస్/Christmas, గణతంత్ర దినోత్సవం/Republic Day.',
          },
          {
            kind: 'mcq',
            id: 'u8-sf-2',
            number: 2,
            prompt: 'శరదృతువులో జరుపుకునే పండుగ ఏది? / Festival celebrated in Autumn:',
            options: [{label: 'దసరా / Dasara'}, {label: 'హోలీ / Holi'}, {label: 'క్రిస్మస్ / Christmas'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'calendar-2027',
      label: 'క్యాలెండర్ · 2027',
      emoji: '📅',
      card: {
        type: 'tb-check',
        title: '2027 క్యాలెండర్‌తో ఆట · Fun with Calendar',
        subtitle: 'రోజులు, నెలలు & ఆదివారాలను లెక్కించండి / Count days, months & Sundays',
        items: [
          {
            kind: 'mcq',
            id: 'u8-cal-1',
            number: 1,
            prompt: 'చిత్రంలో ఏప్రిల్ 2027 లో ఎన్ని ఆదివారాలు ఉన్నాయి? / How many Sundays are in April 2027?',
            image: '/images/textbook/maths/u8/calendar_2027.jpg',
            options: [{label: '4 ఆదివారాలు / Sundays (4, 11, 18, 25)'}, {label: '5 ఆదివారాలు / Sundays'}, {label: '3 ఆదివారాలు / Sundays'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-cal-2',
            number: 2,
            prompt: 'ప్రతి నెలలో ఎన్ని రోజులు? / Days in each month?',
            answer: '31 రోజులు/days: Jan, Mar, May, Jul, Aug, Oct, Dec · Feb: 28 · 30 రోజులు/days: Apr, Jun, Sep, Nov · వారం/Week = 7 days · Mar + Apr = 61 days.',
          },
        ],
      },
    },
    {
      id: 'how-long',
      label: 'ఎంత సమయం? · Duration',
      emoji: '⏳',
      card: {
        type: 'tb-check',
        title: 'దీనికి ఎంత సమయం పడుతుంది? · How Long Does It Take?',
        subtitle: 'పనులను గంటలు, రోజులు లేదా నెలలతో జతపరచండి / Match activities to hours, days or months',
        items: [
          {
            kind: 'mcq',
            id: 'u8-hl-1',
            number: 1,
            prompt: 'గంటల కంటే నెలల సమయం పట్టే పని ఏది? / Which activity takes MONTHS?',
            image: '/images/textbook/maths/u8/how_long_activity.jpg',
            options: [{label: 'వంట చేయడం / Cooking'}, {label: 'ఋతువు మారడం / Change of season'}, {label: 'యోగా / Yoga'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-hl-2',
            number: 2,
            prompt: 'అన్ని పనులకు పట్టే సమయం? / How long does each task take?',
            answer: 'గంటలు/Hours: వంట/Cooking, ట్యాంక్ నింపడం/Filling tank, ఆటలు/Games, యోగా/Yoga · రోజులు/Days: చొక్కా కుట్టడం/Stitching shirt · నెలలు/Months: వేసవి సెలవులు/Summer holidays, ఋతువు మారడం/Season change, మొక్క పెరగడం/Seed to plant.',
          },
        ],
      },
    },
    {
      id: 'reading-time',
      label: 'సమయం · Clock',
      emoji: '🕖',
      card: {
        type: 'listen-story',
        title: 'సమయం చదవడం — 7 గంటలు · Reading the Time',
        prompts: [
          'గడియారంలో 1 నుండి 12 వరకు అంకెలు, 2 ముళ్ళు ఉంటాయి: పొడవైన ముల్లు (నిమిషాలది / Minute hand), చిన్న ముల్లు (గంటలది / Hour hand).',
          'పొడవైన ముల్లు 12 వద్ద, చిన్న ముల్లు 7 వద్ద → సమయం 7 గంటలు! / Long hand at 12, short hand at 7 → 7 o’clock!',
          'గంటల ముల్లు నిమిషాల ముల్లు కంటే నెమ్మదిగా తిరుగుతుంది. / The hour hand moves slower than the minute hand.',
        ],
        image: '/images/textbook/maths/u8/reading_time_7.jpg',
        imageAlt: 'Boy and girl learning to read an analog clock showing 7 o clock',
      },
    },
    {
      id: 'saranya-diary',
      label: 'శరణ్య డైరీ · Diary',
      emoji: '🍽️',
      card: {
        type: 'tb-check',
        title: 'శరణ్య డైరీ — భోజన సమయాలు · Saranya’s Meal Times',
        subtitle: 'పొడవు ముల్లు 12 వద్ద ఉన్నప్పుడు చిన్న ముల్లును చదవండి / Read the short hand when the long hand is on 12',
        items: [
          {
            kind: 'mcq',
            id: 'u8-sd-1',
            number: 1,
            prompt: 'శరణ్య ఉదయం 6 గంటలకు లేస్తుంది. అల్పాహారం, మధ్యాహ్న భోజనం, రాత్రి భోజనం ఎప్పుడు? / When are her breakfast, lunch & dinner?',
            image: '/images/textbook/maths/u8/saranya_meals_clocks.jpg',
            options: [
              {label: 'టిఫిన్/Breakfast 8, భోజనం/Lunch 12, రాత్రి/Dinner 7'},
              {label: 'టిఫిన్/Breakfast 7, భోజనం/Lunch 1, రాత్రి/Dinner 8'},
              {label: 'టిఫిన్/Breakfast 9, భోజనం/Lunch 12, రాత్రి/Dinner 6'},
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'do-these-clocks',
      label: 'గడియారాలు · Clocks',
      emoji: '⏰',
      card: {
        type: 'tb-check',
        title: 'ఇవి చేయండి — సమయం రాయండి · Write the Time',
        subtitle: 'a, b, c గడియారాల సమయాన్ని చదవండి / Read clocks a, b, and c',
        items: [
          {
            kind: 'mcq',
            id: 'u8-cl-1',
            number: 1,
            prompt: 'ఎడమ నుండి కుడికి మూడు గడియారాల సమయం (a, b, c): / Time on the three clocks (a, b, c):',
            image: '/images/textbook/maths/u8/do_these_clocks.jpg',
            options: [
              {label: 'a) 10, b) 8, c) 3 గంటలు / o’clock'},
              {label: 'a) 2, b) 8, c) 12 గంటలు / o’clock'},
              {label: 'a) 10, b) 7, c) 4 గంటలు / o’clock'},
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'sara-map',
      label: 'సారా మ్యాప్ · Map',
      emoji: '🗺️',
      card: {
        type: 'listen-story',
        title: 'కుడి, ఎడమ లేదా నేరుగా — సారా పాఠశాల దారి · Sara’s Map',
        prompts: [
          'ముళ్ళు గీయండి / Draw hands: 5 o’clock (12, 5) · 1 o’clock (12, 1) · 9 o’clock (12, 9).',
          'దారి ఆట / Direction game: కుడి/Right, ఎడమ/Left, నేరుగా/Straight పదాలతో స్నేహితుడిని నడిపించండి.',
          'మ్యాప్‌పై సారా, దేవి, లత ఇళ్ళ నుండి పాఠశాలకు దారులను గీయండి. / Trace routes from Sara, Devi & Latha’s houses to school.',
        ],
        image: '/images/textbook/maths/u8/sara_school_map.jpg',
        imageAlt: 'Neighbourhood map showing Sara, Teacher, Devi, and Latha houses along with Park, Mall, School, and Hospital',
      },
    },
    {
      id: 'directions-sun',
      label: 'దిక్కులు · Directions',
      emoji: '🧭',
      card: {
        type: 'listen-story',
        title: 'తూర్పు, పడమర, ఉత్తరం, దక్షిణం · Four Directions',
        prompts: [
          'ఉదయించే సూర్యుని వైపు ముఖం పెట్టి నిలబడితే → ముందు ఉన్నది తూర్పు (East). / Face the rising sun → East is in front of you.',
          'వెనుక / Behind → పడమర (West) · ఎడమవైపు / Left → ఉత్తరం (North) · కుడివైపు / Right → దక్షిణం (South).',
        ],
        image: '/images/textbook/maths/u8/directions_sun.jpg',
        imageAlt: 'Boy standing facing the rising sun with directions marked East ahead, West behind, North left, South right',
      },
    },
    {
      id: 'classroom-compass',
      label: 'తరగతి · Compass',
      emoji: '🏫',
      card: {
        type: 'tb-check',
        title: 'చేద్దాం — తరగతి గది & దిక్కులు · Classroom Compass',
        subtitle: 'N/ఉత్తరం = Board/బోర్డు · W/పడమర = Almirah/బీరువా · E/తూర్పు = Window/కిటికీ · S/దక్షిణం = Door/తలుపు',
        items: [
          {
            kind: 'mcq',
            id: 'u8-cc-1',
            number: 1,
            prompt: 'రోహిత్ డెస్క్, సరోజ్ డెస్క్‌కు ఏ దిక్కున ఉంది? / Which direction is Rohit’s desk from Saroj’s?',
            image: '/images/textbook/maths/u8/classroom_compass.jpg',
            options: [{label: 'తూర్పు / East'}, {label: 'పడమర / West'}, {label: 'ఉత్తరం / North'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-cc-2',
            number: 2,
            prompt: 'అలీ నుండి బీరువా · మోనా నుండి బోర్డు · నితిన్ నుండి కిటికీ? / Almirah from Ali, Board from Mona & Window from Nitin?',
            answer: 'బీరువా/Almirah: పడమర/West · బోర్డు/Board: ఉత్తరం-తూర్పు/North-East · కిటికీ/Window: తూర్పు/East.',
          },
        ],
      },
    },
    {
      id: 'exercise-u8-1',
      label: 'అభ్యాసం 1–2 · Ex',
      emoji: '📝',
      card: {
        type: 'tb-check',
        title: 'అభ్యాసం Q1–Q2 — ఋతువులు & గడియారాలు · Exercise',
        subtitle: 'చిత్రాలను ఋతువులతో జతపరచి సమయం చెప్పండి / Match pictures to seasons & read clocks',
        items: [
          {
            kind: 'reveal-answer',
            id: 'u8-ex-m',
            number: 1,
            prompt: 'పై నుండి కిందకు మూడు చిత్రాలను ఋతువులతో జతపరచండి. / Match the 3 pictures top to bottom to their seasons.',
            answer: 'పై/Top (గొడుగులు వర్షంలో/umbrellas in rain) → వర్షాకాలం/Rainy · మధ్య/Middle (ఎండలో గొడుగు/sun) → ఎండాకాలం/Summer · కింద/Bottom (చలిమంట/campfire) → చలికాలం/Winter.',
          },
          {
            kind: 'mcq',
            id: 'u8-ex-c',
            number: 2,
            prompt: 'గడియారాలు (a) మరియు (b) లలో సమయం ఎంత? / What is the time on clocks (a) and (b)?',
            image: '/images/textbook/maths/u8/ex_clocks_ab.jpg',
            options: [
              {label: 'a) 5 గంటలు, b) 9 గంటలు / 5 & 9 o’clock'},
              {label: 'a) 6 గంటలు, b) 3 గంటలు / 6 & 3 o’clock'},
              {label: 'a) 4 గంటలు, b) 9 గంటలు / 4 & 9 o’clock'},
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'exercise-u8-2',
      label: 'అభ్యాసం 3–7 · Ex',
      emoji: '🌅',
      card: {
        type: 'tb-check',
        title: 'అభ్యాసం Q3–Q7 — విజయ్ దిక్కులు & నెలలు · Vijay’s Directions',
        subtitle: 'విజయ్ తూర్పు (పాఠశాల) వైపు నడుస్తున్నాడు / Vijay walks facing East (School)',
        items: [
          {
            kind: 'mcq',
            id: 'u8-ex-5',
            number: 5,
            prompt: 'విజయ్ తూర్పు వైపు చూస్తున్నాడు. ఉత్తరం (ఎడమ) వైపు ఏముంది? / Vijay faces East. What is to his North (left)?',
            image: '/images/textbook/maths/u8/ex_vijay_directions.jpg',
            options: [{label: 'గుడి / Temple'}, {label: 'ఆసుపత్రి / Hospital'}, {label: 'పోస్ట్ ఆఫీస్ / Post office'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-ex-6',
            number: 6,
            prompt: 'Q3 గడియారాలు/Clocks · Q4 ఋతువులు/Seasons · Q5 స్థలాలు/Places · Q6 ఎడమ మలుపు/Left turn · Q7 నెలలు/Missing months?',
            answer: 'Q3: 3 & 6 o’clock · Q4: Spring/వసంతం, Summer/గ్రీష్మం, Rainy/వర్షం, Autumn/శరత్, Winter/హేమంతం, Dewy/శిశిరం · Q5: North=Temple/గుడి, South=Hospital/ఆసుపత్రి, West=Post office/పోస్ట్ ఆఫీస్ · Q6: North/ఉత్తరం · Q7: Feb, May, Jul, Aug, Oct, Nov.',
          },
        ],
      },
    },
    {
      id: 'improve-learning',
      label: 'పునశ్చరణ · Review',
      emoji: '⭐',
      card: {
        type: 'tb-check',
        title: 'మీ అభ్యసనాన్ని మెరుగుపరచుకోండి · Improve Your Learning (Unit 8)',
        subtitle: 'కాలం, నెలలు & ఋతువులపై పునశ్చరణ / Review time, months & seasons',
        items: [
          {
            kind: 'mcq',
            id: 'u8-imp-1',
            number: 1,
            prompt: 'సీత నిద్ర లేచి గడియారం చూసింది. సమయం ఎంత? / Sita woke up and checked the clock. What time is it?',
            image: '/images/textbook/maths/u8/imp_sita_clock.jpg',
            options: [{label: 'A) 1 గంట / o’clock'}, {label: 'B) 5 గంటలు / o’clock'}, {label: 'C) 12 గంటలు / o’clock'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-imp-rest',
            number: 2,
            prompt: 'Q2–Q6 జవాబులు? / Answers for Q2–Q6?',
            answer: 'Q2: 7వ నెల/7th month → జూలై/July · Q3: చిన్న ముల్లు/Short hand → గంటలు/Hours · Q4: రాత్రి నక్షత్రాలు/Stars at night · Q5: ఎండాకాలంలో ఎక్కువ నీరు/More water in summer · Q6: Draw 10 & 2 o’clock.',
          },
        ],
      },
    },
    {
      id: 'domain-map',
      label: 'రంగాలు · Domains',
      emoji: '🗺️',
      card: {
        type: 'domain-map',
        title: 'భావనలతో అభివృద్ధి రంగాల మ్యాపింగ్ — యూనిట్ 8 · Domain Map',
        rows: [
          {
            domain: '1. శారీరక అభివృద్ధి / Physical',
            activity: 'ఋతువులు, దిక్కులపై గేయాలు అభినయంతో పాడటం / Singing songs on seasons & directions with actions',
          },
          {
            domain: '2. జ్ఞానాత్మక అభివృద్ధి / Cognitive',
            activity: 'గడియారం చదవడం & ముళ్ళు గీయడం / Reading clocks and drawing clock hands',
          },
          {
            domain: '3. సామాజిక-భావోద్వేగ అభివృద్ధి / Socio-Emotional',
            activity: 'ఋతువులు, రోజువారీ సమయపాలన తెలుసుకోవడం / Understanding seasons and daily routines',
          },
          {
            domain: '4. భాషా & అక్షరాస్యత అభివృద్ధి / Language',
            activity: 'గేయాలు పాడి, ప్రశ్నలకు సమాధానాలు చెప్పడం / Singing rhymes and answering questions',
          },
          {
            domain: '5. సౌందర్య & సాంస్కృతిక అభివృద్ధి / Aesthetic',
            activity: 'ఋతువుల అందాన్ని, దినచర్య క్రమాన్ని ఆస్వాదించడం / Appreciating seasons and daily rhythm',
          },
        ],
      },
    },
  ],
};
