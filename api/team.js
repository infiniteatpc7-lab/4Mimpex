import timg1 from '/public/images/team/img-1.jpg'
import timg2 from '/public/images/team/img-2.jpg'
import timg3 from '/public/images/team/img-3.jpg'
import timg4 from '/public/images/team/img-4.jpg'

import Stime1 from '/public/images/team/s1.jpg'
import Stime2 from '/public/images/team/s2.jpg'
import Stime3 from '/public/images/team/s3.jpg'
import Stime4 from '/public/images/team/s4.jpg'

const Teams = [
    {
        id: '1',
        title: 'Gold Jewellery Manufacturers',
        subtitle: 'Gold Baths & Purity Testing',
        slug: 'Gold-Jewellery-Manufacturers',
        timg: timg1,
        Sime: Stime1,
        focus: 'High-volume gold jewellery production lines',
        keySolutions: 'Yellow & Rose Gold Ready-to-Use, Cyanide-Free Make-Up, Ultra Cleaning Solution, Anti-Tarnish Seal, Gold Purity Testing',
        summary: 'Complete pre-treatment, yellow/rose gold plating, anti-tarnish sealing, and purity check chemicals engineered for consistent showroom quality across every production batch.',
        highlights: [
            'Repeatable 18K/22K yellow and rose gold shade matching across large batches.',
            'Cyanide-free make-up options allowing customer-controlled gold additions.',
            'Ultra Cleaning Solution and Degreasing Powder for zero-spot polish before plating.',
            'Anti-Tarnish sealing to protect inventory and finished pieces for long use.'
        ]
    },
    {
        id: '2',
        title: 'Silver Jewellery Manufacturers',
        subtitle: 'Instant White & Anti-Tarnish',
        slug: 'Silver-Jewellery-Manufacturers',
        timg: timg2,
        Sime: Stime2,
        focus: 'Sterling and fine silver jewellery finishing',
        keySolutions: 'Instant White (Imitation Rhodium), Ultra Cleaning Solution, Degreasing Powder, Carboy Cleaner, Anti-Tarnish',
        summary: 'Specialized brightening, imitation rhodium finishing, oxidation removal, and tarnish protection built exclusively for silver jewellery makers.',
        highlights: [
            'Instant White imitation rhodium engineered specifically for silver jewellery.',
            'Carboy Cleaner and Ultra Cleaning Solution for removing oxidation and restoring shine.',
            'Protective Anti-Tarnish seal to delay sulphide tarnishing during display and wear.',
            'Seamless transition to yellow or rose gold plating on silver substrates.'
        ]
    },
    {
        id: '3',
        title: 'Gold Plating Job Work',
        subtitle: 'Fast Baths & Undercoats',
        slug: 'Gold-Plating-Job-Work',
        timg: timg3,
        Sime: Stime3,
        focus: 'Commercial electroplating & imitation job-work units',
        keySolutions: 'Nickel Plating Soln, Steel Plating Soln (Gold-Free), COCO Undercoat, Yellow/Rose Gold Ready-to-Use & Make-Up',
        summary: 'Reliable, fast-depositing chemical systems designed for job-work units plating across brass, copper, steel, and mixed base metals.',
        highlights: [
            'Nickel Plating Solution and Gold-Free Steel Activation for strong base-metal adhesion.',
            'COCO undercoat before rose gold plating for uniform, rich rose colour.',
            'Degreasing Powder removes fingerprints, oil, and dust rapidly between customer lots.',
            'Cost-effective Ready-to-Use and Cyanide-Free Make-Up baths for high daily throughput.'
        ]
    },
    {
        id: '4',
        title: 'Silver Plating Job Work',
        subtitle: 'Pre-Clean & Rhodium Finish',
        slug: 'Silver-Plating-Job-Work',
        timg: timg4,
        Sime: Stime4,
        focus: 'Silver electroplating & white-finish service centres',
        keySolutions: 'Instant White, Ultra Cleaning Solution, Degreasing Powder, Carboy Cleaner, Anti-Tarnish Coating',
        summary: 'Dependable cleaning, oxide stripping, white imitation rhodium, and long-wear protective sealing for silver plating job workers.',
        highlights: [
            'Thorough pre-plating prep with Degreasing Powder and Ultra Cleaning Solution.',
            'Carboy Cleaner removes stubborn oxidation before bright white finishing.',
            'Instant White delivers crisp rhodium-grade brilliance on silver job-work pieces.',
            'Anti-Tarnish final seal protects plated lots against humid-climate discoloration.'
        ]
    }
]

export default Teams;
