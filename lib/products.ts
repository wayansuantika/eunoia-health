export interface Product {
  id: number;
  name: string;
  image: string;
  bgColor: string;
  details: string;
  components: string;
  whatsapp: string;
  benefits?: string;
  usage?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "NEURAL FOCUS Brain",
    image: "/images/Brain.png",
    bgColor: "#FAEDCB",
    details: "Boost your cognitive performance and mental clarity with our premium nootropic formula. Designed for focus, memory, and sustained mental energy throughout the day.",
    components: "Mushroom extract, vitamins, adaptogens, L-theanine, caffeine",
    benefits: "✓ Enhanced focus & concentration\n✓ Improved memory retention\n✓ Mental clarity & alertness\n✓ Reduced brain fog\n✓ Better productivity",
    usage: "Take 1 capsule daily with breakfast. For best results, take consistently for 2-4 weeks. Suitable for ages 18+.",
    whatsapp: "https://wa.me/628123456789?text=I want to order NEURAL FOCUS Brain"
  },
  {
    id: 2,
    name: "TOTAL DEFENSE Essentials",
    image: "/images/Essentials.png",
    bgColor: "#C9E4DE",
    details: "Complete immune system support with scientifically-backed ingredients. Strengthen your body's natural defense mechanisms.",
    components: "Vitamin C, Zinc, herbal extracts, elderberry, probiotics",
    benefits: "✓ Strengthens immune system\n✓ Reduces illness duration\n✓ Rich in antioxidants\n✓ Supports gut health\n✓ Daily energy boost",
    usage: "Take 2 capsules daily with meals. Can be taken year-round for continuous immune support.",
    whatsapp: "https://wa.me/628123456789?text=I want to order TOTAL DEFENSE Essentials"
  },
  {
    id: 3,
    name: "RADIANT SKIN Repair",
    image: "/images/Repair.png",
    bgColor: "#F2C6DE",
    details: "Advanced skincare formula for youthful, radiant complexion. Nourish your skin from within with premium anti-aging ingredients.",
    components: "Collagen, Vitamin E, hyaluronic acid, antioxidants, biotin",
    benefits: "✓ Reduces fine lines & wrinkles\n✓ Improves skin elasticity\n✓ Enhances skin hydration\n✓ Reduces dark spots\n✓ Natural glow",
    usage: "Take 1 serving daily. Best taken with vitamin C for enhanced collagen production. Results visible in 6-8 weeks.",
    whatsapp: "https://wa.me/628123456789?text=I want to order RADIANT SKIN Repair"
  },
  {
    id: 4,
    name: "ZEN CALM Mood",
    image: "/images/Mood.png",
    bgColor: "#DBCDF0",
    details: "Find your inner peace with our natural calming formula. Perfect for stress relief, relaxation, and meditation support.",
    components: "Ashwagandha, L-theanine, passionflower, chamomile, magnesium",
    benefits: "✓ Reduces stress & anxiety\n✓ Promotes relaxation\n✓ Better sleep quality\n✓ Mental peace & calmness\n✓ No drowsiness",
    usage: "Take 1 capsule in the evening or as needed. Non-habit forming. Safe for long-term use.",
    whatsapp: "https://wa.me/628123456789?text=I want to order ZEN CALM Mood"
  },
  {
    id: 5,
    name: "POWER MUSCLE Support",
    image: "/images/muscle.png",
    bgColor: "#C6DEF1",
    details: "Build lean muscle mass and optimize recovery with our scientifically-formulated strength supplement.",
    components: "Whey protein, creatine, amino acids, L-arginine, vitamins",
    benefits: "✓ Builds lean muscle mass\n✓ Improves strength & power\n✓ Faster recovery\n✓ Reduces muscle soreness\n✓ Enhanced performance",
    usage: "Mix 1 scoop with water post-workout. Take on training days for maximum benefits. Also suitable for daily use.",
    whatsapp: "https://wa.me/628123456789?text=I want to order POWER MUSCLE Support"
  },
  {
    id: 6,
    name: "LONGEVITY Wellness",
    image: "/images/Longevity.png",
    bgColor: "#F7D9C4",
    details: "Premium anti-aging formula for cellular health and vitality. Support your body's natural longevity mechanisms.",
    components: "Resveratrol, NAD+ boosters, antioxidants, polyphenols, selenium",
    benefits: "✓ Cellular rejuvenation\n✓ Increased energy & vitality\n✓ Anti-aging support\n✓ Enhanced metabolism\n✓ Longevity support",
    usage: "Take 2 capsules daily with meals. Best taken consistently for 8+ weeks to see optimal results.",
    whatsapp: "https://wa.me/628123456789?text=I want to order LONGEVITY Wellness"
  },
];
