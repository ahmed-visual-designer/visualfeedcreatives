import {
  CreativePillarGroup,
  DetectedBriefInsights,
  VisualFeedingResult,
} from './types'
import { INDUSTRIES, SENSE_FEELINGS } from './constants'

export interface VisualFeedingInput {
  query?: string
  adType?: string
  industry?: string
  designStyle?: string
  targetAudience?: string
  sense?: string
}

interface ConceptArchetype {
  id: string
  themeLabel: string
  coreSubject: string
  triggers: string[]
  inferredSense: string
  inferredIndustry: string
  suggestedMetaphor: string
  suggestedAngle: string
  senseMood: string[]
  styleDirection: string[]
  crossIndustry: string[]
  shutterstockAngles: string[]
}

const CONCEPT_ARCHETYPES: ConceptArchetype[] = [
  {
    id: 'busy-overwhelmed',
    themeLabel: 'Overwhelmed / Busy',
    coreSubject: 'Overloaded Workday',
    triggers: ['مشغول', 'مضغوط', 'شغل كتير', 'زحمة', 'ضغط', 'توهان', 'ديدلاين', 'busy', 'overwhelmed', 'stress', 'deadline', 'chaos', 'burnout', 'hectic'],
    inferredSense: 'overwhelmed',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Multitasking / Floating Clutter',
    suggestedAngle: 'Low Angle / Studio Isolation',
    senseMood: ['sensory overload', 'chaotic calm contrast', 'mental burnout relief', 'quiet escape mood'],
    styleDirection: ['conceptual set design', 'surreal still life', 'key visual campaign', 'editorial portrait'],
    crossIndustry: ['multiple arms metaphor', 'drowning in paperwork', 'floating office objects', 'tangled wires sculpture'],
    shutterstockAngles: ['multitasking man', 'multiple arms businessman', 'low angle view studio', 'monochrome minimal room'],
  },
  {
    id: 'mood-shift',
    themeLabel: 'Mood Shift / Dopamine',
    coreSubject: 'Mood Elevation',
    triggers: ['تغيير المود', 'يغير المود', 'تظبط المزاج', 'المزاج', 'مزاج', 'مود', 'سعادة', 'بهجة', 'فرفشة', 'dopamine', 'mood', 'vibe', 'happy', 'euphoria', 'joy'],
    inferredSense: 'mood-shift',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Dopamine Burst / Music Ritual',
    suggestedAngle: 'Wide Angle / Color Flood',
    senseMood: ['dopamine visuals', 'euphoric color palette', 'playful escapism', 'joyful surrealism'],
    styleDirection: ['vivid color blocking', 'kinetic editorial layout', 'surreal still life', 'bold pop composition'],
    crossIndustry: ['vinyl music ritual', 'prism light refraction', 'retro nostalgia glow', 'blooming confetti burst'],
    shutterstockAngles: ['viva magenta room', 'wide angle fisheye', 'colored backdrop portrait', 'levitating objects studio'],
  },
  {
    id: 'burger-qsr',
    themeLabel: 'Bold Craving & QSR',
    coreSubject: 'Burger',
    triggers: ['برجر', 'ساندوتش', 'تشيز برجر', 'فاست فود', 'بطاطس', 'burger', 'cheeseburger', 'qsr', 'sandwich', 'fries', 'patty'],
    inferredSense: 'craving',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Gravity-Defying Stack',
    suggestedAngle: 'Macro Hero / Low Angle',
    senseMood: ['dopamine indulgence', 'pure sensory craving', 'playful escapism', 'midnight hunger mood'],
    styleDirection: ['bold qsr visual', 'editorial food styling', 'hyper tactile still', 'conceptual set design'],
    crossIndustry: ['architectural stack sculpture', 'molten lava texture', 'vinyl record stack', 'chrome diner nostalgia'],
    shutterstockAngles: ['levitating stacked food', 'exploding ingredients isolated', 'macro close up texture', 'low angle view studio'],
  },
  {
    id: 'coffee-ritual',
    themeLabel: 'Coffee & Mood Ritual',
    coreSubject: 'Coffee',
    triggers: ['قهوة', 'كافيه', 'اسبريسو', 'لاتيه', 'نسكافيه', 'بن', 'كابتشينو', 'coffee', 'espresso', 'latte', 'cafe', 'caffeine', 'mocha'],
    inferredSense: 'mood-shift',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Vinyl Record / Warm Ritual',
    suggestedAngle: 'Top View / Macro Steam',
    senseMood: ['morning vinyl ritual', 'warm analog calm', 'focused creative flow', 'velvet sensory pause'],
    styleDirection: ['warm editorial still', 'minimalist cafe campaign', 'tactile grain lighting', 'conceptual set design'],
    crossIndustry: ['vinyl record ripples', 'amber liquid glass', 'roasted terracotta stone', 'steam calligraphy flow'],
    shutterstockAngles: ['floating coffee splash', 'bird eye flat lay', 'macro close up texture', 'hard sunlight shadow'],
  },
  {
    id: 'speed-delivery',
    themeLabel: 'Speed & Instant Delivery',
    coreSubject: 'Fast Delivery',
    triggers: ['سريع', 'توصيل', 'دليفري', 'سرعة', 'فوري', 'طيران', 'اسرع', 'fast', 'delivery', 'speed', 'instant', 'express', 'rapid'],
    inferredSense: 'energy',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Frozen Motion Blur',
    suggestedAngle: 'Dynamic Dutch / Panning',
    senseMood: ['instant thrill rush', 'effortless momentum', 'electric pulse energy', 'weightless velocity'],
    styleDirection: ['kinetic typography', 'shutter drag photography', 'dynamic key visual', 'high speed editorial'],
    crossIndustry: ['bullet train streak', 'wind tunnel sculpture', 'sonic boom ripples', 'origami paper rocket'],
    shutterstockAngles: ['motion blur studio', 'flying objects frozen', 'dutch angle dramatic', 'breaking paper wall'],
  },
  {
    id: 'luxury-perfume',
    themeLabel: 'Luxury & Prestige',
    coreSubject: 'Perfume',
    triggers: ['فخامة', 'بريميوم', 'عطر', 'برفان', 'ساعة', 'ذهب', 'ملكي', 'راقي', 'luxury', 'perfume', 'fragrance', 'watch', 'gold', 'premium', 'scent'],
    inferredSense: 'luxury',
    inferredIndustry: 'luxury',
    suggestedMetaphor: 'Obsidian & Liquid Gold',
    suggestedAngle: 'Chiaroscuro / Macro Pedestal',
    senseMood: ['quiet nocturnal opulence', 'velvet aura prestige', 'intimate mystery allure', 'timeless poise'],
    styleDirection: ['dramatic chiaroscuro', 'haute couture still', 'minimalist pedestal setup', 'monochrome luxury editorial'],
    crossIndustry: ['liquid gold texture', 'obsidian monolith stone', 'frosted smoked crystal', 'silk ripple sculpture'],
    shutterstockAngles: ['dramatic rim light', 'chiaroscuro portrait', 'macro water droplets', 'single color 3d'],
  },
  {
    id: 'energy-sport',
    themeLabel: 'Power, Energy & Sport',
    coreSubject: 'Athletic Power',
    triggers: ['طاقة', 'قوة', 'رياضة', 'كورة', 'جيم', 'بطل', 'تمرين', 'ماتش', 'energy', 'power', 'sport', 'gym', 'football', 'fitness', 'athlete'],
    inferredSense: 'energy',
    inferredIndustry: 'sports',
    suggestedMetaphor: 'Kinetic Impact Freeze',
    suggestedAngle: 'Worm Eye / Rim Light',
    senseMood: ['unstoppable adrenaline surge', 'raw grit momentum', 'fearless champion poise', 'electric stadium hype'],
    styleDirection: ['high contrast editorial', 'dramatic rim lighting', 'kinetic sports campaign', 'brutalist hero frame'],
    crossIndustry: ['lightning arc sculpture', 'carbon fiber weave', 'shattering concrete tension', 'chrome piston motion'],
    shutterstockAngles: ['low angle view studio', 'worm eye view', 'dramatic rim light', 'high speed splash'],
  },
  {
    id: 'education-tech',
    themeLabel: 'Smart Learning & Tech',
    coreSubject: 'EdTech & Innovation',
    triggers: ['تعليم', 'دروس', 'تكنولوجيا', 'تطبيق', 'ذكاء', 'برمجة', 'كورس', 'جامعة', 'education', 'teacher', 'tech', 'app', 'smart', 'saas', 'ai', 'learning'],
    inferredSense: 'trust',
    inferredIndustry: 'education',
    suggestedMetaphor: 'Floating Glass / Lightbulb',
    suggestedAngle: 'Isometric / Clean Studio',
    senseMood: ['aha clarity spark', 'bright curious focus', 'effortless modern flow', 'elevated confidence'],
    styleDirection: ['clean futuristic minimal', 'swiss grid editorial', 'isometric 3d scene', 'translucent ui aesthetic'],
    crossIndustry: ['frosted glass prism', 'building blocks balance', 'origami unfolding geometry', 'neon blueprint lines'],
    shutterstockAngles: ['isometric minimal room', 'floating objects studio', 'lightbulb visual metaphor', 'colored backdrop copy'],
  },
  {
    id: 'medical-calm',
    themeLabel: 'Care, Medical & Relief',
    coreSubject: 'Healthcare & Relief',
    triggers: ['طبي', 'عيادة', 'مستشفى', 'عناية', 'راحة', 'دكتور', 'علاج', 'صحة', 'هدوء', 'medical', 'care', 'calm', 'relief', 'clinic', 'pharmacy', 'health'],
    inferredSense: 'calm',
    inferredIndustry: 'health',
    suggestedMetaphor: 'Protective Hands / Soft Cloud',
    suggestedAngle: 'Eye Level / Soft Diffused',
    senseMood: ['serene weightless relief', 'gentle morning calm', 'reassuring pure trust', 'breathable open space'],
    styleDirection: ['pastel minimal interior', 'soft diffused daylight', 'clean clinical editorial', 'organic minimal calm'],
    crossIndustry: ['silk parachute float', 'smooth river pebbles', 'protective cupped hands', 'translucent frosted water'],
    shutterstockAngles: ['pastel minimal set', 'hard sunlight shadow', 'clean white cutout', 'serene soft light'],
  },
  {
    id: 'pizza-cheese',
    themeLabel: 'Hot Comfort & Stretch',
    coreSubject: 'Pizza',
    triggers: ['بيتزا', 'باستا', 'جبنة', 'موتزاريلا', 'pizza', 'pasta', 'cheese', 'slice'],
    inferredSense: 'craving',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Molten Gold Stretch',
    suggestedAngle: 'Overhead / Tight Macro',
    senseMood: ['warm shared joy', 'melted comfort euphoria', 'friday night crowd', 'bold playful feast'],
    styleDirection: ['editorial food styling', 'flash photography diner', 'bold retro print', 'conceptual set design'],
    crossIndustry: ['molten amber ribbon', 'retro arcade neon', 'terracotta oven glow', 'checkerboard pop geometry'],
    shutterstockAngles: ['bird eye flat lay', 'macro close up texture', 'wide angle fisheye', 'colored backdrop studio'],
  },
  {
    id: 'chocolate-dessert',
    themeLabel: 'Sweet Indulgence',
    coreSubject: 'Dessert & Chocolate',
    triggers: ['شوكولاتة', 'حلوى', 'كيك', 'دونات', 'آيس كريم', 'كنافة', 'chocolate', 'dessert', 'cake', 'ice cream', 'sweet', 'pastry'],
    inferredSense: 'craving',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Velvet Silk Swirl',
    suggestedAngle: 'Macro Ribbon / Studio Drop',
    senseMood: ['velvet guilty pleasure', 'playful sugar rush', 'dreamy pastel bliss', 'warm melt euphoria'],
    styleDirection: ['luxury confection still', 'surreal pastel set', 'glossy studio macro', 'playful pop editorial'],
    crossIndustry: ['satin liquid ribbon', 'velvet draped fabric', 'ceramic glaze drip', 'cloud puff sculpture'],
    shutterstockAngles: ['macro close up texture', 'levitating objects studio', 'pastel minimal set', 'high speed splash'],
  },
  {
    id: 'soda-cold-drink',
    themeLabel: 'Crisp Refreshment',
    coreSubject: 'Cold Beverage',
    triggers: ['عصير', 'صودا', 'انتعاش', 'بارد', 'مشروب', 'مياه', 'موهيتو', 'juice', 'soda', 'refreshing', 'iced', 'drink', 'beverage', 'sparkling'],
    inferredSense: 'joy',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Ice Crystal Explosion',
    suggestedAngle: 'High-Speed Macro / Backlit',
    senseMood: ['crisp summer shock', 'effervescent electric lift', 'icy clarity burst', 'poolside playful vibe'],
    styleDirection: ['high speed liquid', 'backlit translucent still', 'bold summer campaign', 'hyper clean studio'],
    crossIndustry: ['shattered crystal ice', 'neon citrus prism', 'champagne fizz bubbles', 'chromatic water wave'],
    shutterstockAngles: ['high speed splash', 'macro condensation drops', 'dramatic rim light', 'colored backdrop studio'],
  },
  {
    id: 'fashion-editorial',
    themeLabel: 'High Fashion & Apparel',
    coreSubject: 'Apparel & Streetwear',
    triggers: ['أزياء', 'ملابس', 'موضة', 'ستريت وير', 'عباية', 'فستان', 'كولكشن', 'fashion', 'streetwear', 'apparel', 'outfit', 'abaya', 'couture', 'clothing'],
    inferredSense: 'boldness',
    inferredIndustry: 'fashion',
    suggestedMetaphor: 'Sculptural Draping / Brutalism',
    suggestedAngle: 'Low Angle / Wide Editorial',
    senseMood: ['unapologetic self expression', 'avant garde poise', 'effortless street attitude', 'quiet sculptural grace'],
    styleDirection: ['high fashion editorial', 'brutalist concrete backdrop', 'flash lookbook photography', 'monochrome studio campaign'],
    crossIndustry: ['fluid mercury fabric', 'architectural marble folds', 'brushed aluminum frame', 'mirror infinity tunnel'],
    shutterstockAngles: ['low angle view studio', 'wide angle fisheye', 'monochromatic studio portrait', 'hard sunlight shadow'],
  },
  {
    id: 'beauty-skincare',
    themeLabel: 'Skin Glow & Beauty',
    coreSubject: 'Skincare & Cosmetics',
    triggers: ['تجميل', 'بشرة', 'مكياج', 'سيروم', 'نضارة', 'كريم', 'ميكاب', 'skincare', 'beauty', 'glow', 'cosmetics', 'serum', 'makeup'],
    inferredSense: 'calm',
    inferredIndustry: 'beauty',
    suggestedMetaphor: 'Dewdrop Glass & Botanical',
    suggestedAngle: 'Extreme Macro / Soft Halo',
    senseMood: ['dewy morning radiance', 'effortless bare confidence', 'silky botanical calm', 'luminous inner glow'],
    styleDirection: ['glass skin macro', 'minimalist beauty still', 'organic pastel editorial', 'soft halo lighting'],
    crossIndustry: ['morning dew pearl', 'translucent alabaster stone', 'rose quartz refraction', 'botanical petal vein'],
    shutterstockAngles: ['macro close up texture', 'pastel minimal set', 'hard sunlight shadow', 'clean white cutout'],
  },
  {
    id: 'real-estate',
    themeLabel: 'Architecture & Living',
    coreSubject: 'Real Estate & Spaces',
    triggers: ['عقارات', 'شقة', 'فيلا', 'ديكور', 'معمار', 'بيت', 'كمبوند', 'real estate', 'interior', 'villa', 'architecture', 'home', 'apartment', 'property'],
    inferredSense: 'luxury',
    inferredIndustry: 'real-estate',
    suggestedMetaphor: 'Golden Hour Sanctuary',
    suggestedAngle: 'Wide Architectural / Isometric',
    senseMood: ['sunlit sanctuary peace', 'elevated modern belonging', 'quiet architectural prestige', 'warm golden refuge'],
    styleDirection: ['architectural digest still', 'monochrome minimal interior', 'warm brutalist concrete', 'golden hour shadows'],
    crossIndustry: ['travertine stone monolith', 'linen shadow louvers', 'infinity water reflection', 'zen bonsai balance'],
    shutterstockAngles: ['monochrome minimal room', 'isometric minimal room', 'hard sunlight shadow', 'bird eye view'],
  },
  {
    id: 'automotive-ev',
    themeLabel: 'Mobility & Performance',
    coreSubject: 'Automotive & EV',
    triggers: ['سيارة', 'عربية', 'موتور', 'قيادة', 'شحن كهربائي', 'car', 'automotive', 'ev', 'drive', 'motorcycle', 'vehicle'],
    inferredSense: 'boldness',
    inferredIndustry: 'automotive',
    suggestedMetaphor: 'Aerodynamic Wind Sculpture',
    suggestedAngle: 'Ultra Low / Tracking Blur',
    senseMood: ['commanding nocturnal power', 'silent electric glide', 'open highway freedom', 'precision engineering awe'],
    styleDirection: ['automotive studio lighting', 'sleek dark rimlight', 'cinematic night asphalt', 'rolling motion still'],
    crossIndustry: ['stealth fighter silhouette', 'liquid chrome reflection', 'turbine air tunnel', 'neon highway streak'],
    shutterstockAngles: ['low angle view studio', 'dramatic rim light', 'motion blur studio', 'dutch angle dramatic'],
  },
  {
    id: 'gaming-esports',
    themeLabel: 'Gaming & Cyberpunk Hype',
    coreSubject: 'Gaming & Esports',
    triggers: ['ألعاب', 'جيمنج', 'بلايستيشن', 'بطولة', 'جيمر', 'gaming', 'esports', 'gamer', 'console', 'stream'],
    inferredSense: 'energy',
    inferredIndustry: 'gaming',
    suggestedMetaphor: 'Portal Dimension Split',
    suggestedAngle: 'Fisheye / Neon Duotone',
    senseMood: ['hyper adrenalized immersion', 'electric midnight arena', 'rebellious arcade rush', 'futuristic victory hype'],
    styleDirection: ['cyberpunk neon lighting', 'chromatic aberration visual', 'holographic 3d render', 'high contrast duotone'],
    crossIndustry: ['holographic prism portal', 'liquid neon circuitry', 'cybernetic visor reflection', 'glitch kinetic shard'],
    shutterstockAngles: ['duotone neon portrait', 'wide angle fisheye', 'dramatic rim light', 'single color 3d'],
  },
  {
    id: 'travel-escapism',
    themeLabel: 'Travel & Escapism',
    coreSubject: 'Travel & Hospitality',
    triggers: ['سفر', 'سياحة', 'طيران', 'فندق', 'مصيف', 'بحر', 'اجازة', 'travel', 'hotel', 'vacation', 'flight', 'beach', 'resort', 'tourism'],
    inferredSense: 'joy',
    inferredIndustry: 'travel',
    suggestedMetaphor: 'Portal Window / Floating Cloud',
    suggestedAngle: 'Bird Eye / Sunlit Horizon',
    senseMood: ['breezy sun-drenched escape', 'weightless horizon wonder', 'nostalgic postcard warmth', 'effortless summer freedom'],
    styleDirection: ['35mm film travel', 'sunlit editorial photography', 'surreal portal frame', 'minimalist resort aesthetic'],
    crossIndustry: ['vintage boarding pass', 'mirror portal sand', 'floating clouds window', 'turquoise glass refraction'],
    shutterstockAngles: ['head in clouds surreal', 'bird eye view', 'hard sunlight shadow', 'pastel minimal set'],
  },
  {
    id: 'finance-fintech',
    themeLabel: 'Trust, Wealth & Fintech',
    coreSubject: 'Finance & Banking',
    triggers: ['بنك', 'فلوس', 'استثمار', 'محفظة', 'توفير', 'كارت', 'تقسيط', 'finance', 'bank', 'fintech', 'money', 'invest', 'crypto', 'wallet'],
    inferredSense: 'trust',
    inferredIndustry: 'finance',
    suggestedMetaphor: 'Zero-Gravity Glass Vault',
    suggestedAngle: 'Clean Isometric / Macro Edge',
    senseMood: ['effortless financial clarity', 'quiet metallic assurance', 'frictionless upward growth', 'modern smart control'],
    styleDirection: ['sleek fintech 3d', 'swiss typographic grid', 'frosted glassmorphism visual', 'clean editorial studio'],
    crossIndustry: ['levitating glass monolith', 'kinetic domino momentum', 'anodized titanium bevel', 'balanced stone cairn'],
    shutterstockAngles: ['isometric minimal room', 'single color 3d', 'levitating objects studio', 'clean white cutout'],
  },
  {
    id: 'kids-playful',
    themeLabel: 'Kids & Pure Imagination',
    coreSubject: 'Kids & Toys',
    triggers: ['أطفال', 'لعب', 'حضانة', 'مدرسة', 'لعبة', 'kids', 'toys', 'children', 'play', 'kindergarten'],
    inferredSense: 'joy',
    inferredIndustry: 'education',
    suggestedMetaphor: 'Oversized Miniature World',
    suggestedAngle: 'Eye-Level Toy / Bright Pop',
    senseMood: ['unfiltered childhood wonder', 'bouncy candy joy', 'curious tactile play', 'boundless imagination spark'],
    styleDirection: ['playful claymorphism 3d', 'primary color pop', 'miniature diorama set', 'bright studio campaign'],
    crossIndustry: ['oversized building blocks', 'paper craft clouds', 'bouncy inflatable chrome', 'giant hand miniature'],
    shutterstockAngles: ['giant hand miniature', 'colored backdrop portrait', 'single color 3d', 'levitating objects studio'],
  },
  {
    id: 'eco-organic',
    themeLabel: 'Eco, Nature & Pure',
    coreSubject: 'Organic & Sustainability',
    triggers: ['طبيعي', 'بيئة', 'أخضر', 'عضوي', 'نباتي', 'زراعة', 'eco', 'nature', 'organic', 'sustainable', 'green', 'vegan', 'botanical'],
    inferredSense: 'calm',
    inferredIndustry: 'health',
    suggestedMetaphor: 'Living Moss & Raw Earth',
    suggestedAngle: 'Macro Texture / Natural Sun',
    senseMood: ['earthy grounded serenity', 'untouched forest breath', 'honest raw purity', 'harmonious slow living'],
    styleDirection: ['organic editorial still', 'earthy brutalist texture', 'sun dappled minimal', 'botanical set design'],
    crossIndustry: ['raw terracotta clay', 'morning dew leaf', 'pressed botanical glass', 'sculpted sand ripples'],
    shutterstockAngles: ['macro close up texture', 'hard sunlight shadow', 'bird eye flat lay', 'clean white cutout'],
  },
  {
    id: 'sale-fomo',
    themeLabel: 'Urgency, Offers & FOMO',
    coreSubject: 'Sale & Promo Campaign',
    triggers: ['خصم', 'عرض', 'تخفيض', 'بلاك فرايدي', 'فرصة', 'الحق', 'عروض', 'sale', 'discount', 'offer', 'black friday', 'deal', 'limited', 'promo'],
    inferredSense: 'urgency',
    inferredIndustry: 'fashion',
    suggestedMetaphor: 'Torn Paper / Shocked Reveal',
    suggestedAngle: 'Bold Typography / Expressive',
    senseMood: ['electric urgent excitement', 'unmissable hype rush', 'playful shock surprise', 'high voltage energy'],
    styleDirection: ['swiss kinetic poster', 'bold pop typography', 'high contrast flash', 'torn paper collage'],
    crossIndustry: ['neon alarm siren', 'breaking paper wall', 'cracked glass reveal', 'chrome price tag'],
    shutterstockAngles: ['breaking paper wall', 'expressive shocked portrait', 'colored backdrop copy', 'dutch angle dramatic'],
  },
  {
    id: 'humor-quirky',
    themeLabel: 'Humor & Absurd Wit',
    coreSubject: 'Quirky Humor Campaign',
    triggers: ['كوميدي', 'ضحك', 'هزار', 'مقلب', 'غريب', 'مسخرة', 'funny', 'humor', 'quirky', 'absurd', 'meme', 'weird', 'comedy'],
    inferredSense: 'joy',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Absurd Scale Contrast',
    suggestedAngle: 'Fisheye / Deadpan Studio',
    senseMood: ['deadpan absurd wit', 'playful chaotic surprise', 'cheeky retro smirk', 'unexpected visual pun'],
    styleDirection: ['deadpan surreal editorial', 'retro flash quirk', 'conceptual ad campaign', 'pop surrealism still'],
    crossIndustry: ['giant hand miniature', 'head in clouds', 'upside down gravity', 'retro rotary telephone'],
    shutterstockAngles: ['wide angle fisheye', 'giant hand miniature', 'expressive shocked portrait', 'head in clouds surreal'],
  },
  {
    id: 'mystery-drama',
    themeLabel: 'Mystery & Noir Drama',
    coreSubject: 'Dramatic Storytelling',
    triggers: ['غموض', 'دراما', 'ليل', 'ضلمة', 'سر', 'تشويق', 'مظلم', 'mystery', 'drama', 'noir', 'dark', 'night', 'secret', 'shadow'],
    inferredSense: 'mystery',
    inferredIndustry: 'luxury',
    suggestedMetaphor: 'Keyhole Silhouette & Fog',
    suggestedAngle: 'Chiaroscuro / Silhouetted',
    senseMood: ['cinematic midnight suspense', 'velvet shadowed intrigue', 'brooding quiet tension', 'noir secret reveal'],
    styleDirection: ['chiaroscuro noir lighting', '35mm film suspense', 'monochrome silhouette art', 'moody studio drama'],
    crossIndustry: ['venetian blind shadows', 'frosted glass silhouette', 'eclipse light halo', 'smoking incense veil'],
    shutterstockAngles: ['dramatic rim light', 'chiaroscuro portrait', 'hard sunlight shadow', 'dutch angle dramatic'],
  },
  {
    id: 'nostalgia-ramadan',
    themeLabel: 'Nostalgia, Heritage & Warmth',
    coreSubject: 'Heritage & Seasonal Warmth',
    triggers: ['تراث', 'زمان', 'نوستالجيا', 'رمضان', 'فانوس', 'أصالة', 'عربي', 'عيد', 'nostalgia', 'retro', 'vintage', 'heritage', 'ramadan', 'classic', 'warmth'],
    inferredSense: 'nostalgia',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Warm Lantern & Analog Grain',
    suggestedAngle: 'Golden Warmth / Overhead',
    senseMood: ['golden childhood memory', 'warm candlelit gathering', 'analog film tenderness', 'timeless soulful warmth'],
    styleDirection: ['35mm analog grain', 'warm editorial lantern', 'retro typographic poster', 'soft amber glow'],
    crossIndustry: ['brass shadow patterns', 'analog cassette tape', 'stained glass amber', 'woven linen tapestry'],
    shutterstockAngles: ['hard sunlight shadow', 'bird eye flat lay', 'monochrome minimal room', 'dramatic rim light'],
  },
  {
    id: 'trust-security',
    themeLabel: 'Security, Shield & Trust',
    coreSubject: 'Protection & Insurance',
    triggers: ['أمان', 'ثقة', 'حماية', 'تأمين', 'ضمان', 'حافظ', 'trust', 'security', 'protection', 'shield', 'insurance', 'safe', 'guard'],
    inferredSense: 'trust',
    inferredIndustry: 'finance',
    suggestedMetaphor: 'Glass Dome / Unbreakable Vault',
    suggestedAngle: 'Symmetrical / Hero Low',
    senseMood: ['unshakeable quiet confidence', 'calm protective shelter', 'crystal clear honesty', 'solid grounded peace'],
    styleDirection: ['symmetrical architectural still', 'clean corporate editorial', 'minimal glass sculpture', 'brutalist monument frame'],
    crossIndustry: ['translucent glass dome', 'interlocking steel bridge', 'umbrella sheltering rain', 'lighthouse beam fog'],
    shutterstockAngles: ['low angle view studio', 'clean white cutout', 'isometric minimal room', 'gravity defying studio'],
  },
  {
    id: 'gift-celebration',
    themeLabel: 'Gifting & Celebration',
    coreSubject: 'Celebration & Unboxing',
    triggers: ['هدية', 'حب', 'احتفال', 'مفاجأة', 'بوكس', 'عيد ميلاد', 'gift', 'love', 'celebration', 'romance', 'party', 'unboxing', 'surprise'],
    inferredSense: 'joy',
    inferredIndustry: 'luxury',
    suggestedMetaphor: 'Floating Silk Ribbon',
    suggestedAngle: 'Overhead / Macro Ribbon',
    senseMood: ['heartfelt sparkling delight', 'festive velvet anticipation', 'warm joyful surprise', 'elevated celebratory glow'],
    styleDirection: ['luxury unboxing editorial', 'festive still life', 'glossy studio campaign', 'sculptural ribbon art'],
    crossIndustry: ['floating satin ribbon', 'iridescent soap bubble', 'golden confetti freeze', 'velvet jewel box'],
    shutterstockAngles: ['levitating objects studio', 'bird eye flat lay', 'colored backdrop studio', 'single color 3d'],
  },
  {
    id: 'fresh-clean',
    themeLabel: 'Freshness & Hygiene',
    coreSubject: 'Clean & Pure Care',
    triggers: ['نظافة', 'طازج', 'فريش', 'غسيل', 'منظف', 'نقي', 'fresh', 'clean', 'hygiene', 'pure', 'crisp', 'detergent', 'soap'],
    inferredSense: 'calm',
    inferredIndustry: 'health',
    suggestedMetaphor: 'Zero-Dust Cloud & Bubbles',
    suggestedAngle: 'Bright High-Key / Macro',
    senseMood: ['crisp alpine freshness', 'weightless airy purity', 'sparkling spotless ease', 'morning linen breeze'],
    styleDirection: ['high key white', 'clinical minimal beauty', 'macro soap iridescence', 'clean studio set'],
    crossIndustry: ['iridescent crystal bubble', 'billowing white linen', 'alpine glacial stream', 'porcelain smooth glaze'],
    shutterstockAngles: ['clean white cutout', 'high speed splash', 'pastel minimal set', 'macro close up texture'],
  },
  {
    id: 'music-audio',
    themeLabel: 'Sound, Music & Audio',
    coreSubject: 'Audio & Headphones',
    triggers: ['مزيكا', 'أغنية', 'صوت', 'بودكاست', 'سماعة', 'موسيقى', 'music', 'audio', 'sound', 'podcast', 'headphone', 'speaker', 'vinyl'],
    inferredSense: 'mood-shift',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Soundwave Liquid Ripples',
    suggestedAngle: 'Macro Vibration / Neon Rim',
    senseMood: ['immersive sonic escape', 'hypnotic rhythm trance', 'electric bass pulse', 'analog vinyl soul'],
    styleDirection: ['cymatics wave art', 'album cover editorial', 'neon studio portrait', 'conceptual sound visual'],
    crossIndustry: ['cymatic water ripples', 'chrome acoustic horn', 'floating vinyl grooves', 'ferrofluid spikes'],
    shutterstockAngles: ['dramatic rim light', 'duotone neon portrait', 'macro close up texture', 'floating objects studio'],
  },
  {
    id: 'jewelry-accessories',
    themeLabel: 'Jewelry & Fine Craft',
    coreSubject: 'Jewelry & Diamonds',
    triggers: ['مجوهرات', 'الماس', 'خاتم', 'اكسسوار', 'فضة', 'عقد', 'jewelry', 'diamond', 'ring', 'accessory', 'gem', 'goldsmith'],
    inferredSense: 'luxury',
    inferredIndustry: 'luxury',
    suggestedMetaphor: 'Prismatic Light & Stone',
    suggestedAngle: 'Extreme Macro / Caustics',
    senseMood: ['celestial radiant brilliance', 'intimate heirloom allure', 'refined sculptural grace', 'sparkling quiet poise'],
    styleDirection: ['macro jewelry editorial', 'caustic light shadows', 'velvet noir still', 'sculptural stone pedestal'],
    crossIndustry: ['diamond light caustics', 'raw basalt contrast', 'liquid mercury drop', 'silk glove silhouette'],
    shutterstockAngles: ['macro close up texture', 'hard sunlight shadow', 'dramatic rim light', 'chiaroscuro portrait'],
  },
  {
    id: 'bakery-morning',
    themeLabel: 'Artisan Bakery & Morning',
    coreSubject: 'Bakery & Pastry',
    triggers: ['مخبوزات', 'عيش', 'كرواسون', 'فطار', 'صباح', 'فرن', 'bakery', 'croissant', 'bread', 'breakfast', 'morning', 'pastry'],
    inferredSense: 'nostalgia',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Golden Flake & Sunbeam',
    suggestedAngle: 'Warm Sunlight / Macro',
    senseMood: ['cozy sunday morning', 'warm artisanal comfort', 'golden sunlit slowness', 'humble handmade pride'],
    styleDirection: ['kinfolk food editorial', 'sun dappled still', 'warm rustic minimal', 'tactile flour motion'],
    crossIndustry: ['golden honeycomb layers', 'sculpted linen folds', 'dusty sunbeam particles', 'warm amber honey'],
    shutterstockAngles: ['hard sunlight shadow', 'bird eye flat lay', 'macro close up texture', 'pastel minimal set'],
  },
  {
    id: 'sushi-asian',
    themeLabel: 'Sushi & Precision Craft',
    coreSubject: 'Sushi & Fine Dining',
    triggers: ['سوشي', 'آسيوي', 'أكل ياباني', 'رامن', 'نودلز', 'sushi', 'ramen', 'asian', 'fine dining', 'japanese'],
    inferredSense: 'luxury',
    inferredIndustry: 'food',
    suggestedMetaphor: 'Zen Balance & Origami',
    suggestedAngle: 'Minimal Overhead / Macro',
    senseMood: ['zen culinary precision', 'calm refined appetite', 'tokyo midnight neon', 'harmonious balanced craft'],
    styleDirection: ['japanese minimal editorial', 'dark slate food', 'neon izakaya still', 'zen geometric plating'],
    crossIndustry: ['balanced zen stones', 'black slate monolith', 'silk calligraphy brushstroke', 'crimson lacquer gloss'],
    shutterstockAngles: ['bird eye flat lay', 'macro close up texture', 'dramatic rim light', 'monochrome minimal room'],
  },
  {
    id: 'logistics-courier',
    themeLabel: 'Logistics & Parcel Flow',
    coreSubject: 'Shipping & Logistics',
    triggers: ['شحن', 'مندوب', 'كوريير', 'لوجيستيات', 'طرد', 'logistics', 'courier', 'shipping', 'parcel', 'cargo'],
    inferredSense: 'trust',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Precision Conveyor & Orbit',
    suggestedAngle: 'Isometric / Dynamic Angle',
    senseMood: ['seamless global precision', 'relentless reliable motion', 'effortless borderless flow', 'crisp punctual calm'],
    styleDirection: ['isometric industrial 3d', 'bold geometric branding', 'clean packaging visual', 'kinetic arrow system'],
    crossIndustry: ['clockwork swiss gears', 'origami unfolded parcel', 'magnetic rail track', 'stacked modular cubes'],
    shutterstockAngles: ['isometric minimal room', 'levitating objects studio', 'low angle view studio', 'clean white cutout'],
  },
  {
    id: 'productivity-workspace',
    themeLabel: 'Focus & Deep Work',
    coreSubject: 'Productivity & SaaS',
    triggers: ['إنتاجية', 'تركيز', 'تنظيم', 'مساحة عمل', 'مكتب', 'تخطيط', 'productivity', 'focus', 'workflow', 'workspace', 'organize', 'desk'],
    inferredSense: 'trust',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Zen Desk & Floating Grid',
    suggestedAngle: 'Top Down / Clean Isometric',
    senseMood: ['crystal mental clarity', 'calm uncluttered control', 'effortless rhythm flow', 'minimalist laser focus'],
    styleDirection: ['dieter rams minimal', 'monochrome desk setup', 'swiss modular grid', 'clean product 3d'],
    crossIndustry: ['magnetic puzzle alignment', 'clear glass organizer', 'japanese zen garden', 'architectural scale model'],
    shutterstockAngles: ['monochrome minimal room', 'bird eye flat lay', 'isometric minimal room', 'hard sunlight shadow'],
  },
  {
    id: 'startup-launch',
    themeLabel: 'Innovation & Breakthrough',
    coreSubject: 'Startup Launch',
    triggers: ['انطلاق', 'ابتكار', 'ستارت اب', 'مستقبل', 'فكرة', 'جديد', 'startup', 'launch', 'innovation', 'breakthrough', 'future'],
    inferredSense: 'boldness',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Rocket Trail / Paper Break',
    suggestedAngle: 'Low Angle / Dramatic Glow',
    senseMood: ['audacious pioneer spark', 'electrifying first step', 'limitless horizon ambition', 'bold disruptive edge'],
    styleDirection: ['futuristic key visual', 'minimalist light beam', 'editorial concept art', 'gradient glass 3d'],
    crossIndustry: ['breaking paper wall', 'prism light beam', 'apollo launch plume', 'floating chrome sphere'],
    shutterstockAngles: ['breaking paper wall', 'low angle view studio', 'dramatic rim light', 'single color 3d'],
  },
  {
    id: 'sleep-comfort',
    themeLabel: 'Deep Sleep & Cloud Comfort',
    coreSubject: 'Mattress & Bedding',
    triggers: ['نوم', 'مرتبة', 'سرير', 'استرخاء', 'نعومة', 'مخدة', 'sleep', 'mattress', 'comfort', 'cozy', 'pillow', 'bedding'],
    inferredSense: 'calm',
    inferredIndustry: 'real-estate',
    suggestedMetaphor: 'Floating Cloud & Feather',
    suggestedAngle: 'Dreamy Wide / Soft Pastel',
    senseMood: ['weightless cloud drift', 'hushed midnight sanctuary', 'velvet dreamy exhale', 'soft dawn serenity'],
    styleDirection: ['dreamy pastel surrealism', 'soft diffused editorial', 'monochrome cloud room', 'tactile cotton minimal'],
    crossIndustry: ['cumulus cloud sculpture', 'floating silk feather', 'warm moonlight reflection', 'marshmallow soft geometry'],
    shutterstockAngles: ['head in clouds surreal', 'pastel minimal set', 'monochrome minimal room', 'levitating objects studio'],
  },
  {
    id: 'pets-animals',
    themeLabel: 'Pets & Playful Companions',
    coreSubject: 'Pet Care & Food',
    triggers: ['حيوانات', 'قطة', 'كلب', 'أليف', 'قطط', 'كلاب', 'pet', 'dog', 'cat', 'vet', 'puppy', 'kitten'],
    inferredSense: 'joy',
    inferredIndustry: 'health',
    suggestedMetaphor: 'Expressive Studio Portrait',
    suggestedAngle: 'Fisheye / Eye-Level Studio',
    senseMood: ['loyal joyful warmth', 'cheeky playful energy', 'pure unconditional affection', 'bouncy vibrant spirit'],
    styleDirection: ['colored backdrop portrait', 'pop studio photography', 'playful editorial minimal', 'clean cut campaign'],
    crossIndustry: ['plush velvet yarn', 'bouncing rubber ball', 'vibrant pop confetti', 'oversized treat sculpture'],
    shutterstockAngles: ['colored backdrop portrait', 'wide angle fisheye', 'clean white cutout', 'expressive shocked portrait'],
  },
  {
    id: 'camera-cinema',
    themeLabel: 'Photography & Visual Craft',
    coreSubject: 'Camera & Cinema',
    triggers: ['تصوير', 'كاميرا', 'سينما', 'فيلم', 'عدسة', 'فيديو', 'camera', 'cinema', 'film', 'lens', 'photography', 'director'],
    inferredSense: 'mystery',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Aperture Iris & Prism',
    suggestedAngle: 'Anamorphic Flare / Studio',
    senseMood: ['cinematic timeless wonder', 'focused creative obsession', 'dramatic silver screen', 'raw analog nostalgia'],
    styleDirection: ['35mm film aesthetic', 'anamorphic lens flare', 'chiaroscuro studio frame', 'editorial director portrait'],
    crossIndustry: ['mechanical iris blades', '35mm celluloid strip', 'crystal glass prism', 'theater spotlight beam'],
    shutterstockAngles: ['dramatic rim light', 'chiaroscuro portrait', 'macro close up texture', 'dutch angle dramatic'],
  },
  {
    id: 'furniture-craft',
    themeLabel: 'Furniture & Sculptural Craft',
    coreSubject: 'Furniture & Interiors',
    triggers: ['أثاث', 'خشب', 'حرفة', 'كرسي', 'ترابيزة', 'مودرن', 'furniture', 'wood', 'craft', 'chair', 'sofa', 'table', 'decor'],
    inferredSense: 'luxury',
    inferredIndustry: 'real-estate',
    suggestedMetaphor: 'Museum Gallery Pedestal',
    suggestedAngle: 'Gallery Wide / Warm Shadow',
    senseMood: ['sculptural quiet poise', 'tactile artisanal warmth', 'timeless gallery elegance', 'grounded architectural calm'],
    styleDirection: ['bauhaus gallery minimal', 'monochrome room set', 'warm brutalist interior', 'editorial furniture still'],
    crossIndustry: ['carved walnut waves', 'brushed brass joint', 'gallery plinth shadow', 'woven rattan geometry'],
    shutterstockAngles: ['monochrome minimal room', 'hard sunlight shadow', 'pastel minimal set', 'low angle view studio'],
  },
  {
    id: 'telecom-connect',
    themeLabel: 'Connection & Signal Speed',
    coreSubject: 'Telecom & Network',
    triggers: ['اتصالات', 'شبكة', 'نت', 'تواصل', 'باقة', 'مكالمة', 'telecom', 'network', 'wifi', '5g', 'connect', 'signal'],
    inferredSense: 'energy',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Light Fiber & Orbit',
    suggestedAngle: 'Wide Dynamic / Neon Thread',
    senseMood: ['instant borderless closeness', 'electric seamless flow', 'vibrant social pulse', 'unbroken human warmth'],
    styleDirection: ['kinetic light trails', 'vibrant gradient editorial', 'futuristic minimal 3d', 'bold telecom campaign'],
    crossIndustry: ['glowing fiber optics', 'interlocking neon rings', 'paper cup string', 'orbiting glass spheres'],
    shutterstockAngles: ['duotone neon portrait', 'colored backdrop studio', 'wide angle fisheye', 'single color 3d'],
  },
  {
    id: 'power-battery',
    themeLabel: 'Charge & Unstoppable Power',
    coreSubject: 'Battery & PowerTech',
    triggers: ['شاحن', 'بطارية', 'شحن', 'كهرباء', 'باور', 'battery', 'charging', 'bolt', 'powerbank', 'charger', 'electric'],
    inferredSense: 'energy',
    inferredIndustry: 'tech',
    suggestedMetaphor: 'Electric Surge & Lightning',
    suggestedAngle: 'High Contrast / Neon Rim',
    senseMood: ['recharged fearless vitality', 'surge of instant life', 'high voltage momentum', 'unstoppable endurance'],
    styleDirection: ['high contrast tech', 'neon rim light', 'dark sleek studio', 'kinetic energy visual'],
    crossIndustry: ['plasma lightning arc', 'glowing copper coil', 'liquid neon pulse', 'obsidian power core'],
    shutterstockAngles: ['dramatic rim light', 'duotone neon portrait', 'single color 3d', 'levitating objects studio'],
  },
  {
    id: 'eyewear-optics',
    themeLabel: 'Eyewear & Sharp Perspective',
    coreSubject: 'Eyewear & Sunglasses',
    triggers: ['نظارة', 'شمس', 'بصريات', 'عدسات', 'eyewear', 'sunglasses', 'glasses', 'optics', 'frames'],
    inferredSense: 'boldness',
    inferredIndustry: 'fashion',
    suggestedMetaphor: 'Sun Reflection & Split Lens',
    suggestedAngle: 'Tight Editorial / Hard Sun',
    senseMood: ['cool sunlit confidence', 'sharp effortless attitude', 'retro riviera allure', 'crystal clear vision'],
    styleDirection: ['sunlit fashion portrait', 'hard shadow editorial', 'minimalist eyewear still', 'retro flash lookbook'],
    crossIndustry: ['tinted glass horizon', 'mirrored chrome curve', 'architectural shadow frame', 'amber resin slice'],
    shutterstockAngles: ['hard sunlight shadow', 'monochromatic studio portrait', 'colored backdrop portrait', 'macro close up texture'],
  },
  {
    id: 'sneakers-footwear',
    themeLabel: 'Footwear & Street Motion',
    coreSubject: 'Sneakers & Footwear',
    triggers: ['حذاء', 'سنيكرز', 'كوتشي', 'جري', 'جزمة', 'sneakers', 'footwear', 'shoes', 'running', 'kicks'],
    inferredSense: 'energy',
    inferredIndustry: 'fashion',
    suggestedMetaphor: 'Gravity Bounce & Street Step',
    suggestedAngle: 'Worm Eye / Floating Kick',
    senseMood: ['rebellious street bounce', 'weightless forward stride', 'confident urban swagger', 'kinetic youth pulse'],
    styleDirection: ['sneaker levitation still', 'worm eye street', 'bold hypebeast visual', '3d texture macro'],
    crossIndustry: ['inflatable chrome cushion', 'spring coil tension', 'painted asphalt skid', 'floating cloud sole'],
    shutterstockAngles: ['worm eye view', 'levitating objects studio', 'wide angle fisheye', 'colored backdrop studio'],
  },
  {
    id: 'construction-strength',
    themeLabel: 'Strength & Heavy Structure',
    coreSubject: 'Construction & Engineering',
    triggers: ['بناء', 'حديد', 'مقاولات', 'متانة', 'خرسانة', 'هندسة', 'construction', 'steel', 'concrete', 'heavy', 'engineering'],
    inferredSense: 'boldness',
    inferredIndustry: 'real-estate',
    suggestedMetaphor: 'Brutalist Monolith & Steel',
    suggestedAngle: 'Extreme Low Angle / Monumental',
    senseMood: ['monumental unbreakable might', 'raw industrial pride', 'timeless structural permanence', 'fearless engineered grit'],
    styleDirection: ['brutalist concrete monument', 'low angle architectural', 'high contrast monochrome', 'industrial editorial still'],
    crossIndustry: ['raw poured concrete', 'tensioned steel cable', 'quarry granite block', 'geometric truss shadow'],
    shutterstockAngles: ['low angle view studio', 'hard sunlight shadow', 'dramatic rim light', 'monochrome minimal room'],
  },
  {
    id: 'wedding-gala',
    themeLabel: 'Bridal, Gala & Romance',
    coreSubject: 'Wedding & Events',
    triggers: ['زفاف', 'فرح', 'حفلة', 'خطوبة', 'مناسبة', 'wedding', 'event', 'gala', 'bridal', 'ceremony'],
    inferredSense: 'luxury',
    inferredIndustry: 'luxury',
    suggestedMetaphor: 'Ethereal Veil & Champagne',
    suggestedAngle: 'Soft Motion / Golden Flash',
    senseMood: ['ethereal timeless romance', 'intoxicating celebratory glow', 'dreamy pearl elegance', 'soft nostalgic magic'],
    styleDirection: ['editorial wedding flash', 'soft silk motion', 'ivory minimalist still', 'warm champagne lighting'],
    crossIndustry: ['translucent organza veil', 'pearl drop sculpture', 'cut crystal glassware', 'white calla lily'],
    shutterstockAngles: ['pastel minimal set', 'hard sunlight shadow', 'clean white cutout', 'dramatic rim light'],
  },
]

