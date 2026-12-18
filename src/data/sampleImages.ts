import { SampleImage } from "../types";

// Helper to convert SVG markup to base64 Data URL
function svgToDataUrl(svgString: string): string {
  const cleanSvg = svgString.trim();
  // Browser btoa UTF-8 safe encoding
  const encoded = typeof window !== "undefined" 
    ? "data:image/svg+xml;base64," + window.btoa(unescape(encodeURIComponent(cleanSvg)))
    : "data:image/svg+xml;utf8," + encodeURIComponent(cleanSvg);
  return encoded;
}

// 1. Bathroom silicone black mold with mycelium dots and irregular clusters
const svgBathroomMold = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <radialGradient id="bgTile" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </radialGradient>
    <filter id="fuzzy" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="myceliumGlow">
      <feGaussianBlur stdDeviation="1.5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Bathroom Tile Background -->
  <rect width="600" height="600" fill="url(#bgTile)"/>
  
  <!-- Tile Grout Line -->
  <path d="M 0 300 L 600 300" stroke="#94a3b8" stroke-width="18" stroke-linecap="round"/>
  <path d="M 300 0 L 300 600" stroke="#94a3b8" stroke-width="18" stroke-linecap="round"/>

  <!-- Silicone Sealant strip -->
  <rect x="0" y="286" width="600" height="28" fill="#e2e8f0" opacity="0.9"/>
  <rect x="286" y="0" width="28" height="600" fill="#e2e8f0" opacity="0.9"/>

  <!-- Mold Clusters: Irregular circular colonies, fuzzy edges, black/dark green/blue-grey mix -->
  <g filter="url(#fuzzy)" opacity="0.95">
    <!-- Main central cluster on silicone joint -->
    <circle cx="300" cy="300" r="38" fill="#0f172a" />
    <circle cx="318" cy="295" r="26" fill="#1e293b" />
    <circle cx="282" cy="308" r="30" fill="#091e1d" />
    <circle cx="305" cy="324" r="22" fill="#064e3b" />
    <circle cx="270" cy="285" r="24" fill="#022c22" />

    <!-- Dispersed irregular spore satellites along the moisture line -->
    <circle cx="220" cy="298" r="16" fill="#0f172a" />
    <circle cx="240" cy="302" r="19" fill="#13271f" />
    <circle cx="180" cy="301" r="14" fill="#1e293b" />
    <circle cx="140" cy="299" r="11" fill="#0f172a" />
    <circle cx="110" cy="300" r="8" fill="#064e3b" />

    <circle cx="380" cy="297" r="22" fill="#0f172a" />
    <circle cx="415" cy="302" r="17" fill="#142c26" />
    <circle cx="455" cy="298" r="15" fill="#1e293b" />
    <circle cx="490" cy="301" r="10" fill="#0f172a" />

    <!-- Vertical joint colonies -->
    <circle cx="298" cy="230" r="18" fill="#0f172a" />
    <circle cx="302" cy="180" r="15" fill="#142921" />
    <circle cx="297" cy="370" r="20" fill="#0f172a" />
    <circle cx="301" cy="420" r="14" fill="#11241f" />
  </g>

  <!-- Hyphae / Web-like mycelium branching filaments -->
  <g filter="url(#myceliumGlow)" stroke="#091410" stroke-width="1.8" fill="none" opacity="0.85">
    <path d="M 300 300 Q 325 270 340 250 T 360 230" />
    <path d="M 300 300 Q 270 330 250 350 T 235 375" />
    <path d="M 318 295 Q 350 290 380 280 T 405 275" />
    <path d="M 282 308 Q 250 315 220 320 T 195 330" />
    <path d="M 298 230 Q 280 200 270 170" />
    <path d="M 340 250 Q 355 240 370 235" />
    <path d="M 250 350 Q 235 360 215 370" />
  </g>

  <!-- Fuzzy micro-spore speckles -->
  <g fill="#022c22" opacity="0.65">
    <circle cx="285" cy="265" r="3.5"/>
    <circle cx="335" cy="335" r="3"/>
    <circle cx="260" cy="340" r="4"/>
    <circle cx="345" cy="275" r="4.5"/>
    <circle cx="370" cy="320" r="3"/>
    <circle cx="230" cy="270" r="3.5"/>
  </g>
