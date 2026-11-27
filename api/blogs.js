// images
import blogImg1 from "/public/images/blog/img-1.jpg";
import blogImg2 from "/public/images/blog/img-2.jpg";
import blogImg3 from "/public/images/blog/img-3.jpg";

import blogSingleImg1 from "/public/images/blog-details/1.jpg";
import blogSingleImg2 from "/public/images/blog-details/2.jpg";
import blogSingleImg3 from "/public/images/blog-details/3.jpg";

const blogs = [
    {
        id: '1',
        title: 'Why Pre-Plating Degreasing & Ultrasonic Cleaning Matter',
        title2: 'How Ultra Cleaning, Degreasing Powder & Carboy Cleaner Prevent Plating Defects',
        subtitle: '4M Impex Technical Lab',
        slug: 'Pre-Plating-Degreasing-and-Ultrasonic-Cleaning',
        screens: blogImg1,
        link: 'READ MORE',
        description: 'Eliminate fingerprints, buffing oil, dust, and oxidation before gold or rhodium plating for spotless adhesion.',
        author: '4M Impex Technical Team',
        create_at: '16-01-2026',
        blogSingleImg: blogSingleImg1,
        comment: '04',
        day: '16',
        month: 'JAN',
        blClass: 'format-standard-image',
        animation: '1200',
        body1: 'Even the purest gold plating bath will peel, blister, or spot if residual polishing compound, fingerprints, or oxide film remain on the jewellery surface. Pre-treatment is the most critical and cost-effective stage in any gold or silver plating job-work shop.',
        quote: 'Clean metal accepts uniform plating: pairing Ultra Cleaning Solution, Degreasing Powder, and Carboy Cleaner cuts rework rates dramatically.',
        body2: 'Start with Ultra Cleaning Solution to lift embedded dust and restore natural shine, follow with Degreasing Powder to strip oils and fingerprints, and use Carboy Cleaner whenever oxidation buildup is present before moving into Nickel, Steel Activation, or COCO undercoat baths.'
    },
    {
        id: '2',
        title: 'Cyanide-Free Make-Up vs. Ready-to-Use Gold Baths',
        title2: 'Choosing Between Ready-to-Use and Cyanide-Free Make-Up Plating Solutions',
        subtitle: '4M Impex Technical Lab',
        slug: 'Cyanide-Free-Make-Up-vs-Ready-to-Use-Gold-Baths',
        screens: blogImg2,
        link: 'READ MORE',
        description: 'Understand when to run Yellow or Rose Gold Ready-to-Use vs. Cyanide-Free Make-Up solutions in your workshop.',
        author: '4M Impex Technical Team',
        create_at: '16-01-2026',
        blogSingleImg: blogSingleImg2,
        comment: '06',
        day: '16',
        month: 'JAN',
        blClass: 'format-standard-image',
        animation: '1200',
        body1: 'Jewellery manufacturers and plating job-work units often ask whether to buy Ready-to-Use gold plating chemicals or Cyanide-Free Make-Up solutions. Ready-to-Use Yellow Gold and Rose Gold baths come pre-charged with gold so operators can plate immediately on any base metal.',
        quote: 'Cyanide-Free Make-Up solutions give workshops full control over gold addition while maintaining a safer, cyanide-free plating environment.',
        body2: 'With Yellow Gold Make-Up (Cyanide-Free) and Rose Gold Make-Up (Cyanide-Free), 4M Impex supplies the complete cyanide-free base chemistry without gold, allowing your team to add gold directly as per batch thickness and tone targets—paired with Steel Plating Soln (Gold-Free) or COCO undercoat for optimal adhesion.'
    },
    {
        id: '3',
        title: 'Fake Gold Check & Anti-Tarnish Protection Guide',
        title2: 'Testing Gold Purity & Sealing Plated Jewellery With Anti-Tarnish Coating',
        subtitle: '4M Impex Technical Lab',
        slug: 'Fake-Gold-Check-and-Anti-Tarnish-Protection-Guide',
        screens: blogImg3,
        link: 'READ MORE',
        description: 'How chemical purity checks detect imitation gold and how Anti-Tarnish sealing extends gold-plated jewellery life.',
        author: '4M Impex Technical Team',
        create_at: '16-01-2026',
        blogSingleImg: blogSingleImg3,
        comment: '05',
        day: '16',
        month: 'JAN',
        blClass: 'format-standard-image',
        animation: '1200',
        body1: 'From verifying incoming metal lots to protecting finished plated jewellery in showroom display, chemical testing and post-plating sealing go hand in hand. Touchstone acid testing reagents quickly reveal base metals or under-karat imitation alloys against true gold streaks.',
        quote: 'Once plated, a dedicated Anti-Tarnish coating seal locks in brilliance and protects gold-plated jewellery for long-term wear.',
        body2: 'For silver jewellery finished with Instant White (Imitation Rhodium) and gold-plated pieces finished in Yellow or Rose Gold, applying 4M Impex Anti-Tarnish after final rinsing creates a clear barrier against humidity, sweat, and atmospheric tarnishing.'
    }
];
export default blogs;