const STYLE_MAP: Record<string, { style: string[]; cross: string[]; angle: string[] }> = {
  'pop-art': {
    style: ['pop art editorial', 'halftone print visual', 'vivid color blocking'],
    cross: ['comic book geometry', 'neon candy plastic'],
    angle: ['colored backdrop portrait', 'wide angle fisheye'],
  },
  cinematic: {
    style: ['35mm film still', 'anamorphic frame lighting', 'cinematic color grading'],
    cross: ['atmospheric mist beam', 'moody neon reflection'],
    angle: ['dramatic rim light', 'dutch angle dramatic'],
  },
  'high-fashion': {
    style: ['haute couture editorial', 'high fashion studio', 'flash lookbook campaign'],
    cross: ['sculptural silk draping', 'chrome mirror reflection'],
    angle: ['low angle view studio', 'hard sunlight shadow'],
  },
  surrealism: {
    style: ['surreal still life', 'conceptual set design', 'dreamlike visual metaphor'],
    cross: ['impossible gravity balance', 'mirror desert portal'],
    angle: ['levitating objects studio', 'head in clouds surreal'],
  },
  minimalism: {
    style: ['minimalist swiss grid', 'clean negative space', 'quiet sculptural still'],
    cross: ['travertine stone monolith', 'frosted matte glass'],
    angle: ['monochrome minimal room', 'clean white cutout'],
  },
  cyberpunk: {
    style: ['cyberpunk neon visual', 'futuristic hologram 3d', 'chromatic dark lighting'],
    cross: ['liquid neon circuitry', 'iridescent chrome visor'],
    angle: ['duotone neon portrait', 'wide angle fisheye'],
  },
  monochromatic: {
    style: ['monochrome minimal interior', 'single hue editorial', 'tonal color study'],
    cross: ['matte painted sculpture', 'single pigment room'],
    angle: ['monochrome minimal room', 'viva magenta monochrome'],
  },
  'hyper-realism': {
    style: ['hyper tactile macro', 'glossy studio render', 'ultra sharp detail'],
    cross: ['condensation glass texture', 'molten chrome droplet'],
    angle: ['macro close up texture', 'high speed splash'],
  },
  'concept-art': {
    style: ['conceptual key visual', 'environmental worldbuilding art', 'moody matte painting'],
    cross: ['monolithic floating arch', 'surreal atmospheric light'],
    angle: ['isometric minimal room', 'worm eye view'],
  },
}

