import { PRODUCTS } from './catalog';
import { HiddenSpotId, Product } from '../types';

export interface DoxyResponse {
  reply: string;
  recommendedProductSlug?: string;
  secondaryProductSlug?: string;
  followUpChips: string[];
}

export interface DoxyContextState {
  foundSpotsCount: number;
  foundSpots: HiddenSpotId[];
  pairPoints: number;
}

const OCCASION_CHIPS = ['Café hop', 'Work / Desk', 'Festive night', 'Everyday errands'];
const VIBE_CHIPS = ['Pistachio pop', 'Blush & sweet', 'Sharp & structured', 'Sky blue chill'];

function findProductMentioned(q: string): Product | undefined {
  const lower = q.toLowerCase();
  return PRODUCTS.find((p) => {
    const words = p.name.toLowerCase().split(' ');
    return (
      lower.includes(p.name.toLowerCase()) ||
      lower.includes(p.slug) ||
      (words.length >= 2 && lower.includes(`${words[0]} ${words[1]}`))
    );
  });
}

export function getDoxyReply(
  rawQuery: string,
  historyTexts: string[],
  ctx: DoxyContextState
): DoxyResponse {
  const q = rawQuery.trim();
  const lower = q.toLowerCase();
  const prevLower = historyTexts.map((t) => t.toLowerCase());

  // 1. Exact Quick-Reply & Guided Flow
  if (q === '?' || lower === 'who are you') {
    return {
      reply: "You rang? Fun fact: I'm the ? from the PAIRADOX logo—curiosity in shoe form <3",
      followUpChips: ['Pair me up', 'Spot a ?', 'Our story'],
    };
  }

  if (lower === 'pair me up' || lower.includes('pair me') || lower.includes('recommend')) {
    return {
      reply: 'Ooh, yes! Where are we headed?',
      followUpChips: OCCASION_CHIPS,
    };
  }

  // Step 2 of Pair Me Up: Occasion selected
  if (
    lower === 'café hop' ||
    lower === 'cafe hop' ||
    lower === 'work / desk' ||
    lower === 'festive night' ||
    lower === 'everyday errands'
  ) {
    return {
      reply: "Love it. What's the vibe?",
      followUpChips: VIBE_CHIPS,
    };
  }

  // Step 3 of Pair Me Up: Vibe selected -> Recommend shoe whose ACTUAL colour matches the vibe!
  if (lower === 'pistachio pop' || lower.includes('pistachio') || lower.includes('pista')) {
    const wentFestive = prevLower.some((t) => t.includes('festive'));
    if (wentFestive) {
      return {
        reply:
          'Found your pair! The Pista Glass-Block Slide has a lush pistachio embroidered strap and sculpted crystal heel.',
        recommendedProductSlug: 'pista-glass-block-slide',
        followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
      };
    }
    return {
      reply:
        'Found your pair! The Pista Barfi Sneaker blends pistachio-fresh floral patchwork with cushioned everyday bounce.',
      recommendedProductSlug: 'pista-barfi-sneaker',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }

  if (
    lower === 'blush & sweet' ||
    lower.includes('blush') ||
    lower.includes('rose') ||
    lower.includes('pink') ||
    lower.includes('coral') ||
    lower.includes('peach')
  ) {
    const wentFestive = prevLower.some((t) => t.includes('festive'));
    if (wentFestive) {
      return {
        reply:
          'Found your pair! The Kaju Katli Pointed Mule sparkles with pastel-pink diamond patchwork and an embroidered heel.',
        recommendedProductSlug: 'kaju-katli-pointed-mule',
        followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
      };
    }
    const wentCafe = prevLower.some((t) => t.includes('café') || t.includes('cafe'));
    if (wentCafe) {
      return {
        reply:
          'Sweet pick! The Jalebi Mary Jane brings coral-pink floral embroidery and a cute buckled strap for café hops.',
        recommendedProductSlug: 'jalebi-mary-jane',
        followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
      };
    }
    return {
      reply:
        'Sweet pick! The Rose Barfi Ballet Flat in soft lavender-rose is light, floral, and effortless all day.',
      recommendedProductSlug: 'rose-barfi-ballet-flat',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }

  if (lower === 'sharp & structured' || lower.includes('sharp') || lower.includes('work') || lower.includes('office')) {
    const wentFestive = prevLower.some((t) => t.includes('festive'));
    if (wentFestive) {
      return {
        reply:
          'Sleek and sparkling: the Kaju Katli Pointed Mule brings diamond floral craft to midnight.',
        recommendedProductSlug: 'kaju-katli-pointed-mule',
        followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
      };
    }
    return {
      reply:
        'Meet the Jalebi Loafer—structured coral-peach horsebit tailoring covered in petite embroidered daisies.',
      recommendedProductSlug: 'jalebi-loafer',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }

  if (
    lower === 'sky blue chill' ||
    lower.includes('sky blue') ||
    lower.includes('powder blue') ||
    lower.includes('blue') ||
    lower.includes('sky')
  ) {
    return {
      reply:
        'Found your sky-blue pair! The Powder Blue Block Heel pairs serene blue straps with floral embroidery and a crystal block heel.',
      recommendedProductSlug: 'powder-blue-block-heel',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }

  if (lower.includes('mary jane')) {
    return {
      reply:
        'The Jalebi Mary Jane pairs a warm coral-pink floral upper with an easy buckled strap—comfy for miles!',
      recommendedProductSlug: 'jalebi-mary-jane',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }

  // Specific product styling query (e.g. from Product Detail "Ask Doxy")
  const mentioned = findProductMentioned(q);
  if (mentioned) {
    const partnerSlug = mentioned.pairWithSlugs[0] || 'pista-barfi-sneaker';
    const partner = PRODUCTS.find((p) => p.slug === partnerSlug) ?? PRODUCTS[0];
    return {
      reply: `For the ${mentioned.name}, try pairing cropped denim or a breezy kurta—or mismatch one foot with the ${partner.name} for full paradox energy ✦`,
      recommendedProductSlug: partner.slug,
      followUpChips: ['Add to bag', 'Show a wildcard', 'Pair me up'],
    };
  }

  // Budget / Under ₹2,500
  if (lower.includes('2,500') || lower.includes('2500') || lower.includes('under') || lower.includes('budget') || lower.includes('cheap')) {
    return {
      reply:
        'Two hand-embroidered picks under ₹2,500: the Kaju Katli Slide and the Rose Barfi Ballet Flat, both ₹2,499. Kaju-st right?',
      recommendedProductSlug: 'kaju-katli-slide',
      secondaryProductSlug: 'rose-barfi-ballet-flat',
      followUpChips: ['Add to bag', 'Pair me up', 'Open Shop'],
    };
  }

  // Club & Points
  if (lower.includes('club') || lower.includes('point') || lower.includes('tier') || lower.includes('curious') || lower.includes('bold')) {
    return {
      reply: `The Pairadox Club has three levels: Curious ?, Bold ! and Paradox ∞. Spend ₹5,000 on a single order to activate your card—you're currently at ${ctx.pairPoints} Pair Points!`,
      followUpChips: ['Open Club', 'Spot a ?', 'Pair me up'],
    };
  }

  // Hidden "?" hunt
  if (lower.includes('spot') || lower.includes('hunt') || lower.includes('hidden')) {
    const remaining = 5 - ctx.foundSpotsCount;
    return {
      reply:
        remaining > 0
          ? `Psst. Hidden ? stickers live on Home, Pair Studio, Journal, Classic Florals and Play Hub (${ctx.foundSpotsCount}/5 found so far). Every find earns +5 Pair Points!`
          : 'You found all 5 hidden ? stickers! Claimed all 25 Pair Points—legend status ✦',
      followUpChips: ['Open Play Hub', 'Show a wildcard', "What's the Club?"],
    };
  }

  // Classic Florals
  if (lower.includes('floral') || lower.includes('feb') || lower.includes('waitlist')) {
    return {
      reply:
        'Classic Florals lands in February: thread-embroidered florals and paisley on a cream base. Tap Notify me on any pair to join the waitlist!',
      followUpChips: ['Preview Florals', 'Pair me up', 'Under ₹2,500'],
    };
  }

  // Our story
  if (lower.includes('story') || lower.includes('brand') || lower.includes('about') || lower.includes('logo')) {
    return {
      reply:
        "Pairadox is the unlikely pair of Indian craft and everyday fashion. The P, the ∞ and the ? in our logo stand for the brand, limitless possibilities and curiosity. (I'm the ?, obviously.)",
      followUpChips: ['Read Our Story', 'Pair me up', 'Open Shop'],
    };
  }

  // Category shortcuts
  if (lower.includes('sneaker')) {
    return {
      reply: 'Our Pista Barfi Sneaker features pastel floral patchwork and cushioned bounce—made for non-stop walking ✦',
      recommendedProductSlug: 'pista-barfi-sneaker',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }
  if (lower.includes('slide')) {
    return {
      reply: 'Slide into the floral peach Kaju Katli Slide—₹2,499 and cushioned from step one.',
      recommendedProductSlug: 'kaju-katli-slide',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }
  if (lower.includes('mule')) {
    return {
      reply: 'The Kaju Katli Pointed Mule brings diamond floral patchwork to an effortless slip-on heel.',
      recommendedProductSlug: 'kaju-katli-pointed-mule',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }
  if (lower.includes('loafer')) {
    return {
      reply: 'The Jalebi Loafer pairs coral-peach horsebit tailoring with sweet embroidered daisies.',
      recommendedProductSlug: 'jalebi-loafer',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }
  if (lower.includes('heel') || lower.includes('block')) {
    return {
      reply: 'Want height with zero wobble? The Powder Blue Block Heel pairs serene blue straps with floral embroidery.',
      recommendedProductSlug: 'powder-blue-block-heel',
      followUpChips: ['Add to bag', 'Show a wildcard', 'Start over'],
    };
  }
  if (lower.includes('flat')) {
    return {
      reply: 'Two playful flats: the lavender-rose Rose Barfi Ballet Flat (₹2,499) and the coral floral Jalebi Mary Jane (₹2,799)!',
      recommendedProductSlug: 'jalebi-mary-jane',
      followUpChips: ['Add to bag', 'Under ₹2,500', 'Show a wildcard'],
    };
  }

  // Promo / discount
  if (lower.includes('discount') || lower.includes('offer') || lower.includes('code') || lower.includes('promo') || lower.includes('solemate')) {
    return {
      reply:
        "New here? Use code SOLEMATE in your bag for 30% off your first purchase! Plus break all bricks in Ride & Reward for ₹200 off (RIDE200) <3",
      followUpChips: ['Open Bag', 'Under ₹2,500', 'Pair me up'],
    };
  }

  // Size / fit
  if (lower.includes('size') || lower.includes('fit') || lower.includes('eu')) {
    return {
      reply:
        'Our Mithai drop runs EU 36 to 41 with cushioned memory-foam footbeds. If you are between sizes, most Sole Mates size up for extra wiggle room!',
      followUpChips: ['Pair me up', 'Open Shop', 'Under ₹2,500'],
    };
  }

  // Paradox / thanks / greeting
  if (lower.includes('paradox')) {
    return {
      reply: "A paradox is something that shouldn't exist, yet does. Like a question mark that styles shoes ✦",
      followUpChips: ['Show a wildcard', 'Pair me up', 'Our story'],
    };
  }

  if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
    return {
      reply: 'Hiii! Ready to find your next pair or build a wild mismatch?',
      followUpChips: ['Pair me up', 'Under ₹2,500', "What's the Club?"],
    };
  }

  if (lower.includes('bye') || lower.includes('thank')) {
    return {
      reply: "Go make something unexpected. I'll be right here <3",
      followUpChips: ['Pair me up', 'Open Shop', 'Start over'],
    };
  }

  return {
    reply:
      "Ha! I'm a very shoe-obsessed question mark. Ask me to pair you up, find picks under ₹2,500, or tell you about the Club!",
    followUpChips: ['Pair me up', 'Under ₹2,500', "What's the Club?", 'Spot a ?'],
  };
}
