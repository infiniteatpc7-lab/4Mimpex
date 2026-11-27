import pimg1 from '/public/file_0000000090388211bc8966e176db535e.png';
import pimg2 from '/public/file_00000000aaf08211bfe47ee5a6a64e89.png';
import pimg3 from '/public/file_000000001fb08211b7ecef5a3f7d1e72.png';
import pimg4 from '/public/file_00000000ec788211964a46487cffe953.png';
import pimg5 from '/public/file_0000000045ec82119f6dc1cc32b59d34.png';

const Projects = [
    {
        id: '1',
        title: 'Rose Gold Ready Plating',
        subtitle: '45–50°C | 4–6V | 20–30 Sec',
        docomunt: '5 Ltr. gold-added Rose Gold Ready bath delivering fast, uniform rose gold plating on any base metal.',
        slug: 'Rose-Gold-Ready-Plating',
        pimg1: pimg1,
        pSimg: pimg1,
        location: 'Gold Jewellery & Job Work',
        date: 'Ready-to-Use',
        overview: 'Designed for Gold Jewellery Manufacturers and Plating Job Work units requiring fast, repeatable rose gold finishes with gold already pre-blended in the 5 Ltr. bath.',
        strategies: [
            'Pre-clean jewellery with Ultra Cleaning Solution and Degreasing Cleaning Powder.',
            'Apply COCO Solution (Base Rose Gold Coat) at 45–50°C for 1–1.5 mins.',
            'Plate with Rose Gold Ready at 45–50°C, 4–6V using SS anode for 20–30 sec.',
            'Seal finished jewellery with Anti-Tarnish / E-Coating for long-term durability.'
        ]
    },
    {
        id: '2',
        title: 'Rose Gold + COCO Undercoat',
        subtitle: 'Base Coat + Cyanide-Free Make-Up',
        docomunt: 'Pair COCO Solution (Base Rose Gold Coat) with Rose Gold Make Up (1 g GPC/Litre) for deep, lasting rose warmth.',
        slug: 'Rose-Gold-COCO-Undercoat',
        pimg1: pimg2,
        pSimg: pimg2,
        location: 'Fashion & Fine Jewellery',
        date: '2-Step System',
        overview: 'Combining COCO Solution undercoat with 4M Impex Rose Gold Make Up prevents base-metal bleed-through and allows workshops to add 1 g GPC/Litre directly.',
        strategies: [
            'Degrease at 6–7V for 1–1.5 mins using Degreasing Cleaning Powder (80–100 g/Ltr).',
            'Plate COCO Solution undercoat at 45–50°C, 4–6V (SS/Copper anode, 1–1.5 mins).',
            'Run Rose Gold Make Up (1 g GPC/Litre) at 45–50°C, 4–6V for 20–30 sec.',
            'Protect final finish with 2-in-1 Anti-Tarnish / E-Coating.'
        ]
    },
    {
        id: '3',
        title: 'Steel Activation & Base Plating',
        subtitle: 'Room Temp | 1.5–3.5V | 1–1.5 Mins',
        docomunt: 'Gold-free Steel Plating activation ensuring peel-free adhesion on stainless steel before gold plating.',
        slug: 'Steel-Activation-and-Base-Plating',
        pimg1: pimg3,
        pSimg: pimg3,
        location: 'Steel & Base Metal Lines',
        date: 'Gold-Free',
        overview: 'Stainless steel and base-metal jewellery demand reliable surface activation before precious-metal deposition. Steel Plating activates surfaces cleanly at room temperature.',
        strategies: [
            'Remove oils and fingerprints with Degreasing Cleaning Powder.',
            'Activate in Steel Plating at room temperature, 1.5–3.5V (SS/Platinum anode) for 1–1.5 mins.',
            'Rinse immediately in clean water without air-drying.',
            'Transfer straight into Rose Gold, Yellow Gold, or COCO undercoat baths.'
        ]
    },
    {
        id: '4',
        title: 'Oxide, Carbon & Ultrasonic Prep',
        subtitle: 'Ultra Clean + Degrease + Carbon Cleaner',
        docomunt: 'Complete pre-plating surface cleaning removing oxidation, carbon scale, dust, and fingerprints.',
        slug: 'Oxide-Carbon-and-Ultrasonic-Prep',
        pimg1: pimg4,
        pSimg: pimg4,
        location: 'All Jewellery Workshops',
        date: 'Pre-Treatment',
        overview: 'Clean surfaces prevent plating defects. Combine Carbon Cleaner (1–2 mins, room temp), Ultra Cleaning Solution (50 ml/Ltr, 45–50°C, 2–3 mins), and Degreasing Powder.',
        strategies: [
            'Dip oxidized workpieces in Carbon Cleaner at room temp for 1–2 minutes.',
            'Run ultrasonic cycle in Ultra Cleaning Solution (50 ml/Ltr, 45–50°C, 2–3 mins).',
            'Electro-degrease in Degreasing Cleaning Powder (80–100 g/Ltr, 6–7V, 1–1.5 mins).',
            'Rinse thoroughly before entering plating tanks.'
        ]
    },
    {
        id: '5',
        title: 'Anti-Tarnish & Purity QC',
        subtitle: '2-in-1 E-Coating & Gold Check',
        docomunt: '70–80°C 2-in-1 Anti-Tarnish / E-Coating seal paired with fake-gold & purity testing reagents.',
        slug: 'Anti-Tarnish-and-Purity-QC',
        pimg1: pimg5,
        pSimg: pimg5,
        location: 'Finishing & QC Labs',
        date: 'Final Seal & QC',
        overview: 'Lock in plating shine with 4M Impex Anti-Tarnish / E-Coating (with or without current, 70–80°C, 5–8 mins) and verify incoming gold lots with purity testing reagents.',
        strategies: [
            'Rinse freshly plated jewellery thoroughly in deionized water.',
            'Apply Anti-Tarnish / E-Coating at 70–80°C (6–7V, MMO/Platinum anode) for 5–8 mins.',
            'Dry completely for durable, sweat- and tarnish-resistant protection.',
            'Use touchstone acid testing reagents for quick fake-gold and karat checks.'
        ]
    }
]
export default Projects;