const SENSE_MAP: Record<string, { label: string; mood: string[]; cross: string[] }> = {
  'mood-shift': {
    label: 'Mood Shift / Dopamine',
    mood: ['dopamine visuals', 'euphoric color palette', 'playful escapism'],
    cross: ['vinyl music ritual', 'prism light burst'],
  },
  craving: {
    label: 'Craving / Temptation',
    mood: ['pure sensory temptation', 'velvet guilty pleasure', 'mouthwatering warm glow'],
    cross: ['molten amber glaze', 'sizzling ember heat'],
  },
  joy: {
    label: 'Joy & Playfulness',
    mood: ['joyful surrealism', 'bouncy playful energy', 'sunny carefree spirit'],
    cross: ['floating soap bubbles', 'confetti wind burst'],
  },
  calm: {
    label: 'Calm & Relief',
    mood: ['serene weightless relief', 'hushed morning stillness', 'soft breathable peace'],
    cross: ['smooth river stones', 'rippling quiet water'],
  },
  nostalgia: {
    label: 'Nostalgia & Warmth',
    mood: ['golden analog memory', 'warm nostalgic glow', 'tender retro soul'],
    cross: ['vintage vinyl sleeve', 'sunlit dust motes'],
  },
  boldness: {
    label: 'Boldness & Power',
    mood: ['unapologetic bold presence', 'commanding raw power', 'fearless hero stance'],
    cross: ['obsidian stone monolith', 'sharp chrome edge'],
  },
  luxury: {
    label: 'Luxury & Prestige',
    mood: ['quiet nocturnal opulence', 'refined velvet prestige', 'timeless sculptural grace'],
    cross: ['liquid gold ripple', 'smoked black crystal'],
  },
  energy: {
    label: 'Energy & Hype',
    mood: ['electric adrenaline surge', 'high voltage momentum', 'kinetic unstoppable rush'],
    cross: ['plasma lightning arc', 'sonic shockwave ring'],
  },
  urgency: {
    label: 'Urgency & FOMO',
    mood: ['electric urgent excitement', 'instant deadline thrill', 'unmissable flash hype'],
    cross: ['breaking paper wall', 'hourglass sand rush'],
  },
  mystery: {
    label: 'Mystery & Drama',
    mood: ['cinematic midnight suspense', 'velvet shadowed intrigue', 'noir secret tension'],
    cross: ['venetian blind shadows', 'frosted glass silhouette'],
  },
  overwhelmed: {
    label: 'Overwhelmed / Chaos',
    mood: ['chaotic sensory overload', 'frantic pressure contrast', 'mental clutter storm'],
    cross: ['drowning in paperwork', 'multiple arms metaphor'],
  },
  trust: {
    label: 'Trust & Clarity',
    mood: ['crystal clear confidence', 'calm grounded assurance', 'effortless smart order'],
    cross: ['balanced stone cairn', 'translucent glass dome'],
  },
}

