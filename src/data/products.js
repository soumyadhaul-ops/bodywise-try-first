export const CATEGORIES = [
  { id: 'all', label: 'All Minis' },
  { id: 'face', label: 'Face Care' },
  { id: 'body', label: 'Body Care' },
  { id: 'hair', label: 'Hair Care' },
];

export const PRODUCTS = [
  {
    id: 'salicylic-face-wash',
    name: 'Salicylic Acid Face Wash',
    category: 'face',
    categoryLabel: 'Face Care',
    image: './images/salicylic-face-wash.jpg',
    shortDescription:
      'A gentle foaming gel cleanser formulated to clear surface oil and keep pores feeling unclogged without tight dryness.',
    purpose:
      'Helps wash away excess sebum, daily buildup, and pore-clogging residue on oil-prone or blemish-prone skin.',
    sizes: {
      sample: { label: '10 ml', price: 79, duration: '~7–10 washes' },
      travel: { label: '30 ml', price: 179, duration: '~25–30 washes' },
    },
    applicationOrder: 'Step 1 — Cleanse',
    timeOfDay: 'AM or PM (once daily to start)',
    orderRank: 1,
    activeGroup: 'exfoliant-face',
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['acne', 'excess-oil', 'general-maintenance'],
    keyIngredients: [
      {
        name: 'Salicylic Acid (BHA)',
        explanation:
          'An oil-soluble exfoliant that loosens trapped oil and dead skin cells inside pores.',
      },
      {
        name: 'Mild Plant-Derived Surfactants',
        explanation:
          'Cleansing agents that remove surface grime without stripping the skin barrier.',
      },
    ],
    howToUse:
      'Dampen face with lukewarm water. Massage a pea-sized amount gently for 20–30 seconds, avoiding the eye area. Rinse thoroughly and pat dry. Start once daily in the evening for the first week.',
    suitability:
      'Best suited for oily, combination, and congestion-prone skin. Less ideal for very dry or reactive skin if used twice daily.',
    warnings:
      'Avoid pairing in the same routine with other strong exfoliating acids or physical scrubs. Follow with moisturiser, and use sunscreen during the day.',
    patchTestNote:
      'Test a small diluted amount along the jawline for 24 hours before full-face use, especially if your skin feels sensitised.',
    realisticExpectations:
      'A 10 ml sample helps you evaluate whether the cleanser feels non-stripping and comfortable on your skin over 7–10 days.',
    fullSizeContext: 'Usually available as a daily 100 ml cleanser once you confirm skin comfort.',
  },
  {
    id: 'niacinamide-serum',
    name: 'Niacinamide Serum',
    category: 'face',
    categoryLabel: 'Face Care',
    image: './images/niacinamide-serum.jpg',
    shortDescription:
      'A lightweight, water-based serum designed to support balanced oil levels and smoother-looking skin tone.',
    purpose:
      'Supports the skin moisture barrier, helps manage daytime shine, and gradually evens out dull or uneven-looking tone.',
    sizes: {
      sample: { label: '5 ml', price: 99, duration: '~10–14 days' },
      travel: { label: '15 ml', price: 229, duration: '~3–4 weeks' },
    },
    applicationOrder: 'Step 2 — Treat',
    timeOfDay: 'AM & PM (or PM only if layering with actives)',
    orderRank: 2,
    activeGroup: 'niacinamide',
    skinTypes: ['oily', 'combination', 'normal', 'sensitive', 'dry'],
    concerns: ['excess-oil', 'uneven-skin-tone', 'acne', 'general-maintenance'],
    keyIngredients: [
      {
        name: 'Niacinamide (Vitamin B3)',
        explanation:
          'A barrier-supporting vitamin that helps balance visible oiliness and refine the look of uneven tone.',
      },
      {
        name: 'Humectant Base (Glycerin)',
        explanation:
          'Draws light hydration into the outer skin layer so the serum absorbs without tackiness.',
      },
    ],
    howToUse:
      'After cleansing on slightly damp skin, apply 2–3 drops across face and neck. Wait 30 seconds before applying moisturiser.',
    suitability:
      'Suitable for most skin types, including combination and mild sensitive skin when introduced gradually.',
    warnings:
      'If using alongside a salicylic acid cleanser, introduce one new product at a time (3–4 days apart) so you know how your skin responds. Discontinue if persistent tingling or redness occurs.',
    patchTestNote:
      'Apply 1 drop behind the ear or on the inner forearm for 24 hours prior to facial application.',
    realisticExpectations:
      'The 5 ml sample lets you test absorption, layering under sunscreen, and whether your skin tolerates the concentration comfortably.',
    fullSizeContext: 'Usually available in a 30 ml dropper bottle once texture and compatibility are confirmed.',
  },
  {
    id: 'moisturiser',
    name: 'Moisturiser',
    category: 'face',
    categoryLabel: 'Face Care',
    image: './images/moisturiser.jpg',
    shortDescription:
      'An everyday barrier-support moisturiser formulated for breathable hydration without a heavy greasy film.',
    purpose:
      'Locks in hydration, softens dry patches, and keeps skin comfortable—especially when using active cleansers or serums.',
    sizes: {
      sample: { label: '10 ml', price: 79, duration: '~10–12 days' },
      travel: { label: '30 ml', price: 179, duration: '~3–4 weeks' },
    },
    applicationOrder: 'Step 3 — Moisturise',
    timeOfDay: 'AM & PM',
    orderRank: 3,
    activeGroup: null,
    skinTypes: ['dry', 'normal', 'sensitive', 'combination', 'oily'],
    concerns: ['dryness', 'general-maintenance', 'acne', 'uneven-skin-tone', 'excess-oil'],
    keyIngredients: [
      {
        name: 'Ceramide-Supporting Lipids',
        explanation:
          'Replenish skin-identical moisture factors that help prevent water loss.',
      },
      {
        name: 'Panthenol (Pro-Vitamin B5)',
        explanation:
          'A soothing humectant known to calm feelings of tightness or dryness.',
      },
    ],
    howToUse:
      'Take a coin-sized amount and smooth evenly over face and neck after cleansing or serum application. Use a lighter layer in humid weather.',
    suitability:
      'Formulated for daily use across dry, normal, sensitive, and combination skin. Oily skin types can use a pea-sized layer at night.',
    warnings:
      'External use only. If your skin is actively irritated or broken, patch test before applying across the full face.',
    patchTestNote:
      'Test a small amount on the side of your cheek or jawline for 24 hours before regular twice-daily use.',
    realisticExpectations:
      'Helps you judge texture, finish under makeup or sunscreen, and overnight comfort before committing to a full tube.',
    fullSizeContext: 'Typically offered in a 50 ml–100 ml daily pack for ongoing barrier maintenance.',
  },
  {
    id: 'sunscreen',
    name: 'Sunscreen',
    category: 'face',
    categoryLabel: 'Face Care',
    image: './images/sunscreen.jpg',
    shortDescription:
      'A daily broad-spectrum UV fluid built for humid Indian weather with minimal white cast and a calm natural finish.',
    purpose:
      'Helps shield skin from daily UVA/UVB exposure, which is essential whenever using exfoliating acids or addressing uneven tone.',
    sizes: {
      sample: { label: '10 ml', price: 89, duration: '~5–7 morning uses' },
      travel: { label: '30 ml', price: 199, duration: '~2–3 weeks' },
    },
    applicationOrder: 'Step 4 — Protect (Morning)',
    timeOfDay: 'AM only (final skincare step)',
    orderRank: 4,
    activeGroup: null,
    skinTypes: ['oily', 'dry', 'combination', 'sensitive', 'normal'],
    concerns: ['uneven-skin-tone', 'general-maintenance', 'acne', 'dryness', 'excess-oil'],
    keyIngredients: [
      {
        name: 'Broad-Spectrum UV Filters',
        explanation:
          'Filter both UVA (tone & ageing rays) and UVB (surface burning rays) during outdoor exposure.',
      },
      {
        name: 'Light Emollient Base',
        explanation:
          'Helps the lotion spread evenly without pilling over serums or moisturisers.',
      },
    ],
    howToUse:
      'Apply generously (about two finger-lengths for face and neck) 15 minutes before stepping outdoors, as the final step of your morning routine. Reapply every 2–3 hours during direct sun exposure.',
    suitability:
      'Suitable for everyday urban wear across normal, combination, oily, and dry skin types.',
    warnings:
      'Avoid direct contact with eyes. Wash off thoroughly at the end of the day with a gentle cleanser.',
    patchTestNote:
      'Try on the jawline and neck for one morning first to verify eye comfort and finish.',
    realisticExpectations:
      'The 10 ml sample lets you check white cast, sweat comfort, and layering behaviour in your climate before buying full size.',
    fullSizeContext: 'Usually available as a 50 ml everyday morning protection tube.',
  },
  {
    id: 'salicylic-body-wash',
    name: 'Salicylic Acid Body Wash',
    category: 'body',
    categoryLabel: 'Body Care',
    image: './images/salicylic-body-wash.jpg',
    shortDescription:
      'A clarifying shower cleanser targeted at congested pores on the back, shoulders, and chest.',
    purpose:
      'Gently exfoliates sweat, excess oil, and dead skin buildup on blemish-prone or textured areas of the body.',
    sizes: {
      sample: { label: '15 ml', price: 89, duration: '~3–5 showers' },
      travel: { label: '50 ml', price: 219, duration: '~2–3 weeks' },
    },
    applicationOrder: 'Body Step 1 — Cleanse in Shower',
    timeOfDay: 'Once daily or alternate days in shower',
    orderRank: 5,
    activeGroup: 'exfoliant-body',
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['body-acne', 'rough-skin'],
    keyIngredients: [
      {
        name: 'Salicylic Acid (BHA)',
        explanation:
          'Breaks down pore-blocking sebum and dead cells on thicker body skin like back and upper arms.',
      },
      {
        name: 'Soothing Humectants',
        explanation:
          'Help balance the rinse-off formula so skin does not feel overly parched post-shower.',
      },
    ],
    howToUse:
      'Apply onto damp skin over back, shoulders, or chest. Lather gently and leave on for 60 seconds before rinsing thoroughly. Use 3–4 times a week initially.',
    suitability:
      'Designed for body skin prone to sweat congestion, back bumps, or rough texture. Not intended for facial use.',
    warnings:
      'Do not use on freshly shaved, broken, or irritated skin. Avoid combining with physical loofahs or abrasive body scrubs on the same day.',
    patchTestNote:
      'Test on a small patch of the upper arm or back for 24 hours before broader shower use.',
    realisticExpectations:
      'Sample size helps assess scent neutrality, rinse-off feel, and skin comfort after showering before investing in a full bottle.',
    fullSizeContext: 'Standard full size is typically a 200 ml–250 ml shower bottle.',
  },
  {
    id: 'urea-body-lotion',
    name: 'Urea Body Lotion',
    category: 'body',
    categoryLabel: 'Body Care',
    image: './images/urea-body-lotion.jpg',
    shortDescription:
      'A softening, fast-absorbing body lotion formulated for dry patches, elbows, knees, and rough texture.',
    purpose:
      'Draws moisture into dry skin while gently softening flaky or rough-feeling patches.',
    sizes: {
      sample: { label: '15 ml', price: 89, duration: '~4–6 targeted uses' },
      travel: { label: '50 ml', price: 199, duration: '~2–3 weeks' },
    },
    applicationOrder: 'Body Step 2 — Hydrate Post-Shower',
    timeOfDay: 'PM or after bathing',
    orderRank: 6,
    activeGroup: 'urea',
    skinTypes: ['dry', 'normal', 'combination', 'sensitive'],
    concerns: ['dryness', 'rough-skin'],
    keyIngredients: [
      {
        name: 'Urea',
        explanation:
          'A naturally occurring skin humectant that binds moisture and softens rough, dry surface buildup.',
      },
      {
        name: 'Nourishing Plant Emollients',
        explanation:
          'Smooth over flaky patches and seal in post-shower hydration without heavy stickiness.',
      },
    ],
    howToUse:
      'Apply onto slightly damp skin immediately after showering, focusing on dry limbs, elbows, and knees.',
    suitability:
      'Well suited for dry, flaky, or rough-textured body skin. Mild enough for regular post-shower use.',
    warnings:
      'Mild stinging may occur if applied over cracked or freshly shaved skin. If applying during the day on exposed arms or legs, follow with body sun protection.',
    patchTestNote:
      'Test on the inner forearm or ankle for 24 hours to check absorption and skin comfort.',
    realisticExpectations:
      'Allows you to test spreadability, non-greasy dry-down on clothing, and overnight softness before buying full size.',
    fullSizeContext: 'Usually offered as a 200 ml daily body lotion pump bottle.',
  },
  {
    id: 'underarm-roll-on',
    name: 'Underarm Roll-On',
    category: 'body',
    categoryLabel: 'Body Care',
    image: './images/underarm-roll-on.jpg',
    shortDescription:
      'An alcohol-free, gentle daily roll-on focused on odour control and comfortable underarm care.',
    purpose:
      'Helps neutralise odour-causing bacteria while keeping delicate underarm skin calm and non-sticky.',
    sizes: {
      sample: { label: '5 ml', price: 79, duration: '~7–10 days' },
      travel: { label: '20 ml', price: 189, duration: '~3–4 weeks' },
    },
    applicationOrder: 'Body Care — Clean Dry Skin',
    timeOfDay: 'AM after showering',
    orderRank: 7,
    activeGroup: 'mild-acid-body',
    skinTypes: ['normal', 'oily', 'combination', 'dry', 'sensitive'],
    concerns: ['underarm-care'],
    keyIngredients: [
      {
        name: 'Mild Exfoliating Acid Blend',
        explanation:
          'Helps maintain a balanced surface pH where odour-causing bacteria struggle to thrive.',
      },
      {
        name: 'Soothing Botanical Extracts',
        explanation:
          'Formulated without harsh drying alcohols to reduce everyday underarm friction discomfort.',
      },
    ],
    howToUse:
      'Roll a thin, even layer onto clean, completely dry underarms once daily. Allow 1–2 minutes to dry before dressing.',
    suitability:
      'Suitable for daily underarm care across most skin types. Note that exfoliating roll-ons should be introduced gently on sensitive underarms.',
    warnings:
      'Do not apply immediately after shaving, waxing, or epilating—wait at least 24 hours. Discontinue if underarm irritation develops.',
    patchTestNote:
      'Swipe once on a small area of clean underarm skin and wait 24 hours before daily use.',
    realisticExpectations:
      'The 5 ml mini lets you evaluate odour protection in humid weather, drying speed, and fabric transfer before upgrading.',
    fullSizeContext: 'Typically comes in a 50 ml everyday roll-on pack.',
  },
  {
    id: 'hair-growth-serum',
    name: 'Hair Growth Serum',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: './images/hair-growth-serum.jpg',
    shortDescription:
      'A lightweight, non-oily leave-in scalp serum designed to nourish roots and support fuller-looking hair with consistent routine use.',
    purpose:
      'Provides targeted scalp conditioning and root nourishment for individuals experiencing shedding or thin-looking hair.',
    sizes: {
      sample: { label: '5 ml', price: 119, duration: '~5–7 targeted scalp uses' },
      travel: { label: '15 ml', price: 269, duration: '~2–3 weeks' },
    },
    applicationOrder: 'Hair Step 2 — Leave-In Scalp Care',
    timeOfDay: 'PM on clean or dry scalp',
    orderRank: 8,
    activeGroup: 'scalp-serum',
    skinTypes: ['normal', 'oily', 'dry', 'combination', 'sensitive'],
    concerns: ['hair-fall'],
    keyIngredients: [
      {
        name: 'Peptide & Root-Nourishing Complex',
        explanation:
          'Conditions the scalp environment to support healthier-looking strands over consistent use.',
      },
      {
        name: 'Water-Based Non-Greasy Carrier',
        explanation:
          'Absorbs cleanly into the scalp without leaving hair weighed down or requiring immediate morning washing.',
      },
    ],
    howToUse:
      'Part clean, dry scalp into sections and apply a few drops directly onto thinning or concern areas. Massage gently with fingertips for 1–2 minutes. Leave in overnight; no rinse required.',
    suitability:
      'Suited for most scalp types looking for a non-greasy leave-in tonic.',
    warnings:
      'Cosmetic scalp care only—not a medical treatment for clinical hair loss or alopecia. Consult a dermatologist for sudden or patchy hair shedding.',
    patchTestNote:
      'Dab 1 drop behind the ear or at the nape hairline and wait 24 hours before full-scalp application.',
    realisticExpectations:
      'Trial sizes do not regrow hair in 1–2 weeks; they help you test whether the serum feels non-greasy, absorbs cleanly, and agrees with your scalp before committing to a multi-month routine.',
    fullSizeContext: 'Usually available as a 30 ml–60 ml bottle for consistent 8–12 week routines.',
  },
  {
    id: 'keratin-shampoo',
    name: 'Keratin Shampoo',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: './images/keratin-shampoo.jpg',
    shortDescription:
      'A mild, smoothing daily cleanser that softens dry, frizz-prone lengths without weighing down fine hair.',
    purpose:
      'Gently cleanses the scalp while helping rough, heat-styled, or dry strands feel softer and easier to detangle.',
    sizes: {
      sample: { label: '10 ml', price: 69, duration: '~2–3 washes' },
      travel: { label: '30 ml', price: 169, duration: '~6–8 washes' },
    },
    applicationOrder: 'Hair Step 1 — Cleanse & Smooth',
    timeOfDay: '2–3 times per week (wash days)',
    orderRank: 9,
    activeGroup: null,
    skinTypes: ['dry', 'normal', 'sensitive', 'combination'],
    concerns: ['damaged-hair', 'dry-scalp'],
    keyIngredients: [
      {
        name: 'Hydrolysed Keratin Proteins',
        explanation:
          'Small conditioning protein fragments that temporarily coat rough hair cuticles for smoother comb-through.',
      },
      {
        name: 'Sulphate-Free Cleansing Base',
        explanation:
          'Removes scalp buildup gently without excessively stripping natural hair oils.',
      },
    ],
    howToUse:
      'Dilute a coin-sized amount in wet palms, massage gently into the scalp, and let lather glide down lengths. Rinse thoroughly with cool or lukewarm water.',
    suitability:
      'Ideal for dry, colour-treated, frizzy, or heat-damaged hair and normal-to-dry scalps.',
    warnings:
      'If you experience heavy scalp flaking or excess oil buildup, rotate occasionally with a clarifying or anti-dandruff wash. Keep out of eyes.',
    patchTestNote:
      'Test a diluted drop behind the ear or on the inner wrist if you have fragrance or scalp sensitivities.',
    realisticExpectations:
      'A 10 ml sample covers 2–3 washes so you can feel lather quality, detangling ease, and post-dry softness in your own water hardness.',
    fullSizeContext: 'Usually offered as a 200 ml–250 ml regular wash bottle.',
  },
  {
    id: 'anti-dandruff-shampoo',
    name: 'Anti-Dandruff Shampoo',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: './images/anti-dandruff-shampoo.jpg',
    shortDescription:
      'A targeted scalp-balancing shampoo designed to lift visible flakes and calm itchy scalp buildup.',
    purpose:
      'Helps cleanse stubborn flakes and excess scalp oil while maintaining balanced scalp comfort.',
    sizes: {
      sample: { label: '10 ml', price: 79, duration: '~2–3 washes' },
      travel: { label: '30 ml', price: 179, duration: '~6–8 washes' },
    },
    applicationOrder: 'Hair Step 1 — Targeted Scalp Wash',
    timeOfDay: '2 times per week (alternate with mild shampoo)',
    orderRank: 10,
    activeGroup: 'scalp-active',
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['dandruff', 'dry-scalp'],
    keyIngredients: [
      {
        name: 'Scalp-Clearing Anti-Flake Agent',
        explanation:
          'Helps address flake-causing scalp buildup when given 2–3 minutes of contact time.',
      },
      {
        name: 'Cooling Soothing Agents',
        explanation:
          'Leave the scalp feeling clean and comfortable rather than tight.',
      },
    ],
    howToUse:
      'Apply to wet scalp, massage gently with fingertips (not nails), and leave on for 2–3 minutes before rinsing completely. Use 2 times a week.',
    suitability:
      'Best for flaky, itchy, or oil-prone scalps. Pair with a lightweight conditioner on hair lengths if ends feel dry.',
    warnings:
      'Do not use daily if your scalp is very dry—alternate with a mild shampoo like Keratin Shampoo. Avoid contact with eyes.',
    patchTestNote:
      'Apply a small amount along the nape of the neck for 10 minutes and rinse; observe for 24 hours before full scalp use.',
    realisticExpectations:
      'Helps you test scalp comfort, flake lift after 2–3 washes, and whether it leaves hair manageable before buying a full bottle.',
    fullSizeContext: 'Typically sold as a 150 ml–200 ml targeted scalp cleanser.',
  },
];

export const PRODUCT_MAP = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
