import { ClassicFloralProduct, JournalArticle, Product } from '../types';

export const ASSETS = {
  wordmark: '/assets/aistudio/PAIRADOX_wordmark_261cb884.png',
  doxySwirl: '/assets/aistudio/P_logo_02cde1b5.png',
  pInk: '/assets/aistudio/P_logo_02cde1b5.png',
  mithaiEditorial: '/src/assets/images/mithai_editorial_showcase_1796804659899.jpg',
  mithaiPackaging: '/assets/aistudio/mithai_packaging.jpg',
  floralsPackaging: '/assets/aistudio/florals_packaging.jpg',
};

export const PRODUCTS: Product[] = [
  {
    slug: 'pista-barfi-sneaker',
    name: 'Pista Barfi Sneaker',
    cat: 'Sneakers',
    price: 3999,
    label: '₹3,999',
    bg: 'bg-teal',
    img: '/assets/aistudio/Pista_Barfi_Sneaker_b4ad8f4e.jpg',
    description:
      'Pastel floral patchwork meets pistachio, lilac, and peach panels on a chunky cream sneaker. Built for café hops, gallery laps, and daily miles.',
    comfortNote: 'Cloud-soft memory foam insole, breathable cotton lining, and featherlight EVA sole.',
    qualityNote: 'Hand-embroidered patchwork panels reinforced with double-lock cotton stitching and durable rubber tread.',
    designNote: 'Inspired by chilled pista barfi trays—fresh pastel grids balanced with playful botanical craft.',
    pairWithSlugs: ['jalebi-mary-jane', 'kaju-katli-slide', 'rose-barfi-ballet-flat', 'powder-blue-block-heel'],
  },
  {
    slug: 'kaju-katli-slide',
    name: 'Kaju Katli Slide',
    cat: 'Slides',
    price: 2499,
    label: '₹2,499',
    bg: 'bg-butter-yellow',
    img: '/assets/aistudio/Kaju_Katli_Slide_b6c39ba5.jpg',
    description:
      'Cushioned peach-rose slides topped with pink daisy threadwork and warm metallic embroidery. Effortless slip-on ease for sunny afternoons.',
    comfortNote: 'Contoured padded footbed that moulds gently to your arch from day one.',
    qualityNote: 'Dense hand-stitched floral threadwork secured onto a softly padded cream strap.',
    designNote: 'Warm butter-yellow joy meets peach sheen and artisanal sweet-shop flower craft.',
    pairWithSlugs: ['pista-barfi-sneaker', 'kaju-katli-pointed-mule', 'jalebi-mary-jane', 'jalebi-loafer'],
  },
  {
    slug: 'pista-glass-block-slide',
    name: 'Pista Glass-Block Slide',
    cat: 'Block Heels',
    price: 3499,
    label: '₹3,499',
    bg: 'bg-pink',
    img: '/assets/aistudio/Pista_Glass-Block_Slide_aeb4fc8c.jpg',
    description:
      'Sculpted translucent crystal heel meets a pistachio-green strap embroidered with pink daisies and blush footbed comfort.',
    comfortNote: 'Wide-base sculptural block heel with cushioned blush metallic insole.',
    qualityNote: 'Custom-cast clear acrylic heel paired with raised botanical embroidery and clean piping.',
    designNote: 'Playful contrast of icy architectural glass heel and lush pistachio craft embroidery.',
    pairWithSlugs: ['powder-blue-block-heel', 'rose-barfi-ballet-flat', 'jalebi-mary-jane', 'kaju-katli-slide'],
  },
  {
    slug: 'kaju-katli-pointed-mule',
    name: 'Kaju Katli Pointed Mule',
    cat: 'Mules',
    price: 2999,
    label: '₹2,999',
    bg: 'bg-lilac',
    img: '/assets/aistudio/Kaju_Katli_Pointed_Mule_005e6dcd.jpg',
    description:
      'Sharp pointed mule featuring silver-and-pink diamond patchwork with botanical embroidery and a floral-wrapped block heel.',
    comfortNote: 'Roomy almond-point toe box and cushioned blush insole for effortless sliding.',
    qualityNote: 'Diamond-quilted patchwork inlaid with hand-sewn florals and metallic heel trim.',
    designNote: 'Takes the signature diamond cut of kaju katli and turns it into an ultra-wearable mule.',
    pairWithSlugs: ['jalebi-loafer', 'kaju-katli-slide', 'pista-barfi-sneaker', 'powder-blue-block-heel'],
  },
  {
    slug: 'rose-barfi-ballet-flat',
    name: 'Rose Barfi Ballet Flat',
    cat: 'Flats',
    price: 2499,
    label: '₹2,499',
    bg: 'bg-peach',
    img: '/assets/aistudio/Rose_Barfi_Ballet_Flat_510c8e62.jpg',
    description:
      'Soft lavender-rose satin-sheen ballet flat dotted with delicate cream and gold floral embroidery. Sweet mithai nostalgia for your feet.',
    comfortNote: 'Flexible anti-slip sole and plush cushioned lining for all-day ease.',
    qualityNote: 'Fine hand-stitched petite blooms across supple pastel pink-lilac uppers.',
    designNote: 'Petal-soft lilac-rose hues paired with timeless everyday ballet proportions.',
    pairWithSlugs: ['jalebi-mary-jane', 'pista-barfi-sneaker', 'kaju-katli-slide', 'powder-blue-block-heel'],
  },
  {
    slug: 'jalebi-mary-jane',
    name: 'Jalebi Mary Jane',
    cat: 'Flats',
    price: 2799,
    label: '₹2,799',
    bg: 'bg-sky-blue',
    img: '/assets/aistudio/Jalebi_Mary_Jane_9897ec4d.jpg',
    description:
      'Coral-peach leather Mary Jane flat bursting with multi-hued floral embroidery and a gold buckled strap. Cushioned footbed built for everyday movement.',
    comfortNote: 'Cushioned footbeds, adjustable buckle strap, everyday wearability.',
    qualityNote: 'Hand-embroidered garden florals with neat leather piping and durable soles.',
    designNote: 'Warm festive coral-peach sweetness set against our signature sky-blue frame.',
    pairWithSlugs: ['pista-barfi-sneaker', 'kaju-katli-slide', 'kaju-katli-pointed-mule', 'powder-blue-block-heel'],
  },
  {
    slug: 'powder-blue-block-heel',
    name: 'Powder Blue Block Heel',
    cat: 'Block Heels',
    price: 3799,
    label: '₹3,799',
    bg: 'bg-candy-pink',
    img: '/assets/aistudio/Powder_Blue_Block_Heel_827164bb.jpg',
    description:
      'Serene sky-and-powder blue ankle-strap sandal adorned with pink and butter-yellow floral embroidery on a clear glass block heel.',
    comfortNote: 'Ergonomic balanced crystal heel with buckled ankle support and cushioned footbed.',
    qualityNote: 'Fine raised threadwork along buttery powder-blue straps and heel counter.',
    designNote: 'Cool sky-blue calm colliding with candy-pink backdrop and luminous glass architecture.',
    pairWithSlugs: ['pista-glass-block-slide', 'rose-barfi-ballet-flat', 'jalebi-mary-jane', 'kaju-katli-pointed-mule'],
  },
  {
    slug: 'jalebi-loafer',
    name: 'Jalebi Loafer',
    cat: 'Loafers',
    price: 2999,
    label: '₹2,999',
    bg: 'bg-light-butter',
    img: '/assets/aistudio/Jalebi_Loafer_eda9b87f.jpg',
    description:
      'Warm coral-peach horsebit loafer embroidered with petite white and pink daisies. Smart enough for meetings, joyful enough for midnight chai.',
    comfortNote: 'Zero-break-in heel collar and supple cushioned sockliner.',
    qualityNote: 'Polished gold horsebit hardware paired with dense botanical embroidery.',
    designNote: 'Borrowed-from-prep tailoring meets sweet festive coral craft.',
    pairWithSlugs: ['jalebi-mary-jane', 'kaju-katli-pointed-mule', 'pista-barfi-sneaker', 'kaju-katli-slide'],
  },
];