const DELIVERABLE_STYLE_MAP: Record<string, string[]> = {
  social: ['bold campaign visual', 'scroll stopping frame'],
  posters: ['awarded swiss poster', 'editorial print layout'],
  branding: ['tactile brand identity', 'minimal packaging system'],
  '3d': ['sculptural 3d render', 'stylized tactile object'],
  advertising: ['key visual campaign', 'conceptual print ad'],
}

const AUDIENCE_MOOD_MAP: Record<string, string[]> = {
  'gen-z': ['playful flash aesthetic', 'vivid dopamine energy'],
  millennials: ['nostalgic editorial warmth', 'clean modern lifestyle'],
  students: ['energetic campus curiosity', 'bright clever humor'],
  corporate: ['sleek executive clarity', 'architectural minimal poise'],
  luxury: ['quiet museum opulence', 'timeless bespoke aura'],
  'mass-market': ['universal joyful warmth', 'bold iconic clarity'],
  parents: ['tender protective comfort', 'warm sunlit home'],
}

const STOP_PRODUCT_WORDS = new Set([
  'burger', 'coffee', 'pizza', 'sushi', 'perfume', 'fashion', 'shoes', 'sneakers',
  'car', 'phone', 'app', 'house', 'villa', 'cake', 'chocolate', 'drink', 'soda',
  'watch', 'jewelry', 'diamond', 'furniture', 'chair', 'camera', 'battery', 'eyewear',
])

