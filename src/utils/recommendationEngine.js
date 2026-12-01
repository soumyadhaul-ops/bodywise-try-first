import { PRODUCT_MAP, PRODUCTS } from '../data/products';

export const QUIZ_OPTIONS = {
  categories: [
    { id: 'face', label: 'Face care', note: 'Cleansers, serums, moisturiser & sunscreen' },
    { id: 'body', label: 'Body care', note: 'Body wash, lotion & underarm care' },
    { id: 'hair', label: 'Hair care', note: 'Shampoos & leave-in scalp serum' },
    { id: 'multiple', label: 'Multiple categories', note: 'Build a cross-category routine' },
  ],
  skinTypes: [
    { id: 'oily', label: 'Oily', note: 'Visible midday shine or congested pores' },
    { id: 'dry', label: 'Dry', note: 'Feels tight after washing or shows flaky patches' },
    { id: 'combination', label: 'Combination', note: 'Oily T-zone with normal or drier cheeks' },
    { id: 'sensitive', label: 'Sensitive', note: 'Reacts easily to fragrances or strong actives' },
    { id: 'normal', label: 'Normal', note: 'Generally balanced without major oil or dryness' },
    { id: 'not-sure', label: 'Not sure', note: 'We will favour gentle, broadly suitable picks' },
  ],
  concernsByCategory: {
    face: [
      { id: 'acne', label: 'Acne' },
      { id: 'excess-oil', label: 'Excess oil' },
      { id: 'dryness', label: 'Dryness' },
      { id: 'uneven-skin-tone', label: 'Uneven skin tone' },
      { id: 'general-maintenance', label: 'General maintenance' },
    ],
    body: [
      { id: 'body-acne', label: 'Body acne' },
      { id: 'dryness', label: 'Dryness' },
      { id: 'rough-skin', label: 'Rough skin' },
      { id: 'underarm-care', label: 'Underarm care' },
    ],
    hair: [
      { id: 'hair-fall', label: 'Hair fall' },
      { id: 'dandruff', label: 'Dandruff' },
      { id: 'dry-scalp', label: 'Dry scalp' },
      { id: 'damaged-hair', label: 'Damaged hair' },
    ],
  },
  budgets: [
    { id: 'under-299', label: 'Under ₹299', max: 299, note: 'Best for 2–3 targeted sample minis' },
    { id: '299-499', label: '₹299–₹499', max: 499, note: 'Fits a complete 3–5 step sample or mixed kit' },
    { id: '499-799', label: '₹499–₹799', max: 799, note: 'Fits travel sizes or multi-category routines' },
  ],
  packTypes: [
    { id: 'sample', label: 'Sample size', note: 'Smallest quantities to test skin/scalp feel first' },
    { id: 'travel', label: 'Travel size', note: 'Larger minis built for 2–3 week routines or trips' },
    { id: 'either', label: 'Either is fine', note: 'Mix sample & travel to fit your budget cleanly' },
  ],
};

function getConcernLabel(concernId) {
  const all = [
    ...QUIZ_OPTIONS.concernsByCategory.face,
    ...QUIZ_OPTIONS.concernsByCategory.body,
    ...QUIZ_OPTIONS.concernsByCategory.hair,
  ];
  return all.find((c) => c.id === concernId)?.label || concernId;
}

function getSkinLabel(skinId) {
  return QUIZ_OPTIONS.skinTypes.find((s) => s.id === skinId)?.label || skinId;
}

function pickSizeForProduct(product, packPref, remainingBudget) {
  if (packPref === 'sample') return 'sample';
  if (packPref === 'travel') {
    return product.sizes.travel.price <= remainingBudget ? 'travel' : 'sample';
  }
  // 'either': prefer travel if budget comfortably allows, else sample
  if (product.sizes.travel.price <= remainingBudget * 0.55) {
    return 'travel';
  }
  return 'sample';
}

function buildSelectionReason(product, skinType, selectedConcerns) {
  const matchedConcerns = selectedConcerns
    .filter((c) => product.concerns.includes(c))
    .map(getConcernLabel);
  const skinLabel = getSkinLabel(skinType).toLowerCase();

  if (matchedConcerns.length > 0 && skinType === 'sensitive') {
    return `Selected for your ${matchedConcerns.join(' & ').toLowerCase()} goal with sensitivity-aware usage guidance.`;
  }
  if (matchedConcerns.length > 0) {
    return `Matched to your ${matchedConcerns.join(' & ').toLowerCase()} concern${skinType !== 'not-sure' ? ` and ${skinLabel} skin profile` : ''}.`;
  }
  if (product.id === 'moisturiser') {
    return 'Included as a foundational barrier-support step so active products stay comfortable on your skin.';
  }
  if (product.id === 'sunscreen') {
    return 'Included as an essential morning UV protection step—especially important alongside active skincare.';
  }
  return `Recommended as a gentle complementary step suited for ${skinType === 'not-sure' ? 'most skin profiles' : `${skinLabel} skin`}.`;
}

