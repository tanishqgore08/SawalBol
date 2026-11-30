// Built-in Multi-Language Math, Calculus, Trigonometry & Science Tutor Engine
// Zero external dependencies; runs 100% locally without any API keys.

const SUPPORTED_LANGUAGES = {
  hinglish: { label: 'Hinglish', speechCode: 'en-IN', ttsCode: 'en-IN' },
  hindi: { label: 'हिंदी (Hindi)', speechCode: 'hi-IN', ttsCode: 'hi-IN' },
  english: { label: 'English', speechCode: 'en-IN', ttsCode: 'en-IN' },
  marathi: { label: 'मराठी (Marathi)', speechCode: 'mr-IN', ttsCode: 'mr-IN' },
  tamil: { label: 'தமிழ் (Tamil)', speechCode: 'ta-IN', ttsCode: 'ta-IN' },
  telugu: { label: 'తెలుగు (Telugu)', speechCode: 'te-IN', ttsCode: 'te-IN' },
  bengali: { label: 'বাংলা (Bengali)', speechCode: 'bn-IN', ttsCode: 'bn-IN' },
  gujarati: { label: 'ગુજરાતી (Gujarati)', speechCode: 'gu-IN', ttsCode: 'gu-IN' },
  kannada: { label: 'ಕನ್ನಡ (Kannada)', speechCode: 'kn-IN', ttsCode: 'kn-IN' },
  malayalam: { label: 'മലയാളം (Malayalam)', speechCode: 'ml-IN', ttsCode: 'ml-IN' },
  punjabi: { label: 'ਪੰਜਾਬੀ (Punjabi)', speechCode: 'pa-IN', ttsCode: 'pa-IN' }
};