function normalizeKeyword(phrase: string): string {
  const englishOnly = phrase
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()

  if (!englishOnly) return ''
  const words = englishOnly.split(' ').filter(Boolean)
  // Enforce strictly 2–3 words for crisp, high-signal visual feeding queries
  if (words.length < 2) return ''
  return words.slice(0, 3).join(' ')
}

function dedupeKeywords(list: string[], maxCount: number, forbiddenTerms: string[] = []): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  const lowerForbidden = forbiddenTerms.map((t) => t.toLowerCase()).filter((t) => t.length >= 3)

  for (const raw of list) {
    const clean = normalizeKeyword(raw)
    if (!clean) continue
    if (seen.has(clean)) continue

    // Prevent repeating product nouns inside Sense & Mood
    if (lowerForbidden.some((bad) => clean.includes(bad))) continue

    seen.add(clean)
    result.push(clean)
    if (result.length >= maxCount) break
  }

  return result
}

function detectMatchingArchetypes(query: string): ConceptArchetype[] {
  const lower = query.toLowerCase().trim()
  if (!lower) return []

  const scored: { archetype: ConceptArchetype; score: number }[] = []

  for (const arch of CONCEPT_ARCHETYPES) {
    let score = 0
    for (const trig of arch.triggers) {
      if (lower.includes(trig.toLowerCase())) {
        // Longer Arabic/English multi-word matches get higher confidence
        score += trig.length >= 5 ? 3 : 2
      }
    }
    if (score > 0) {
      scored.push({ archetype: arch, score })
    }
  }

  scored.sort((a, b) => b.score - a.score)
  return scored.map((s) => s.archetype)
}