export function generateRecommendations(answers) {
  const { category, skinType, concerns, budget, packType } = answers;
  const budgetConfig = QUIZ_OPTIONS.budgets.find((b) => b.id === budget) || QUIZ_OPTIONS.budgets[1];
  const maxBudget = budgetConfig.max;

  const activeCategories =
    category === 'multiple' ? ['face', 'body', 'hair'] : [category];

  // Score every eligible product deterministically from quiz answers
  const candidates = PRODUCTS.filter((p) => activeCategories.includes(p.category)).map((p) => {
    let score = 0;

    // Direct concern matches carry highest priority
    const concernMatches = concerns.filter((c) => p.concerns.includes(c)).length;
    score += concernMatches * 12;

    // Skin-type suitability
    if (skinType === 'not-sure') {
      score += p.activeGroup ? 1 : 4; // bias toward gentler basics when unsure
    } else if (p.skinTypes.includes(skinType)) {
      score += 5;
    } else {
      score -= 6;
    }

    // Sensitive skin guard: penalise exfoliating salicylic wash if user specifically has sensitive skin & dry/general concern
    if (skinType === 'sensitive' && p.activeGroup === 'exfoliant-face') {
      score -= concerns.includes('acne') ? 2 : 10;
    }
    if (skinType === 'dry' && p.activeGroup === 'exfoliant-face' && !concerns.includes('acne')) {
      score -= 8;
    }

    // Foundational face steps (moisturiser + sunscreen) get slight baseline bonus when face care is active
    if (activeCategories.includes('face') && (p.id === 'moisturiser' || p.id === 'sunscreen')) {
      score += 4;
    }

    return { product: p, score, concernMatches };
  });

  // Sort by highest relevance score, then routine orderRank
  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.product.orderRank - b.product.orderRank;
  });

  // Ensure sensible non-overwhelming routine size (2-4 items depending on budget & category count)
  const targetMaxItems =
    budget === 'under-299' ? 3 : category === 'multiple' ? 4 : 3;

  const selected = [];
  let runningTotal = 0;
  let hasFaceExfoliant = false;

  for (const item of candidates) {
    if (selected.length >= targetMaxItems) break;
    if (item.score <= 0 && selected.length >= 2) continue;

    // Avoid recommending two strong leave-on/wash exfoliants simultaneously for sensitive skin
    if (
      skinType === 'sensitive' &&
      item.product.activeGroup === 'exfoliant-face' &&
      hasFaceExfoliant
    ) {
      continue;
    }

    const remaining = maxBudget - runningTotal;
    const minItemPrice = item.product.sizes.sample.price;
    if (remaining < minItemPrice && selected.length >= 2) continue;

    let chosenSize = pickSizeForProduct(item.product, packType, remaining);
    let price = item.product.sizes[chosenSize].price;

    // If travel exceeds budget and we're still building the core 2-3 items, fall back to sample if needed
    if (runningTotal + price > maxBudget && item.product.sizes.sample.price <= remaining) {
      chosenSize = 'sample';
      price = item.product.sizes.sample.price;
    }

    if (runningTotal + price > maxBudget && selected.length >= 2) continue;

    if (item.product.activeGroup === 'exfoliant-face') hasFaceExfoliant = true;

    selected.push({
      product: item.product,
      recommendedSize: chosenSize,
      price,
      reason: buildSelectionReason(item.product, skinType, concerns),
    });
    runningTotal += price;
  }

  // Fallback guarantee: always return at least 2 safe items if budget was tight
  if (selected.length === 0) {
    const fallback = PRODUCT_MAP['moisturiser'];
    selected.push({
      product: fallback,
      recommendedSize: 'sample',
      price: fallback.sizes.sample.price,
      reason: 'A gentle daily hydration step suitable to begin testing safely.',
    });
    runningTotal = fallback.sizes.sample.price;
  }

  // Sort final routine in logical application order
  selected.sort((a, b) => a.product.orderRank - b.product.orderRank);

  // Build active-ingredient pairing & safety guidance
  const activeGroupsPresent = selected
    .map((s) => s.product.activeGroup)
    .filter(Boolean);

  const pairingNotes = [];
  if (
    activeGroupsPresent.includes('exfoliant-face') &&
    activeGroupsPresent.includes('niacinamide')
  ) {
    pairingNotes.push(
      'Active pairing guidance: Introduce the Salicylic Acid Face Wash and Niacinamide Serum 3–4 days apart—not on the exact same first night. Using the cleanser in the evening and Niacinamide in the morning (followed by Sunscreen) keeps skin comfortable.'
    );
  }
  if (activeGroupsPresent.includes('exfoliant-face') && !selected.some((s) => s.product.id === 'sunscreen')) {
    pairingNotes.push(
      'Sun protection reminder: Salicylic acid can increase sun sensitivity. Pair with broad-spectrum sunscreen every morning.'
    );
  }
  if (activeGroupsPresent.includes('exfoliant-body') && activeGroupsPresent.includes('urea')) {
    pairingNotes.push(
      'Body layering guidance: Use Salicylic Acid Body Wash only 3–4 times a week in the shower, and follow with Urea Body Lotion on dry areas—avoid harsh physical scrubs on the same days.'
    );
  }
  if (skinType === 'sensitive') {
    pairingNotes.push(
      'Sensitive skin check: Patch test each item behind the ear or along the jawline for 24 hours, and introduce only one new formulation every 3–4 days.'
    );
  }

  return {
    items: selected,
    totalPrice: runningTotal,
    budgetLabel: budgetConfig.label,
    withinBudget: runningTotal <= maxBudget,
    pairingNotes,
  };
}