function solveDerivative(query, lang) {
  const normalizedSpoken = query
    .toLowerCase()
    .replace(/\b(one|1)\s*(by|upon|divided by|over)\s*(x|ex|extra)\b/g, '1/x')
    .replace(/\b(power|raise to|to the power)\b/g, '^');
  const q = normalizedSpoken.replace(/\s+/g, '');

  // 1/x or x^-1
  if (/1\/x|x\^-1|x\^\(-1\)/.test(q)) {
    const map = {
      marathi: {
        title: '1/x चा Derivative (अवकलन)',
        steps: [
          'पायरी 1: 1/x ला आपण घातांक स्वरूपात x⁻¹ असे लिहू शकतो.',
          'पायरी 2: Power Rule लावा: d/dx (xⁿ) = n · xⁿ⁻¹. येथे n = -1 आहे.',
          'पायरी 3: म्हणून d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
        ],
        spoken: 'One by x can be written as x power minus 1. Applying the power rule, we get minus 1 into x power minus 2, which equals minus 1 divided by x squared.'
      },
      hindi: {
        title: '1/x का Derivative (अवकलन)',
        steps: [
          'चरण 1: 1/x को घात के रूप में x⁻¹ लिखें।',
          'चरण 2: Power Rule लगाएँ: d/dx (xⁿ) = n · xⁿ⁻¹। यहाँ n = -1 है।',
          'चरण 3: इसलिए d/dx (x⁻¹) = -1 · x⁻² = -1/x²।'
        ],
        spoken: '1 by x ko x power minus 1 likhte hain. Power rule lagane par answer aata hai minus 1 divided by x squared.'
      },
      english: {
        title: 'Derivative of 1/x',
        steps: [
          'Step 1: Rewrite 1/x using a negative exponent as x⁻¹.',
          'Step 2: Apply the Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ with n = -1.',
          'Step 3: This gives -1 · x⁻², which simplifies to -1/x².'
        ],
        spoken: 'Rewrite 1 by x as x to the power minus 1. Using the power rule, bring minus 1 in front and subtract 1 from the exponent, giving minus 1 divided by x squared.'
      },
      tamil: {
        title: '1/x இன் வகைக்கெழு (Derivative)',
        steps: [
          'படி 1: 1/x ஐ x⁻¹ என எழுதவும்.',
          'படி 2: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (இங்கு n = -1).',
          'படி 3: எனவே d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
        ],
        spoken: 'One by x can be written as x power minus 1. Using the power rule, the derivative is minus 1 divided by x squared.'
      },
      telugu: {
        title: '1/x యొక్క డెరివేటివ్ (Derivative)',
        steps: [
          'దశ 1: 1/x ను x⁻¹ గా రాయండి.',
          'దశ 2: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (ఇక్కడ n = -1).',
          'దశ 3: కాబట్టి d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
        ],
        spoken: 'One by x equals x power minus 1. Applying the power rule gives minus 1 divided by x squared.'
      },
      bengali: {
        title: '1/x-এর অন্তরকলজ (Derivative)',
        steps: [
          'ধাপ ১: 1/x-কে x⁻¹ হিসেবে লিখুন।',
          'ধাপ ২: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (এখানে n = -1)।',
          'ধাপ ৩: তাই d/dx (x⁻¹) = -1 · x⁻² = -1/x²।'
        ],
        spoken: 'One by x equals x power minus 1. Applying the power rule gives minus 1 divided by x squared.'
      },
      gujarati: {
        title: '1/x નું વિકલન (Derivative)',
        steps: [
          'પગલું 1: 1/x ને x⁻¹ તરીકે લખો.',
          'પગલું 2: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (અહીં n = -1).',
          'પગલું 3: તેથી d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
        ],
        spoken: 'One by x equals x power minus 1. Applying the power rule gives minus 1 divided by x squared.'
      },
      kannada: {
        title: '1/x ನ ವ್ಯುತ್ಪನ್ನ (Derivative)',
        steps: [
          'ಹಂತ 1: 1/x ಅನ್ನು x⁻¹ ಎಂದು ಬರೆಯಿರಿ.',
          'ಹಂತ 2: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (ಇಲ್ಲಿ n = -1).',
          'ಹಂತ 3: ಆದ್ದರಿಂದ d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
        ],
        spoken: 'One by x equals x power minus 1. Applying the power rule gives minus 1 divided by x squared.'
      },
      malayalam: {
        title: '1/x-ന്റെ ഡെറിവേറ്റീവ് (Derivative)',
        steps: [
          'ഘട്ടം 1: 1/x എന്നത് x⁻¹ എന്ന് എഴുതുക.',
          'ഘട്ടം 2: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (ഇവിടെ n = -1).',
          'ഘട്ടം 3: അതിനാൽ d/dx (x⁻¹) = -1 · x⁻² = -1/x².'
        ],
        spoken: 'One by x equals x power minus 1. Applying the power rule gives minus 1 divided by x squared.'
      },
      punjabi: {
        title: '1/x ਦਾ ਡੈਰੀਵੇਟਿਵ (Derivative)',
        steps: [
          'ਕਦਮ 1: 1/x ਨੂੰ x⁻¹ ਲਿਖੋ।',
          'ਕਦਮ 2: Power Rule: d/dx (xⁿ) = n · xⁿ⁻¹ (ਇੱਥੇ n = -1 ਹੈ)।',
          'ਕਦਮ 3: ਇਸ ਲਈ d/dx (x⁻¹) = -1 · x⁻² = -1/x²।'
        ],
        spoken: 'One by x equals x power minus 1. Applying the power rule gives minus 1 divided by x squared.'
      },
      hinglish: {
        title: '1/x ka Derivative (Step-by-Step)',
        steps: [
          'Step 1: Sabse pehle 1/x ko power form mein x⁻¹ likho.',
          'Step 2: Ab Power Rule lagao: d/dx (xⁿ) = n · xⁿ⁻¹. Yahan n = -1 hai.',
          'Step 3: Isliye d/dx (x⁻¹) = -1 · x⁻² = -1/x². Final answer: -1/x².'
        ],
        spoken: 'Sabse pehle 1 by x ko x power minus 1 likho. Power rule lagane par minus 1 aage aata hai aur power minus 2 ho jaati hai. Toh final answer hai minus 1 divided by x squared.'
      }
    };
    const r = map[lang] || map.hinglish;
    return { topic: 'Calculus · Differentiation', ...r };
  }

  // x^n pattern e.g. x^2, x^3, 3x^2
  const powMatch = q.match(/(\d*)x\^(\d+)/);
  if (powMatch) {
    const coeff = powMatch[1] ? parseInt(powMatch[1], 10) : 1;
    const power = parseInt(powMatch[2], 10);
    const newCoeff = coeff * power;
    const newPow = power - 1;
    const resultExpr = newPow === 0 ? `${newCoeff}` : newPow === 1 ? `${newCoeff}x` : `${newCoeff}x^${newPow}`;
    return {
      topic: 'Calculus · Power Rule',
      title: `Derivative of ${coeff === 1 ? '' : coeff}x^${power}`,
      steps: [
        `Step 1: Power Rule use karo: d/dx (a·xⁿ) = a·n·xⁿ⁻¹.`,
        `Step 2: Yahan a = ${coeff} aur n = ${power} hai, toh ${coeff} × ${power} = ${newCoeff}.`,
        `Step 3: Power ko 1 kam karo (${power} - 1 = ${newPow}). Final answer: ${resultExpr}.`
      ],
      spoken: `Using the power rule, multiply ${coeff} by ${power} to get ${newCoeff}, and reduce the power by 1. The derivative is ${resultExpr.replace('^', ' to the power ')}.`
    };
  }

  // Trig derivatives
  if (/sin\(?x\)?/.test(q)) {
    return {
      topic: 'Calculus · Trig Derivative',
      title: 'Derivative of sin(x)',
      steps: [
        'Rule: d/dx (sin x) = cos x.',
        'Agar sin(kx) ho, toh Chain Rule se answer k·cos(kx) hota hai.'
      ],
      spoken: 'The derivative of sine x is cosine x.'
    };
  }
  if (/cos\(?x\)?/.test(q)) {
    return {
      topic: 'Calculus · Trig Derivative',
      title: 'Derivative of cos(x)',
      steps: [
        'Rule: d/dx (cos x) = -sin x.',
        'Dhyan rahe: cos ke derivative mein minus sign aata hai.'
      ],
      spoken: 'The derivative of cosine x is minus sine x.'
    };
  }
  if (/e\^x|exp/.test(q)) {
    return {
      topic: 'Calculus · Exponential',
      title: 'Derivative of eˣ',
      steps: [
        'Special rule: d/dx (eˣ) = eˣ (yeh khud ke barabar hi rehta hai!).'
      ],
      spoken: 'The derivative of e to the power x is e to the power x itself.'
    };
  }
  if (/log\(?x\)?|ln\(?x\)?/.test(q)) {
    return {
      topic: 'Calculus · Logarithm',
      title: 'Derivative of ln(x)',
      steps: [
        'Standard formula: d/dx (ln x) = 1/x (for x > 0).'
      ],
      spoken: 'The derivative of natural log x is 1 divided by x.'
    };
  }

  return null;
}