function extractEnglishCoreTerms(query: string): string[] {
  const matches = query.match(/[a-zA-Z]{3,}/g) || []
  const ignored = new Set([
    'for', 'the', 'and', 'with', 'about', 'campaign', 'design', 'poster', 'post',
    'ads', 'ad', 'brand', 'gen', 'style', 'look', 'want', 'make', 'create', 'idea',
  ])
  return matches
    .map((w) => w.toLowerCase())
    .filter((w) => !ignored.has(w))
    .slice(0, 3)
}

export function generateVisualFeeding(input: VisualFeedingInput): VisualFeedingResult {
  const rawQuery = (input.query || '').trim()
  const matchedArchetypes = detectMatchingArchetypes(rawQuery)
  const primaryArch = matchedArchetypes[0]
  const secondaryArch = matchedArchetypes[1]

  const effectiveSense = input.sense || primaryArch?.inferredSense || 'mood-shift'
  const effectiveIndustry = input.industry || primaryArch?.inferredIndustry || ''
  const senseMeta = SENSE_MAP[effectiveSense] || SENSE_MAP['mood-shift']
  const styleMeta = input.designStyle ? STYLE_MAP[input.designStyle] : undefined
  const deliverableKeywords = input.adType ? DELIVERABLE_STYLE_MAP[input.adType] || [] : []
  const audienceMoods = input.targetAudience ? AUDIENCE_MOOD_MAP[input.targetAudience] || [] : []

  // Detect product nouns to forbid inside Pillar 1 (Sense & Mood)
  const englishCore = extractEnglishCoreTerms(rawQuery)
  const forbiddenInSense = [
    ...englishCore.filter((w) => STOP_PRODUCT_WORDS.has(w) || w.length > 3),
    ...(primaryArch ? primaryArch.coreSubject.toLowerCase().split(' ') : []),
  ].filter((w) => w.length >= 4)

  // Pillar 1: Sense & Mood (Emotion WITHOUT repeating product word)
  const rawSensePool: string[] = [
    ...(input.sense ? senseMeta.mood : []),
    ...(primaryArch?.senseMood || []),
    ...(secondaryArch?.senseMood || []),
    ...(!input.sense ? senseMeta.mood : []),
    ...audienceMoods,
    'visual dopamine mood',
    'atmospheric emotion study',
  ]
  const senseMoodKeywords = dedupeKeywords(rawSensePool, 4, forbiddenInSense)

  // Pillar 2: Style & Behance Art Direction
  const rawStylePool: string[] = [
    ...(styleMeta?.style || []),
    ...(primaryArch?.styleDirection || []),
    ...deliverableKeywords,
    'surreal still life',
    'conceptual set design',
    'key visual campaign',
    'dramatic chiaroscuro',
  ]
  const styleDirectionKeywords = dedupeKeywords(rawStylePool, 4)

  // Pillar 3: Cross-Industry Metaphors & Shapes
  const rawCrossPool: string[] = [
    ...(primaryArch?.crossIndustry || []),
    ...(secondaryArch?.crossIndustry || []),
    ...(styleMeta?.cross || []),
    ...(senseMeta.cross || []),
    'liquid gold texture',
    'frosted glass prism',
    'sculptural chrome form',
  ]
  const crossIndustryKeywords = dedupeKeywords(rawCrossPool, 4)

  // Pillar 4: Shutterstock & Angle Triggers
  const industryLabelClean = INDUSTRIES.find((i) => i.value === effectiveIndustry)?.label || ''
  const rawShutterstockPool: string[] = [
    ...(primaryArch?.shutterstockAngles || []),
    ...(secondaryArch?.shutterstockAngles || []),
    ...(styleMeta?.angle || []),
    ...(englishCore.length > 0 && !primaryArch
      ? [`${englishCore[0]} studio lighting`, `${englishCore[0]} minimal scene`]
      : []),
    'low angle view studio',
    'monochrome minimal room',
    'levitating objects studio',
  ]
  const shutterstockKeywords = dedupeKeywords(rawShutterstockPool, 4)

  const pillars: CreativePillarGroup[] = [
    {
      id: 'senseMood',
      title: 'Sense & Mood',
      arabicSubtitle: 'الربط بالإحساس والمزاج',
      description: 'Search the emotion & vibe directly — zero repetitive product cliches.',
      keywords: senseMoodKeywords,
    },
    {
      id: 'styleDirection',
      title: 'Style & Behance Art Direction',
      arabicSubtitle: 'لغة البصريات وبيهانس',
      description: 'Editorial & Behance-grade art direction terminology for top case studies.',
      keywords: styleDirectionKeywords,
    },
    {
      id: 'crossIndustry',
      title: 'Cross-Industry Metaphors & Shapes',
      arabicSubtitle: 'الربط من مجالات تانية',
      description: 'Lateral-thinking shapes, unexpected materials & symbolic metaphors.',
      keywords: crossIndustryKeywords,
    },
    {
      id: 'shutterstockAngles',
      title: 'Shutterstock & Angle Triggers',
      arabicSubtitle: 'زوايا الكاميرا و Shutterstock',
      description: 'Literal camera perspectives, studio scenes & stock-indexed concepts.',
      keywords: shutterstockKeywords,
    },
  ]

  const allKeywords = Array.from(
    new Set([
      ...senseMoodKeywords,
      ...styleDirectionKeywords,
      ...crossIndustryKeywords,
      ...shutterstockKeywords,
    ])
  )

  const detectedThemes =
    matchedArchetypes.length > 0
      ? matchedArchetypes.slice(0, 3).map((a) => a.themeLabel)
      : [senseMeta.label]

  const inferredSenseObj = SENSE_FEELINGS.find((s) => s.value === effectiveSense)
  const inferredIndustryObj = INDUSTRIES.find((i) => i.value === effectiveIndustry)

  const insights: DetectedBriefInsights = {
    detectedThemes,
    inferredSense: effectiveSense || null,
    inferredSenseLabel: inferredSenseObj?.label.replace(/^[^\w]+/, '').trim() || senseMeta.label,
    inferredIndustry: effectiveIndustry || null,
    inferredIndustryLabel: inferredIndustryObj?.label || industryLabelClean || null,
    suggestedMetaphor:
      primaryArch?.suggestedMetaphor || 'Shape & Material Contrast',
    suggestedAngle:
      primaryArch?.suggestedAngle ||
      (styleMeta?.angle[0] ? toTitleCase(styleMeta.angle[0]) : 'Low Angle / Studio Set'),
    coreSubject:
      primaryArch?.coreSubject ||
      (englishCore.length > 0 ? toTitleCase(englishCore.join(' ')) : 'Creative Campaign'),
  }

  const aiBriefPrompt = buildAiBriefPrompt(rawQuery, input, insights, pillars)

  return {
    keywords: allKeywords,
    pillars,
    insights,
    aiBriefPrompt,
  }
}