</svg>
`;

// 2. Wall Wallpaper Corner Cluster Mold
const svgWallMold = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="wallBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="70%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
    <filter id="wallNoise">
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" />
    </filter>
  </defs>

  <rect width="600" height="600" fill="url(#wallBg)"/>
  
  <!-- Wallpaper texture lines -->
  <line x1="0" y1="150" x2="600" y2="150" stroke="#cbd5e1" stroke-width="0.8" opacity="0.6"/>
  <line x1="0" y1="300" x2="600" y2="300" stroke="#cbd5e1" stroke-width="0.8" opacity="0.6"/>
  <line x1="0" y1="450" x2="600" y2="450" stroke="#cbd5e1" stroke-width="0.8" opacity="0.6"/>

  <!-- Moisture gradient patch behind corner -->
  <path d="M 0 0 L 380 0 Q 300 250 180 340 T 0 450 Z" fill="#64748b" opacity="0.35"/>

  <!-- Mold Colonies branching from corner -->
  <g filter="url(#wallNoise)" opacity="0.9">
    <ellipse cx="60" cy="60" rx="90" ry="80" fill="#09140f" />
    <ellipse cx="140" cy="90" rx="65" ry="55" fill="#13271f" />
    <ellipse cx="80" cy="160" rx="70" ry="60" fill="#0f172a" />
    <ellipse cx="190" cy="130" rx="45" ry="40" fill="#193528" />
    <ellipse cx="130" cy="220" rx="50" ry="45" fill="#064e3b" />
    <ellipse cx="230" cy="180" rx="35" ry="30" fill="#1f2937" />
    <ellipse cx="90" cy="290" rx="40" ry="35" fill="#0d1b14" />
    <ellipse cx="160" cy="270" rx="30" ry="28" fill="#142b20" />
    <ellipse cx="40" cy="360" rx="38" ry="30" fill="#111827" />

    <!-- Satellite colonies -->
    <circle cx="280" cy="220" r="18" fill="#0d1f18"/>
    <circle cx="320" cy="170" r="14" fill="#172e23"/>
    <circle cx="220" cy="290" r="16" fill="#11241c"/>
    <circle cx="150" cy="350" r="15" fill="#09140f"/>
    <circle cx="270" cy="280" r="12" fill="#1f2937"/>
  </g>

  <!-- Mycelium fine web branches -->
  <g stroke="#081c14" stroke-width="1.6" fill="none" opacity="0.8">
    <path d="M 140 90 Q 200 110 260 140 T 310 160" />
    <path d="M 80 160 Q 140 200 190 240 T 230 300" />
    <path d="M 190 130 Q 240 180 270 230" />
    <path d="M 130 220 Q 170 280 200 330" />
  </g>
</svg>
`;

// 3. Simple Clean Watermark / Limescale Stain (NOT Mold)
const svgLimescaleStain = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="metalBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#94a3b8" />
      <stop offset="50%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#64748b" />
    </linearGradient>
  </defs>

  <!-- Stainless Steel / Glass Surface -->
  <rect width="600" height="600" fill="url(#metalBg)"/>

  <!-- Linear brush texture of stainless sink -->
  <g stroke="#ffffff" stroke-width="0.75" opacity="0.3">
    <line x1="0" y1="80" x2="600" y2="80"/>
    <line x1="0" y1="160" x2="600" y2="160"/>
    <line x1="0" y1="240" x2="600" y2="240"/>
    <line x1="0" y1="320" x2="600" y2="320"/>
    <line x1="0" y1="400" x2="600" y2="400"/>
    <line x1="0" y1="480" x2="600" y2="480"/>
  </g>

  <!-- Simple Uniform Drip Watermarks (Smooth gradient rings, single mineral color, no fuzzy mycelium) -->
  <g opacity="0.65">
    <!-- Evaporated drop ring 1 -->
    <ellipse cx="280" cy="240" rx="90" ry="110" fill="none" stroke="#f8fafc" stroke-width="5" stroke-dasharray="8 4" opacity="0.8"/>
    <ellipse cx="280" cy="240" rx="85" ry="105" fill="#f1f5f9" opacity="0.25"/>

    <!-- Linear drip path -->
    <path d="M 280 340 L 280 500" stroke="#f8fafc" stroke-width="12" stroke-linecap="round" opacity="0.45"/>
    <ellipse cx="280" cy="500" rx="30" ry="25" fill="#f8fafc" opacity="0.4"/>

    <!-- Secondary water stain ring -->
    <ellipse cx="420" cy="310" rx="55" ry="65" fill="none" stroke="#e2e8f0" stroke-width="4" opacity="0.7"/>
    <ellipse cx="420" cy="310" rx="50" ry="60" fill="#f8fafc" opacity="0.2"/>

    <ellipse cx="160" cy="350" rx="45" ry="50" fill="none" stroke="#e2e8f0" stroke-width="3" opacity="0.6"/>
  </g>