function solveIntegral(query) {
  const q = query.toLowerCase().replace(/\s+/g, '');
  if (/1\/x/.test(q)) {
    return {
      topic: 'Calculus · Integration',
      title: 'Integral of 1/x',
      steps: [
        'Standard rule: ∫ (1/x) dx = ln|x| + C.',
        'Yahan C constant of integration hai.'
      ],
      spoken: 'The integral of 1 by x is natural log of mod x plus C.'
    };
  }
  const powMatch = q.match(/x\^(\d+)/);
  if (powMatch) {
    const n = parseInt(powMatch[1], 10);
    const np1 = n + 1;
    return {
      topic: 'Calculus · Integration',
      title: `Integral of x^${n}`,
      steps: [
        `Rule: ∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C.`,
        `Yahan n = ${n} rakho, toh answer: x^${np1} / ${np1} + C.`
      ],
      spoken: `Add 1 to the power ${n} to get ${np1}, and divide by ${np1}. The integral is x power ${np1} divided by ${np1} plus C.`
    };
  }
  return null;
}

function solveQuadraticOrLinear(query) {
  const q = query.toLowerCase().replace(/\s+/g, '');

  // Quadratic: ax^2 + bx + c = 0
  const quadMatch = q.match(/^([+-]?\d*)x\^2([+-]\d*)x([+-]\d+)=0$/);
  if (quadMatch) {
    const parseCoeff = (s) => (s === '' || s === '+' ? 1 : s === '-' ? -1 : parseInt(s, 10));
    const a = parseCoeff(quadMatch[1]);
    const b = parseCoeff(quadMatch[2]);
    const c = parseInt(quadMatch[3], 10);
    const disc = b * b - 4 * a * c;
    if (disc < 0) {
      return {
        topic: 'Algebra · Quadratic Equation',
        title: `Solving ${a}x² + ${b}x + ${c} = 0`,
        steps: [
          `Step 1: Discriminant D = b² - 4ac = (${b})² - 4(${a})(${c}) = ${disc}.`,
          `Step 2: Kyunki D < 0 hai, is equation ke koi real roots nahi hain (complex roots).`
        ],
        spoken: `The discriminant is ${disc}, which is negative, so this equation has no real roots.`
      };
    }
    const sqrtD = Math.sqrt(disc);
    const r1 = ((-b + sqrtD) / (2 * a)).toFixed(2).replace(/\.00$/, '');
    const r2 = ((-b - sqrtD) / (2 * a)).toFixed(2).replace(/\.00$/, '');
    return {
      topic: 'Algebra · Quadratic Equation',
      title: `Roots of ${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0`,
      steps: [
        `Step 1: Coefficients hain a = ${a}, b = ${b}, c = ${c}.`,
        `Step 2: Discriminant D = b² - 4ac = ${disc}, aur √D = ${sqrtD.toFixed(2).replace(/\.00$/, '')}.`,
        `Step 3: Formula x = (-b ± √D) / 2a se roots milte hain: x = ${r1} aur x = ${r2}.`
      ],
      spoken: `Using the quadratic formula, the two roots of this equation are x equals ${r1} and x equals ${r2}.`
    };
  }

  // Linear: ax + b = c
  const linMatch = q.match(/^([+-]?\d*)x([+-]\d+)?=([+-]?\d+)$/);
  if (linMatch) {
    const a = linMatch[1] === '' || linMatch[1] === '+' ? 1 : linMatch[1] === '-' ? -1 : parseInt(linMatch[1], 10);
    const b = linMatch[2] ? parseInt(linMatch[2], 10) : 0;
    const c = parseInt(linMatch[3], 10);
    if (a !== 0) {
      const xVal = ((c - b) / a).toFixed(2).replace(/\.00$/, '');
      return {
        topic: 'Algebra · Linear Equation',
        title: `Solving ${a}x ${b >= 0 ? '+' : ''}${b} = ${c}`,
        steps: [
          `Step 1: ${b} ko right side le jao: ${a}x = ${c - b}.`,
          `Step 2: Dono taraf ${a} se divide karo: x = ${c - b} / ${a} = ${xVal}.`
        ],
        spoken: `Move ${b} to the other side and divide by ${a}. The answer is x equals ${xVal}.`
      };
    }
  }

  // Simple arithmetic expression e.g. 25 * 4 + 10
  if (/^[0-9+\-*/().\s]+$/.test(query.trim()) && /[+\-*/]/.test(query)) {
    try {
      const val = Function(`"use strict"; return (${query.trim()})`)();
      if (typeof val === 'number' && Number.isFinite(val)) {
        return {
          topic: 'Maths · Quick Calculation',
          title: `Result: ${query.trim()} = ${val}`,
          steps: [`Calculated value: ${val}`],
          spoken: `The answer is ${val}.`
        };
      }
    } catch {
      // ignore invalid math expression
    }
  }

  return null;
}