function toTitleCase(str: string): string {
  return str
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ')
}

function buildAiBriefPrompt(
  rawQuery: string,
  input: VisualFeedingInput,
  insights: DetectedBriefInsights,
  pillars: CreativePillarGroup[]
): string {
  const lines = [
    `Act as a Senior Art Director specializing in Visual Feeding & Creative Connections.`,
    `Campaign Brief: "${rawQuery || insights.coreSubject}"`,
    `Filters -> Deliverable: ${input.adType || 'Any'} | Industry: ${input.industry || insights.inferredIndustryLabel || 'Any'} | Style: ${input.designStyle || 'Any'} | Audience: ${input.targetAudience || 'Any'} | Sense/Feeling: ${insights.inferredSenseLabel || 'Any'}`,
    `Detected Concept Insights -> Theme: ${insights.detectedThemes.join(', ')} | Metaphor: ${insights.suggestedMetaphor} | Angle: ${insights.suggestedAngle}`,
    ``,
    `Give me 12 more 2-3 word English search terms (NO generic product+ad mashups) split across:`,
    `1. Sense & Mood (emotion without repeating product name)`,
    `2. Behance / Editorial Art Direction`,
    `3. Cross-Industry Visual Metaphors & Shapes`,
    `4. Shutterstock Camera Angles & Studio Setups`,
    ``,
    `Current starting triggers: ${pillars.flatMap((p) => p.keywords).slice(0, 8).join(', ')}`,
  ]
  return lines.join('\n')
}