export const CLASSIC_FLORALS: ClassicFloralProduct[] = [
  {
    slug: 'garden-party-sneaker',
    name: 'Garden Party Sneaker',
    bg: 'bg-butter-yellow',
    img: '/assets/aistudio/Garden_Party_Sneaker_f9ef59c4.jpg',
  },
  {
    slug: 'daisy-slide',
    name: 'Daisy Slide',
    bg: 'bg-teal',
    img: '/assets/aistudio/Daisy_Slide_d37a06aa.jpg',
  },
  {
    slug: 'petal-block-mule',
    name: 'Petal Block Mule',
    bg: 'bg-lilac',
    img: '/assets/aistudio/Petal_Block_Mule_6c59304d.jpg',
  },
  {
    slug: 'paisley-flat',
    name: 'Paisley Flat',
    bg: 'bg-pink',
    img: '/assets/aistudio/Paisley_Flat_e7279e8e.jpg',
  },
  {
    slug: 'bloom-loafer',
    name: 'Bloom Loafer',
    bg: 'bg-sky-blue',
    img: '/assets/aistudio/Bloom_Loafer_2a0aff2c.jpg',
  },
  {
    slug: 'marigold-slingback',
    name: 'Marigold Slingback',
    bg: 'bg-peach',
    img: '/assets/aistudio/Marigold_Slingback_c0a959ce.jpg',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'why-we-put-mithai-on-a-shoe',
    tag: 'Story',
    tagBg: 'bg-butter-yellow',
    title: 'Why we put mithai on a shoe',
    img: '/src/assets/images/mithai_editorial_showcase_1796804659899.jpg',
    paragraphs: [
      "Every Pairadox collection starts with a question: what would look wrong together, but feel right? For our first drop the answer was Indian sweets. Pista barfi, rose barfi, jalebi and kaju katli became the palette: blush, lilac, pistachio, peach and powder blue, stitched by hand with floral embroidery.",
      "It also shaped our launch. We opened as a mithai stall: shoes under glass cloches, a ‘today's specials’ board and staff in halwai aprons.",
      'The result is craft that tastes like nostalgia, and shoes you can wear on a Tuesday.',
    ],
  },
  {
    slug: 'decoding-the-p-infinity-question',
    tag: 'Brand',
    tagBg: 'bg-teal',
    title: 'Decoding the P, the ∞ and the ?',
    isLogoCover: true,
    paragraphs: [
      'Look closely at our signature swirl mark and you will spot three characters tucked into a single continuous stroke: a P for Pairadox, an infinity loop for limitless combinations, and a cheeky question mark at the tail.',
      'That question mark even grew a personality of its own—Doxy, our resident stylist who pops up whenever you are stuck choosing between a sneaker and a Mary Jane.',
      'Together, the three symbols sum up our whole rulebook: start with craft, keep the possibilities infinite, and stay endlessly curious.',
    ],
  },
  {
    slug: 'craft-but-make-it-everyday',
    tag: 'Craft',
    tagBg: 'bg-pink',
    title: 'Craft, but make it everyday',
    img: 'art:journal-craft',
    paragraphs: [
      'For decades, intricate Indian hand-embroidery lived in velvet boxes—saved strictly for wedding sangeets and once-a-year festivals.',
      'We teamed up with artisan clusters to translate lush floral threadwork and patchwork stitches onto cushioned sneaker uppers, breathable loafers, and block slides built for rickshaw rides and pavement sprints.',
      'When heritage craft moves at your daily pace, it stops being precious and starts being part of who you are.',
    ],
  },
  {
    slug: 'how-to-pair-the-unpairable',
    tag: 'Style',
    tagBg: 'bg-lilac',
    title: 'How to pair the unpairable',
    img: 'art:journal-pair',
    paragraphs: [
      'Who wrote the rule that both shoes have to match? In Pair Studio, mismatched energy is the whole point: think a Pista Barfi Sneaker on the left foot and a Jalebi Mary Jane on the right.',
      'The secret to pulling off a deliberate mismatch is sharing one anchor—either a common colour thread like butter yellow or coral pink, or contrasting silhouettes in the same craft family.',
      'Test a wild combination in our Pair Studio, screenshot your verdict from Doxy, and wear the paradox out the door.',
    ],
  },
];