function getTrigonometryFormulas(lang) {
  const map = {
    marathi: {
      title: 'त्रिकोणमितीचे ३ महत्त्वाचे फॉर्मुले (3 Trigonometry Formulas)',
      steps: [
        '1. sin²θ + cos²θ = 1 (पायथागोरसचा मुख्य नियम)',
        '2. 1 + tan²θ = sec²θ',
        '3. 1 + cot²θ = cosec²θ (तसेच tan θ = sin θ / cos θ)'
      ],
      spoken: 'Teen mahattvache trigonometry formulas ahet: Pahila, sine square theta plus cosine square theta equals 1. Dusra, 1 plus tan square theta equals sec square theta. Tisra, 1 plus cot square theta equals cosec square theta.'
    },
    hindi: {
      title: 'त्रिकोणमिति के 3 मुख्य सूत्र (Trigonometry Formulas)',
      steps: [
        '1. sin²θ + cos²θ = 1',
        '2. 1 + tan²θ = sec²θ',
        '3. 1 + cot²θ = cosec²θ (और tan θ = sin θ / cos θ)'
      ],
      spoken: 'Trikonmiti ke teen mukhya sutra hain: Pehla, sine square theta plus cosine square theta barabar 1. Dusra, 1 plus tan square theta barabar sec square theta. Tisra, 1 plus cot square theta barabar cosec square theta.'
    },
    english: {
      title: '3 Essential Trigonometry Formulas',
      steps: [
        '1. sin²θ + cos²θ = 1',
        '2. 1 + tan²θ = sec²θ',
        '3. 1 + cot²θ = cosec²θ (plus tan θ = sin θ / cos θ)'
      ],
      spoken: 'Here are three essential trigonometry formulas. First, sine squared theta plus cosine squared theta equals 1. Second, 1 plus tan squared theta equals sec squared theta. Third, 1 plus cot squared theta equals cosec squared theta.'
    },
    tamil: {
      title: '3 முக்கிய திரிகோணமிதி சூத்திரங்கள்',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (மற்றும் tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    telugu: {
      title: '3 ముఖ్యమైన త్రికోణమితి సూత్రాలు',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (మరియు tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    bengali: {
      title: 'ত্রিকোণমিতির ৩টি প্রধান সূত্র',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (এবং tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    gujarati: {
      title: 'ત્રિકોણમિતિના 3 મુખ્ય સૂત્રો',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (અને tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    kannada: {
      title: 'ತ್ರಿಕೋನಮಿತಿಯ 3 ಮುಖ್ಯ ಸೂತ್ರಗಳು',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (ಮತ್ತು tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    malayalam: {
      title: 'ത്രികോണമിതിയിലെ 3 പ്രധാന സൂത്രവാക്യങ്ങൾ',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (കൂടാതെ tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    punjabi: {
      title: 'ਤਿਕੋਣਮਿਤੀ ਦੇ 3 ਮੁੱਖ ਫਾਰਮੂਲੇ',
      steps: ['1. sin²θ + cos²θ = 1', '2. 1 + tan²θ = sec²θ', '3. 1 + cot²θ = cosec²θ (ਅਤੇ tan θ = sin θ / cos θ)'],
      spoken: 'Three trigonometry formulas: sine squared theta plus cosine squared theta equals 1, 1 plus tan squared theta equals sec squared theta, and 1 plus cot squared theta equals cosec squared theta.'
    },
    hinglish: {
      title: 'Trigonometry ke 3 Sabse Important Formulas',
      steps: [
        '1. sin²θ + cos²θ = 1',
        '2. 1 + tan²θ = sec²θ',
        '3. 1 + cot²θ = cosec²θ (aur tan θ = sin θ / cos θ)'
      ],
      spoken: 'Trigonometry ke teen sabse zaroori formulas hain: Pehla, sine square theta plus cosine square theta equals 1. Dusra, 1 plus tan square theta equals sec square theta. Tisra, 1 plus cot square theta equals cosec square theta.'
    }
  };
  return { topic: 'Maths · Trigonometry', ...(map[lang] || map.hinglish) };
}

const SCIENCE_TOPICS = [
  {
    keywords: ['photosynthesis', 'dark reaction', 'calvin', 'chloroplast'],
    topic: 'Biology · Photosynthesis',
    responses: {
      hinglish: {
        title: 'Photosynthesis ka Dark Reaction (Calvin Cycle)',
        steps: [
          'Dark reaction ka matlab yeh nahi ki yeh raat mein hota hai—bas isko direct sunlight nahi chahiye.',
          'Light reaction mein bane ATP aur NADPH energy se plant hawa se CO2 pakadta hai.',
          'Chloroplast ke stroma mein CO2 aur energy milkar glucose (khana) banate hain.'
        ],
        spoken: 'Dark reaction ko direct sunlight nahi chahiye. Light reaction mein bani ATP aur NADPH energy se plant CO2 ko glucose mein badalta hai.'
      },
      english: {
        title: 'Photosynthesis: Dark Reaction',
        steps: [
          'Dark reaction does not require direct sunlight.',
          'It uses ATP and NADPH from the light reaction to convert CO2 into glucose inside the stroma.'
        ],
        spoken: 'Dark reaction does not need direct sunlight. It uses ATP and NADPH from the light reaction to turn carbon dioxide into glucose.'
      }
    }
  },
  {
    keywords: ['newton', 'third law', 'action', 'reaction', 'motion'],
    topic: 'Physics · Laws of Motion',
    responses: {
      hinglish: {
        title: "Newton's Third Law: Action & Reaction",
        steps: [
          'Har action ka ek equal aur opposite reaction hota hai.',
          'Dono forces do alag objects par lagte hain, isliye cancel nahi hote.',
          'Example: Boat se kinare par koodte waqt aap aage jaate ho aur boat peeche khisakti hai.'
        ],
        spoken: 'Every action has an equal and opposite reaction, acting on two different objects. For example, jumping off a boat pushes the boat backward.'
      },
      english: {
        title: "Newton's Third Law of Motion",
        steps: [
          'Every action has an equal and opposite reaction.',
          'The two forces act on different objects, so they never cancel out.',
          'Example: Jumping off a boat pushes you forward and the boat backward.'
        ],
        spoken: 'Every action has an equal and opposite reaction acting on two different objects, like jumping forward off a boat.'
      }
    }
  },
  {
    keywords: ['ohm', 'voltage', 'current', 'resistance', 'v=ir'],
    topic: 'Physics · Electricity',
    responses: {
      hinglish: {
        title: "Ohm's Law (V = I × R)",
        steps: [
          'V (Voltage) = electrical pressure, I (Current) = flow, R (Resistance) = rukaawat.',
          'Example: 12V battery aur 4 Ohm bulb par Current I = 12 / 4 = 3 Ampere hoga.'
        ],
        spoken: 'Ohms law is V equals I times R. For a 12 volt battery and 4 ohm resistor, current is 3 amperes.'
      },
      english: {
        title: "Ohm's Law (V = I × R)",
        steps: [
          'Voltage equals Current multiplied by Resistance (V = I × R).',
          'Example: A 12V battery across 4 Ohms produces 3 Amps of current.'
        ],
        spoken: 'Ohms law states that Voltage equals Current times Resistance. Twelve volts across 4 ohms gives 3 amps.'
      }
    }
  }
];

function isNoisyOrUnclear(query) {
  const cleaned = (query || '').trim();
  if (!cleaned || cleaned.length < 2) return true;
  if (cleaned === '[noise]' || (/noise|static|inaudible|shor/i.test(cleaned) && cleaned.length < 22)) {
    return true;
  }
  return false;
}

function stripWakeName(query, assistantName) {
  let q = (query || '').trim();
  const names = ['jarvis', 'sawaalbol', 'ash'];
  if (assistantName && assistantName.trim()) {
    names.unshift(assistantName.trim().toLowerCase());
  }
  for (const name of names) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`^(?:hey\\s+|hi\\s+|ok\\s+)?${escaped}[,:\\s]+`, 'i');
    if (re.test(q)) {
      q = q.replace(re, '').trim();
      break;
    }
  }
  return q;
}

function buildDoubtResponse({ query, language = 'hinglish', mode = 'normal', hasPhoto = false, assistantName = 'Jarvis' }) {
  query = stripWakeName(query, assistantName);
  const lang = SUPPORTED_LANGUAGES[language] ? language : 'hinglish';
  const langLabel = SUPPORTED_LANGUAGES[lang].label;

  if (isNoisyOrUnclear(query)) {
    const noiseMsg =
      lang === 'english'
        ? 'Background noise made that hard to hear. Please tap the orb and try again.'
        : 'Thoda shor tha ya awaaz clear nahi aayi. Ek baar phir bolo ya text edit karo.';
    return {
      status: 'unclear',
      topic: 'Audio Check',
      title: lang === 'english' ? 'Could not hear clearly' : 'Awaaz clear nahi aayi',
      steps: [noiseMsg],
      spokenText: noiseMsg,
      followUpHint: 'Tip: Speak slightly closer to the mic or tap a quick prompt.'
    };
  }

  const qLower = query.toLowerCase();

  // 1. Check Calculus / Derivatives
  if ((/deriv|differenti|अवकलन|d\/dx|1\/x|(?:one|1)\s*(?:by|upon|over)\s*(?:x|ex|extra)/.test(qLower) || (/x\^\d/.test(qLower) && !/=/.test(qLower))) && !/integrat|समाकलन/.test(qLower)) {
    const solved = solveDerivative(query, lang);
    if (solved) {
      return {
        status: 'ok',
        topic: `${solved.topic} · ${langLabel}`,
        title: solved.title,
        steps: mode === 'simpler' ? [solved.steps[solved.steps.length - 1]] : solved.steps,
        spokenText: solved.spoken,
        followUpHint: 'Ask another equation, e.g. "x^3 ka derivative" or "x^2 - 5x + 6 = 0".'
      };
    }
  }

  // 2. Check Integrals
  if (/integrat|समाकलन/.test(qLower)) {
    const solved = solveIntegral(query);
    if (solved) {
      return {
        status: 'ok',
        topic: `${solved.topic} · ${langLabel}`,
        title: solved.title,
        steps: solved.steps,
        spokenText: solved.spoken,
        followUpHint: 'Try asking "derivative of 1/x" or "sin(x) derivative".'
      };
    }
  }

  // 3. Check Algebra / Arithmetic
  const alg = solveQuadraticOrLinear(query);
  if (alg) {
    return {
      status: 'ok',
      topic: `${alg.topic} · ${langLabel}`,
      title: alg.title,
      steps: alg.steps,
      spokenText: alg.spoken,
      followUpHint: 'You can also ask quadratic equations like "x^2 - 5x + 6 = 0".'
    };
  }

  // 4. Check Trigonometry (including Marathi "ट्रिग्नोमेट्री" / Hindi "त्रिकोणमिति")
  if (/trig|ट्रिग्नोमेट्री|त्रिकोणमिति|sin|cos|tan|फॉर्मुला|formula/.test(qLower)) {
    const trig = getTrigonometryFormulas(lang);
    return {
      status: 'ok',
      topic: `${trig.topic} · ${langLabel}`,
      title: trig.title,
      steps: trig.steps,
      spokenText: lang === 'hinglish' || lang === 'english' ? trig.spoken : trig.steps.join(' '),
      followUpHint: 'Want to solve an identity or derivative? Just ask!'
    };
  }

  // 5. Check Science Topics
  const sci = SCIENCE_TOPICS.find((t) => t.keywords.some((k) => qLower.includes(k)));
  if (sci) {
    const content = sci.responses[lang] || sci.responses.hinglish || sci.responses.english;
    return {
      status: 'ok',
      topic: `${sci.topic} · ${langLabel}`,
      title: content.title,
      steps: content.steps,
      spokenText: content.spoken,
      followUpHint: 'Ask a follow-up or add your Gemini API key in AI Engine for any open-ended topic.'
    };
  }

  // 6. Open-ended fallback (clear & honest, prompting optional Gemini key for non-syllabus questions)
  const photoNote = hasPhoto ? ' (with your attached photo)' : '';
  const msg =
    lang === 'english'
      ? `Built-in solver handles Maths (1/x derivative, quadratics, trigonometry) and core Science (Newton's laws, Ohm's law, Photosynthesis). Try asking about one of these topics!`
      : `Built-in engine Maths (1/x derivative, quadratic, trigonometry) aur core Science (Newton's laws, Ohm's law, Photosynthesis) solve karta hai. Aap in topics par koi bhi sawal pooch sakte ho!`;

  return {
    status: 'ok',
    topic: `Built-in Solver · ${langLabel}`,
    title: `Need Live AI for: "${query.slice(0, 48)}${query.length > 48 ? '...' : ''}"`,
    steps: [msg],
    spokenText: msg,
    followUpHint: 'Try built-in examples: "1/x derivation", "x^2 - 5x + 6 = 0", or "3 trigonometry formulas".'
  };
}

function evaluateSpeakPractice({ transcript, topic }) {
  const text = (transcript || '').trim();
  if (isNoisyOrUnclear(text)) {
    return {
      status: 'unclear',
      message: 'Awaaz clear nahi aayi—ek baar shant jagah se 2–3 sentences bolkar try karo!'
    };
  }

  const words = text.split(/\s+/).filter(Boolean);
  const fillerRegex = /\b(um+|uh+|ah+|like|actually|basically|matlab|vo|woh)\b/gi;
  const fillers = text.match(fillerRegex) || [];
  const clarityScore = Math.max(55, Math.min(96, 78 + Math.min(words.length, 25) * 0.6 - fillers.length * 5));

  const wentWell =
    words.length >= 18
      ? `Good flow! You spoke ${words.length} words naturally and built a complete thought.`
      : 'You spoke clearly and stayed on topic without freezing up.';

  let tip = 'Try pausing for half a second between sentences instead of rushing.';
  if (fillers.length > 0) {
    const uniqueFillers = [...new Set(fillers.map((f) => f.toLowerCase()))].slice(0, 3).join(', ');
    tip = `Watch out for filler words (${uniqueFillers}). A short silent pause sounds much more confident.`;
  } else if (words.length < 12) {
    tip = 'Try adding one concrete example or reason to make your answer feel fuller (aim for 20–30 words).';
  }

  let smootherSentence = 'I am currently pursuing my studies and enjoy solving real-world problems by building practical projects.';
  const tLower = (topic || '').toLowerCase();
  if (tLower.includes('interview') || text.toLowerCase().includes('myself') || text.toLowerCase().includes('name')) {
    smootherSentence = 'Hi, I am a student passionate about technology, and I recently built a voice-first app to help students learn faster.';
  } else if (tLower.includes('subject') || text.toLowerCase().includes('subject')) {
    smootherSentence = 'My favorite subject is Science because it explains how everyday things work, from electricity at home to how plants grow.';
  } else if (tLower.includes('cafe') || text.toLowerCase().includes('coffee')) {
    smootherSentence = 'Excuse me, could I please have one medium cold coffee with less sugar, and a veg sandwich?';
  }

  return {
    status: 'ok',
    wordCount: words.length,
    fillerCount: fillers.length,
    clarityScore: Math.round(clarityScore),
    wentWell,
    tip,
    smootherSentence
  };
}

module.exports = {
  SUPPORTED_LANGUAGES,
  buildDoubtResponse,
  evaluateSpeakPractice
};