</svg>
`;

// 4. Coffee/Food Spill Stain (Smooth single-color organic edge, NOT mold)
const svgCoffeeStain = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="woodBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#fde047" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
  </defs>

  <!-- Wood Desk Surface -->
  <rect width="600" height="600" fill="#fed7aa"/>
  <g stroke="#ea580c" stroke-width="1" opacity="0.2">
    <path d="M 0 100 Q 300 120 600 90"/>
    <path d="M 0 200 Q 300 230 600 190"/>
    <path d="M 0 350 Q 300 370 600 340"/>
    <path d="M 0 480 Q 300 510 600 470"/>
  </g>

  <!-- Coffee Cup Bottom Ring and Splash (Uniform translucent amber/brown, smooth meniscus edge) -->
  <g opacity="0.85">
    <circle cx="300" cy="300" r="110" fill="none" stroke="#78350f" stroke-width="14" stroke-opacity="0.85"/>
    <circle cx="300" cy="300" r="102" fill="#92400e" fill-opacity="0.25"/>

    <!-- Splash droplet trails - smooth uniform fluid shapes -->
    <path d="M 380 220 Q 430 180 470 170 Q 450 210 400 240 Z" fill="#78350f" opacity="0.75"/>
    <circle cx="485" cy="165" r="8" fill="#78350f" opacity="0.8"/>
    <circle cx="510" cy="150" r="5" fill="#78350f" opacity="0.8"/>

    <path d="M 220 380 Q 180 420 150 440 Q 180 410 230 365 Z" fill="#78350f" opacity="0.75"/>
    <circle cx="140" cy="450" r="7" fill="#78350f" opacity="0.8"/>
  </g>
</svg>
`;

// 5. Furniture Scratch & Dust Shadow (Linear scratch marks, NOT mold)
const svgScratchAndShadow = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <!-- Matte Dark Grey Painted Surface -->
  <rect width="600" height="600" fill="#334155"/>

  <!-- Linear Mechanical Scratch Marks -->
  <g stroke="#e2e8f0" stroke-linecap="round" opacity="0.95">
    <path d="M 120 180 L 480 380" stroke-width="4.5"/>
    <path d="M 140 160 L 460 350" stroke-width="2.5" opacity="0.7"/>
    <path d="M 160 210 L 430 370" stroke-width="1.8" opacity="0.8"/>
    <path d="M 280 220 L 320 250" stroke-width="6"/>
  </g>

  <!-- Shadow crease from nearby light angle -->
  <polygon points="0,0 200,0 500,600 0,600" fill="#0f172a" opacity="0.45"/>

  <!-- Tiny single-color white paint chips -->
  <circle cx="290" cy="275" r="3" fill="#f8fafc"/>
  <circle cx="310" cy="285" r="2" fill="#f8fafc"/>
  <circle cx="410" cy="340" r="2.5" fill="#f8fafc"/>