export const PAIR_VERDICTS: Record<string, string> = {
  'pista-barfi-sneaker|jalebi-mary-jane': 'Floral patchwork sneaker plus coral Mary Jane? Lunch-break chaos and we love it.',
  'kaju-katli-slide|pista-glass-block-slide': 'Peach flat slide meets pistachio glass heel—basically brunch turning into midnight.',
  'rose-barfi-ballet-flat|jalebi-loafer': 'Soft lavender rose meets coral loafer! Sweet and structured in one stride.',
  'kaju-katli-pointed-mule|powder-blue-block-heel': 'Diamond-quilted mule + powder blue crystal heel? Main-character stairs energy.',
};

export function getPairVerdict(left: Product, right: Product): string {
  if (left.slug === right.slug) {
    return `Double ${left.name}? Classic symmetry—or tap Surprise me for full paradox mode!`;
  }
  const key1 = `${left.slug}|${right.slug}`;
  const key2 = `${right.slug}|${left.slug}`;
  if (PAIR_VERDICTS[key1]) return PAIR_VERDICTS[key1];
  if (PAIR_VERDICTS[key2]) return PAIR_VERDICTS[key2];
  return `${left.cat} on the left, ${right.cat} on the right—${left.name.split(' ')[0]} meets ${right.name.split(' ')[0]}! Bold choice.`;
}
