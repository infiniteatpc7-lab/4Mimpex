// real 4M Impex product images
import imgRoseGoldReady from '/public/file_0000000090388211bc8966e176db535e.png'
import imgAntiTarnish from '/public/file_0000000045ec82119f6dc1cc32b59d34.png'
import imgSteelPlating from '/public/file_000000001fb08211b7ecef5a3f7d1e72.png'
import imgCarbonCleaner from '/public/file_00000000ec788211964a46487cffe953.png'
import imgRoseGoldMakeUp from '/public/file_00000000d3f08211ba6dac0f65e1025e.png'
import imgDegreasingPowder from '/public/file_00000000ca248211921396180a2933a5.png'
import imgCocoSolution from '/public/file_00000000aaf08211bfe47ee5a6a64e89.png'
import imgUltraCleaning from '/public/file_00000000a07482119008cbc8d8f3e804.png'

/* icon image */
import icon1 from '/public/images/service/icon-1.svg'
import icon2 from '/public/images/service/icon-2.svg'
import icon3 from '/public/images/service/icon-3.svg'
import icon4 from '/public/images/service/icon-4.svg'

const Services = [
    {
        id: 1,
        image: imgRoseGoldReady,
        icon: icon1,
        simage: imgRoseGoldReady,
        banner: '/images/service-banners/banner-gold-plating.jpg',
        title: 'Rose Gold Ready',
        description: '5 Ltr. ready-to-use rose gold plating bath (gold already added) for uniform finish on any base metal.',
        slug: 'Rose-Gold-Ready',
        overview: '4M Impex Rose Gold Ready (5 Ltr.) is a ready-to-use gold-added plating solution formulated for consistent, vibrant rose gold deposition on jewellery and plating job-work lots. (Yellow Gold Ready-to-Use is also available in our ready-to-use gold series.)',
        approach: 'Balanced for industrial jewellery plating lines with simple SS anode operation, rapid 20–30 second plating cycles, and consistent colour stability across batches.',
        capabilities: [
            'Net Weight: 5 Ltr. (Only For Industrial Use — No GHS)',
            'Measurement: Gold is already added (Ready-to-Use)',
            'Operating Temperature: 45–50°C | Voltage: 4–6V',
            'Anode: SS (Stainless Steel) | Timing: 20–30 Sec (depending on colour)'
        ],
        workProcess: [
            'Pre-clean jewellery with Ultra Cleaning Solution and Degreasing Cleaning Powder.',
            'Apply COCO Solution (Base Rose Gold Coat) for optimal rose tone adhesion.',
            'Plate in Rose Gold Ready at 45–50°C, 4–6V with SS anode for 20–30 seconds.',
            'Rinse cleanly and seal with Anti-Tarnish / E-Coating for long-lasting wear.'
        ]
    },
    {
        id: 2,
        image: imgRoseGoldMakeUp,
        icon: icon2,
        simage: imgRoseGoldMakeUp,
        banner: '/images/service-banners/banner-gold-plating.jpg',
        title: 'Rose Gold Make Up',
        description: '5 Ltr. cyanide-free make-up bath where gold (1 g GPC/Litre) is added directly by the workshop.',
        slug: 'Rose-Gold-Make-Up',
        overview: '4M Impex Rose Gold Make Up (5 Ltr.) gives jewellery manufacturers and plating job-work workshops complete control over gold concentration. Supplied without gold in a cyanide-free base; Yellow Gold Make-Up (Cyanide-Free) is also available.',
        approach: 'Engineered for repeatable rose gold brilliance when charged with 1 g GPC/Litre, reducing cyanide-related hazards while maintaining tight control over deposit shade.',
        capabilities: [
            'Net Weight: 5 Ltr. (Cyanide-Free Make-Up Series)',
            'Measurement: Add 1 Grm GPC / Liter',
            'Operating Temperature: 45–50°C | Voltage: 4–6V',
            'Anode: SS (Stainless Steel) | Timing: 20–30 Sec (depending on colour)'
        ],
        workProcess: [
            'Prepare the Rose Gold Make Up tank and dissolve 1 g GPC per litre as instructed.',
            'Pre-treat base metal using Degreasing Cleaning Powder and COCO Solution undercoat.',
            'Plate at 45–50°C and 4–6V with SS anode for 20–30 seconds.',
            'Replenish gold content periodically and protect finished pieces with Anti-Tarnish.'
        ]
    },
    {
        id: 3,
        image: imgCocoSolution,
        icon: icon3,
        simage: imgCocoSolution,
        banner: '/images/service-banners/banner-base-activation.jpg',
        title: 'COCO Solution (Base Coat)',
        description: '5 Ltr. base rose gold undercoat engineered for strong adhesion and rich tone before rose gold plating.',
        slug: 'COCO-Solution-Base-Rose-Gold-Coat',
        overview: 'COCO Solution (Base Rose Gold Coat, 5 Ltr.) acts as a dedicated intermediate undercoat before rose gold plating. It prevents base-metal bleed-through and creates an even, bright foundation for Rose Gold Ready and Rose Gold Make Up baths.',
        approach: 'Formulated for uniform throwing power and reliable bonding across brass, copper, silver, and nickel-plated jewellery.',
        capabilities: [
            'Net Weight: 5 Ltr. (Base Rose Gold Undercoat)',
            'Operating Temperature: 45–50°C | Voltage: 4–6V',
            'Anode: SS / Copper | Timing: 1–1.5 Mins',
            'Enhances colour depth and wear durability of final rose gold deposits'
        ],
        workProcess: [
            'Clean and degrease jewellery thoroughly prior to undercoat immersion.',
            'Immerse in COCO Solution at 45–50°C and 4–6V using SS or Copper anode for 1–1.5 minutes.',
            'Rinse thoroughly in clean water without touching the activated surface.',
            'Transfer immediately to Rose Gold Ready or Rose Gold Make Up bath.'
        ]
    },
    {
        id: 4,
        image: imgSteelPlating,
        icon: icon4,
        simage: imgSteelPlating,
        banner: '/images/service-banners/banner-base-activation.jpg',
        title: 'Steel Plating Solution',
        description: '5 Ltr. room-temperature gold-free steel activation & plating solution for strong adhesion before gold plating.',
        slug: 'Steel-Plating-Solution',
        overview: '4M Impex Steel Plating (5 Ltr.) is a gold-free activation and base-plating solution designed to activate stainless steel and base metals prior to precious-metal plating. (Nickel Plating & Silver Instant White solutions are also supported in our base-metal line.)',
        approach: 'Operates efficiently at room temperature with low voltage (1.5–3.5V), preventing peeling and ensuring rock-solid bonding on steel jewellery and watch/fashion accessories.',
        capabilities: [
            'Net Weight: 5 Ltr. (Gold-Free Steel Activation)',
            'Operating Temperature: Room Temperature',
            'Voltage: 1.5–3.5V | Anode: SS / Platinum',
            'Timing: 1–1.5 Mins | Eliminates peeling on stainless steel substrates'
        ],
        workProcess: [
            'Degrease steel jewellery with Degreasing Cleaning Powder and rinse well.',
            'Activate in Steel Plating bath at room temperature, 1.5–3.5V (SS/Platinum anode) for 1–1.5 mins.',
            'Rinse promptly in clean water to maintain active surface state.',
            'Proceed directly to Rose Gold, Yellow Gold, or COCO undercoat plating.'
        ]
    },
    {
        id: 5,
        image: imgUltraCleaning,
        icon: icon1,
        simage: imgUltraCleaning,
        banner: '/images/service-banners/banner-cleaning.jpg',
        title: 'Ultra Cleaning Solution',
        description: '5 Ltr. ultrasonic dust-cleaning solution (50 ml/Ltr) that restores bright jewellery shine after cleaning.',
        slug: 'Ultra-Cleaning-Solution',
        overview: '4M Impex Ultra Cleaning Solution (5 Ltr.) is a high-efficiency ultrasonic jewellery cleaner formulated to lift embedded dust, buffing compound, and workshop grime while leaving a bright, clean lustre.',
        approach: 'Concentrated 50 ml/Ltr dosage works quickly in heated ultrasonic tanks (45–50°C) in just 2–3 minutes without etching delicate stone settings or alloys.',
        capabilities: [
            'Net Weight: 5 Ltr. (Concentrated Common Item)',
            'Measurement / Dilution: 50 ml / Litre',
            'Operating Temperature: 45–50°C | Timing: 2–3 Mins',
            'Removes dust from jewellery and restores shine after cleaning'
        ],
        workProcess: [
            'Dilute Ultra Cleaning Solution at 50 ml per litre of clean water in the ultrasonic tank.',
            'Heat bath to 45–50°C and run ultrasonic cycle for 2–3 minutes.',
            'Rinse jewellery thoroughly in clean running or distilled water.',
            'Proceed to Degreasing Cleaning Powder or dry for showroom display.'
        ]
    },
    {
        id: 6,
        image: imgDegreasingPowder,
        icon: icon2,
        simage: imgDegreasingPowder,
        banner: '/images/service-banners/banner-cleaning.jpg',
        title: 'Degreasing Cleaning Powder',
        description: '5 Kg electro-degreasing powder (80–100 g/Ltr) removing fingerprints, oil, and dust before plating.',
        slug: 'Degreasing-Cleaning-Powder',
        overview: '4M Impex Degreasing Cleaning Powder (5 Kg) is a heavy-duty pre-plating electrocleaner formulated to strip fingerprints, polishing oils, grease, and fine dust before any nickel, steel, silver, or gold plating tank.',
        approach: 'Delivers fast, spot-free wetting in 1–1.5 minutes at 6–7V with an SS anode, preventing blistering and uneven deposits.',
        capabilities: [
            'Net Weight: 5 Kg Pouch (Pre-Plating Essential)',
            'Measurement: 80–100 g / Litre',
            'Temperature: Room Temp / 45–50°C | Voltage: 6–7V',
            'Anode: SS | Timing: 1–1.5 Mins'
        ],
        workProcess: [
            'Dissolve 80–100 g per litre of Degreasing Cleaning Powder in the cleaning tank.',
            'Operate at room temperature or 45–50°C with SS anode at 6–7V for 1–1.5 minutes.',
            'Check for a clean water-break-free surface on the jewellery rack.',
            'Rinse thoroughly before entering activation, COCO, or gold plating baths.'
        ]
    },
    {
        id: 7,
        image: imgCarbonCleaner,
        icon: icon3,
        simage: imgCarbonCleaner,
        banner: '/images/service-banners/banner-cleaning.jpg',
        title: 'Carbon & Oxide Cleaner',
        description: '5 Ltr. ready-to-use cleaner that strips heavy oxidation, carbon residue, and tarnish in 1–2 minutes.',
        slug: 'Carbon-and-Oxide-Cleaner',
        overview: '4M Impex Carbon Cleaner (5 Ltr.) is a ready-to-use room-temperature solution engineered to rapidly remove stubborn oxidation, carbon scale, and darkened tarnish from chains, rings, and jewellery castings.',
        approach: 'Works straight out of the carboy in 1–2 minutes without heating, restoring bright base-metal clarity before polishing or plating.',
        capabilities: [
            'Net Weight: 5 Ltr. (Ready-to-Use Common Item)',
            'Measurement: Ready to Use (no dilution required)',
            'Operating Temperature: Room Temperature',
            'Timing: 1–2 Mins (depending on cleaning requirement)'
        ],
        workProcess: [
            'Pour Carbon Cleaner into a dedicated acid-resistant dipping vessel at room temperature.',
            'Immerse oxidized or carbon-stained jewellery for 1–2 minutes until clean.',
            'Remove and rinse thoroughly with running water immediately.',
            'Follow with Ultra Cleaning Solution or plating pre-treatment.'
        ]
    },
    {
        id: 8,
        image: imgAntiTarnish,
        icon: icon4,
        simage: imgAntiTarnish,
        banner: '/images/service-banners/banner-finish.jpg',
        title: 'Anti-Tarnish / E-Coating',
        description: '5 Ltr. 2-in-1 protective coating seal (with or without current) for long-lasting plated jewellery shine.',
        slug: 'Anti-Tarnish-E-Coating',
        overview: '4M Impex Anti-Tarnish / E-Coating (5 Ltr.) provides a clear, durable 2-in-1 protective coating seal (usable both with current and without current) over gold-plated and silver jewellery, locking in brilliance for extended everyday wear.',
        approach: 'Seals microscopic pores against sweat, moisture, and atmospheric oxidation—ideal as the final protective barrier after plating or alongside gold purity QC checks.',
        capabilities: [
            'Net Weight: 5 Ltr. (2-in-1 With Current / Without Current)',
            'Measurement: Ready to use',
            'Operating Temperature: 70–80°C | Voltage: 6–7V',
            'Anode: MMO / Platinum | Timing: 5–8 Mins'
        ],
        workProcess: [
            'Complete final gold, rose gold, or silver plating and rinse thoroughly in DI water.',
            'Immerse in Anti-Tarnish / E-Coating at 70–80°C (6–7V with MMO/Platinum anode, or dip mode) for 5–8 minutes.',
            'Rinse lightly and bake/dry as recommended for maximum seal hardness.',
            'Also ask us about Gold Purity / Fake-Gold Testing reagents for incoming metal QC.'
        ]
    }
];
export default Services;