</svg>
`;

export interface LocalizedSampleImage extends SampleImage {
  titles: Record<string, string>;
  descriptions: Record<string, string>;
}

export const SAMPLE_IMAGES: LocalizedSampleImage[] = [
  {
    id: "bathroom-silicone-mold",
    title: "욕실 실리콘 흑곰팡이",
    category: "mold",
    description: "타일 줄눈 및 실리콘 틈새에 서식하는 거미줄 균사체와 불규칙 흑색 군집",
    titles: {
      ko: "욕실 실리콘 흑곰팡이",
      en: "Bathroom Silicone Black Mold",
      zh: "浴室硅胶黑曲霉菌斑",
      ja: "浴室シリコン黒カビコロニー",
      ru: "Черная плесень на силиконе в ванной",
      es: "Moho negro en silicona de baño",
      de: "Schwarzer Schimmel auf Badsilikon",
      fr: "Moisissure noire sur joint de salle de bain",
    },
    descriptions: {
      ko: "타일 줄눈 및 실리콘 틈새에 서식하는 거미줄 균사체와 불규칙 흑색 군집",
      en: "Web-like mycelium hyphae and irregular black colonies colonizing silicone tile joints",
      zh: "生长在瓷砖填缝剂与硅胶缝隙中的蛛网状菌丝体与不规则黑色菌落群",
      ja: "タイルの目地やシリコン隙間に生息するクモの巣状菌糸体と不規則な黒色コロニー",
      ru: "Паутинообразный мицелий и нерегулярные черные колонии в стыках плитки и силикона",
      es: "Hifas de micelio ramificadas y colonias negras irregulares en juntas de silicona",
      de: "Spinnwebartige Myzel-Hyphen und unregelmäßige schwarze Kolonien an Silikonfugen",
      fr: "Réseau d'hyphes et colonies noires irrégulières colonisant les joints de carrelage en silicone",
    },
    dataUrl: svgToDataUrl(svgBathroomMold),
    previewUrl: svgToDataUrl(svgBathroomMold),
  },
  {
    id: "wallpaper-corner-mold",
    title: "벽지 모서리 군집성 곰팡이",
    category: "mold",
    description: "결로 습기로 인해 모서리부터 불규칙 원형 군집으로 퍼지는 다색 곰팡이",
    titles: {
      ko: "벽지 모서리 군집성 곰팡이",
      en: "Wallpaper Corner Clustered Mold",
      zh: "墙纸角落冷凝聚集性霉斑",
      ja: "壁紙コーナー凝集性カビ",
      ru: "Колонии плесени в углу обоев",
      es: "Moho agrupado en esquina de papel tapiz",
      de: "Schimmelansammlung in Tapetenecke",
      fr: "Moisissure en grappe dans l'angle du papier peint",
    },
    descriptions: {
      ko: "결로 습기로 인해 모서리부터 불규칙 원형 군집으로 퍼지는 다색 곰팡이",
      en: "Multi-colored fungal colonies spreading centrifugally from moisture condensation in wall corners",
      zh: "因冷凝水潮气在墙角自中心向外呈离心扩散的多色霉菌菌落",
      ja: "結露の湿気により隅から放射状に広がる多色カビコロニー",
      ru: "Разноцветные колонии грибка, распространяющиеся от конденсата в углах стен",
      es: "Colonias fúngicas multicolores que se extienden desde las esquinas húmedas",
      de: "Mehrfarbige Schimmelkolonien, die sich durch Kondensfeuchte in Wandecken ausbreiten",
      fr: "Colonies fongiques multicolores se propageant par condensation dans les angles de mur",
    },
    dataUrl: svgToDataUrl(svgWallMold),
    previewUrl: svgToDataUrl(svgWallMold),
  },
  {
    id: "sink-watermark-stain",
    title: "싱크대 물때 & 석회 자국",
    category: "stain",
    description: "수분 증발로 발생한 매끄러운 단일 석회질 윤곽선 (단순 얼룩)",
    titles: {
      ko: "싱크대 물때 & 석회 자국",
      en: "Sink Watermark & Limescale",
      zh: "水槽水垢与钙化水痕",
      ja: "シンク水垢＆カルシウム痕",
      ru: "Накипь и водный камень на раковине",
      es: "Marca de agua y cal en fregadero",
      de: "Kalkränder & Wasserflecken am Spülbecken",
      fr: "Traces de calcaire et d'eau sur évier",
    },
    descriptions: {
      ko: "수분 증발로 발생한 매끄러운 단일 석회질 윤곽선 (단순 얼룩)",
      en: "Smooth evaporative mineral contour with single meniscus ring (Inorganic Stain)",
      zh: "水分蒸发残留的单一平滑钙质弯月轮廓线 (无机普通污渍)",
      ja: "水分の蒸発によって生じた滑らかな単一カルシウム輪郭（単純な汚れ）",
      ru: "Гладкий минеральный контур высохшей капли с ровным краем (Неорганическое пятно)",
      es: "Contorno mineral liso por evaporación de gota (Mancha Inorgánica)",
      de: "Glatte mineralische Verdunstungsränder ohne Sporenstruktur (Anorganischer Fleck)",
      fr: "Contour minéral d'évaporation lisse à anneau unique (Tache Inorganique)",
    },
    dataUrl: svgToDataUrl(svgLimescaleStain),
    previewUrl: svgToDataUrl(svgLimescaleStain),
  },
  {
    id: "coffee-spill-stain",
    title: "테이블 커피 & 음식물 얼룩",
    category: "stain",
    description: "균사체가 없는 매끄러운 단색 액체 유기물 침착 자국 (단순 얼룩)",
    titles: {
      ko: "테이블 커피 & 음식물 얼룩",
      en: "Desk Coffee & Food Splash",
      zh: "桌面咖啡与食物喷溅污渍",
      ja: "デスクコーヒー＆食品汚れ",
      ru: "Кофейное пятно и брызги пищи",
      es: "Mancha de café y salpicadura de comida",
      de: "Kaffee- & Essensflecken auf Holztisch",
      fr: "Tache de café et éclaboussure alimentaire",
    },
    descriptions: {
      ko: "균사체가 없는 매끄러운 단색 액체 유기물 침착 자국 (단순 얼룩)",
      en: "Smooth monochromatic organic liquid perimeter with absence of spore textures (Simple Stain)",
      zh: "无任何孢子绒毛结构的单色平滑有机液体飞溅沉淀痕迹 (普通污渍)",
      ja: "胞子構造のない滑らかで均一な単色有機液体痕（単純な汚れ）",
      ru: "Однородный контур органической жидкости без объемных спор и гиф (Бытовое пятно)",
      es: "Perímetro liso monocromático de líquido orgánico sin esporas (Mancha Simple)",
      de: "Gleichmäßige organische Flüssigkeitsränder ohne Sporenrelief (Einfacher Fleck)",
      fr: "Périmètre de liquide organique lisse et monochrome sans duvet de spores (Tache Simple)",
    },
    dataUrl: svgToDataUrl(svgCoffeeStain),
    previewUrl: svgToDataUrl(svgCoffeeStain),
  },
  {
    id: "scratch-shadow-mark",
    title: "표면 긁힘 및 그림자 흔적",
    category: "stain",
    description: "물리적 마모로 인한 직선형 스크래치와 조명 그림자 (단순 오염)",
    titles: {
      ko: "표면 긁힘 및 그림자 흔적",
      en: "Surface Scratch & Lighting Shadow",
      zh: "表面物理划痕与光影畸变",
      ja: "表面スクラッチ＆光の影",
      ru: "Механические царапины и оптические тени",
      es: "Arañazo superficial y sombra de luz",
      de: "Oberflächenkratzer & Schattenartefakt",
      fr: "Rayure de surface et ombre portée",
    },
    descriptions: {
      ko: "물리적 마모로 인한 직선형 스크래치와 조명 그림자 (단순 오염)",
      en: "Linear mechanical abrasions and angular light gradient artifact (Surface Defect)",
      zh: "机械磨损造成的锋利线性划痕与光照角度阴影 (表面物理瑕疵)",
      ja: "物理的摩耗による直線的な擦り傷と照明角度による影（物理的欠陥）",
      ru: "Линейные механические потертости и светотеневые градиенты (Дефект поверхности)",
      es: "Abrasiones mecánicas lineales y gradiente de iluminación (Defecto de Superficie)",
      de: "Lineare mechanische Scheuerstellen und Schattenverläufe (Oberflächendefekt)",
      fr: "Abrasions mécaniques linéaires et artefacts d'ombres angulaires (Défaut de Surface)",
    },
    dataUrl: svgToDataUrl(svgScratchAndShadow),
    previewUrl: svgToDataUrl(svgScratchAndShadow),
  },
];
