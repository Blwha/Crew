export interface ContaminantInfo {
  id: string;
  category: "mold" | "bacteria" | "stain";
  name: {
    ko: string;
    en: string;
    zh: string;
    ja: string;
  };
  scientificName: string;
  dangerLevel: "SAFE" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  visualCharacteristics: {
    texture: { ko: string; en: string };
    colorRange: string[];
    growthPattern: { ko: string; en: string };
  };
  commonHabitats: { ko: string; en: string };
  healthImpact: { ko: string; en: string };
  removalProtocol: { ko: string; en: string };
  preventionAdvice: { ko: string; en: string };
  distinguishingFeatures: { ko: string; en: string };
}

export const CONTAMINANTS_DATABASE: ContaminantInfo[] = [
  // 1. Molds (곰팡이)
  {
    id: "cladosporium",
    category: "mold",
    name: {
      ko: "가지곰팡이 (클라도스포리움)",
      en: "Cladosporium spp.",
      zh: "枝孢菌 (Cladosporium)",
      ja: "クラドスポリウム (クロカビ)"
    },
    scientificName: "Cladosporium spp.",
    dangerLevel: "MEDIUM",
    visualCharacteristics: {
      texture: {
        ko: "벨벳 느낌의 미세 솜털 질감 또는 얇은 매트 형태",
        en: "Velvety suede-like powdery texture or thin mat"
      },
      colorRange: ["#2d3748", "#1a202c", "#2f4f4f", "#556b2f"],
      growthPattern: {
        ko: "원형에서 시작하여 불규칙하게 확산되는 다점 군집",
        en: "Multiple colonies starting circular and spreading irregularly"
      }
    },
    commonHabitats: {
      ko: "실내 벽지, 욕실 타일 줄눈, 창틀 결로 부위, 에어컨 필터, 목재 가구 뒷면",
      en: "Indoor wallpaper, bathroom grout, window sill condensation, HVAC filters"
    },
    healthImpact: {
      ko: "알레르기성 비염, 눈 가려움, 재채기 유발, 천식 환자의 기침 악화 및 피부 발진",
      en: "Allergic rhinitis, itchy eyes, sneezing, asthma aggravation, skin rash"
    },
    removalProtocol: {
      ko: "에탄올(70%) 또는 0.1~0.5% 차아염소산나트륨(락스 희석액)을 도포 후 10분 뒤 닦아내고 완전 건조",
      en: "Apply 70% ethanol or diluted bleach (0.1-0.5% sodium hypochlorite), wait 10 mins, wipe & ventilate"
    },
    preventionAdvice: {
      ko: "실내 상대습도 50% 이하 유지, 창틀 결로수 매일 닦아내기, 주기적 환기",
      en: "Maintain RH under 50%, wipe window condensation daily, frequent ventilation"
    },
    distinguishingFeatures: {
      ko: "가장 흔한 실내 흑녹색 곰팡이로 물에 녹지 않고 닦았을 때 표면에 미세한 포자 가루가 묻어남",
      en: "Most common dark olive-green/brown mold; velvety surface with insoluble airborne spores"
    }
  },
  {
    id: "aspergillus",
    category: "mold",
    name: {
      ko: "누룩곰팡이 (아스페르길루스)",
      en: "Aspergillus spp. (A. niger / A. flavus)",
      zh: "曲霉属 (Aspergillus)",
      ja: "コウジカビ / アスペルギルス"
    },
    scientificName: "Aspergillus spp.",
    dangerLevel: "HIGH",
    visualCharacteristics: {
      texture: {
        ko: "빽빽한 분말 가루 또는 미세 과립형 표면 구조",
        en: "Dense powdery or granular surface with spore heads"
      },
      colorRange: ["#111827", "#374151", "#d97706", "#047857"],
      growthPattern: {
        ko: "방사형으로 급격히 확장되며 중심부가 더 짙고 융기됨",
        en: "Radial expansion with dense elevated central spore zone"
      }
    },
    commonHabitats: {
      ko: "에어컨 내부 열교환기, 습한 단열재, 석고보드 뒷면, 축축한 천장, 곡물/건조식품",
      en: "Air conditioner coils, moist insulation, drywall backing, damp ceiling boards"
    },
    healthImpact: {
      ko: "아스페르길루스증(Aspergillosis), 만성 기관지염, 면역저하자 호흡기 감염 위험, 마이코톡신 독소",
      en: "Aspergillosis, chronic bronchitis, serious pulmonary risk for immunocompromised, mycotoxins"
    },
    removalProtocol: {
      ko: "KF94/N95 마스크 착용 필수. 전문 항균 곰팡이 살균제 도포 및 HEPA 필터 진공 흡입 처리",
      en: "Wear N95/KF94 mask. Apply EPA-registered fungicide and clean with HEPA vacuum"
    },
    preventionAdvice: {
      ko: "에어컨 가동 후 송풍 모드로 내부 20분 건조 필수, 결로 벽면 단열 보강",
      en: "Run AC in fan mode for 20 mins after cooling to dry coils; insulate cold thermal bridges"
    },
    distinguishingFeatures: {
      ko: "건조한 환경에서도 생존력이 강하며, 미세한 가루 형태의 포자가 공기 중으로 쉽게 비산됨",
      en: "Produces millions of powdery airborne conidiospores; thrives even at lower water activity"
    }
  },
  {
    id: "stachybotrys",
    category: "mold",
    name: {
      ko: "독성 흑곰팡이 (스타키보트리스 / 블랙몰드)",
      en: "Stachybotrys chartarum (Toxic Black Mold)",
      zh: "黑葡萄穗霉 (Stachybotrys)",
      ja: "スタキボトリス (有毒黒カビ)"
    },
    scientificName: "Stachybotrys chartarum",
    dangerLevel: "CRITICAL",
    visualCharacteristics: {
      texture: {
        ko: "축축할 때는 끈적하고 젤리 같은 광택, 건조 시 검은 분말",
        en: "Slimy gelatinous sheen when wet; black powdery soot-like crust when dry"
      },
      colorRange: ["#090a0f", "#171923", "#000000"],
      growthPattern: {
        ko: "두껍고 짙은 흑색 층으로 기질 깊숙이 균사가 침투",
        en: "Thick dense black encrustation deeply invading cellulose fibers"
      }
    },
    commonHabitats: {
      ko: "장기 누수된 석고보드, 목재 합판, 천장 누수면, 벽지 셀룰로오스 섬유",
      en: "Chronic water-damaged drywall, cellulose ceiling tiles, paper-faced gyprock"
    },
    healthImpact: {
      ko: "강력한 트리코테센(Trichothecene) 마이코톡신 생성. 만성 피로, 두통, 호흡곤란, 폐출혈 위험",
      en: "Potent trichothecene mycotoxins; causes severe chronic fatigue, respiratory distress, hemorrhage"
    },
    removalProtocol: {
      ko: "단순 닦아내기 금지(포자 확산 위험). 오염된 석고보드/벽지 전면 절단 철거 및 전문가 격리 방제",
      en: "Do NOT dry-wipe. Full containment, PPE, and structural material removal/remediation needed"
    },
    preventionAdvice: {
      ko: "누수 발생 시 24~48시간 이내 완벽 방수 수리 및 즉각적인 강제 건조",
      en: "Fix water leaks within 24-48 hours and thoroughly dry all cellulose materials"
    },
    distinguishingFeatures: {
      ko: "단순 표면 결로가 아닌 '지속적 누수' 환경에서만 발생하며 매우 진하고 광택 있는 칠흑색",
      en: "Requires sustained severe water logging (>90% RH); extremely dark, pitch-black gelatinous colony"
    }
  },
  {
    id: "penicillium",
    category: "mold",
    name: {
      ko: "푸른곰팡이 (페니실리움)",
      en: "Penicillium spp.",
      zh: "青霉属 (Penicillium)",
      ja: "アオカビ (ペニシリウム)"
    },
    scientificName: "Penicillium spp.",
    dangerLevel: "MEDIUM",
    visualCharacteristics: {
      texture: {
        ko: "벨벳 같은 부드러운 분말상 매트, 외곽에 흰색 테두리 관찰",
        en: "Velvety powdery circular colony with distinctive white outer growth fringe"
      },
      colorRange: ["#0d9488", "#059669", "#0284c7", "#f1f5f9"],
      growthPattern: {
        ko: "동심원상으로 퍼지며 중심부는 청록색, 테두리는 백색",
        en: "Concentric circular colony: blue-green center with white mycelial perimeter"
      }
    },
    commonHabitats: {
      ko: "음식물, 과일, 습한 지하실 벽면, 카펫, 가죽 제품, 도배지",
      en: "Food substrates, damp basement walls, carpets, leather goods, paper"
    },
    healthImpact: {
      ko: "포자 흡입 시 알레르기 반응, 재채기, 결막염, 과민성 폐장염",
      en: "Allergic response upon spore inhalation, sneezing, conjunctivitis, hypersensitivity"
    },
    removalProtocol: {
      ko: "알코올 소독제 도포 및 극세사 타월로 회수. 다공성 재질(가죽/직물)은 전용 항균제 처리",
      en: "Disinfect with 70% alcohol; use microfiber cloth to encapsulate spores"
    },
    preventionAdvice: {
      ko: "보관 물품 통풍 확보, 제습기 가동으로 지하실 습도 55% 미만 유지",
      en: "Improve airflow around stored goods; maintain basement humidity below 55%"
    },
    distinguishingFeatures: {
      ko: "선명한 청록색/청회색의 중심부와 이를 둘러싼 흰색 성장 경계선(White margin)",
      en: "Vibrant blue-green/teal center encircled by a distinct white active growing edge"
    }
  },
  {
    id: "alternaria",
    category: "mold",
    name: {
      ko: "얼터나리아 (검은 점포자 곰팡이)",
      en: "Alternaria alternata",
      zh: "交链格孢 (Alternaria)",
      ja: "アルテルナリア (ススカビ)"
    },
    scientificName: "Alternaria alternata",
    dangerLevel: "HIGH",
    visualCharacteristics: {
      texture: {
        ko: "두껍고 촘촘한 양모 형태 또는 거친 흑갈색 벨벳",
        en: "Dense woolly/felt-like pile or rough dark brown/black nap"
      },
      colorRange: ["#1c1917", "#44403c", "#78716c"],
      growthPattern: {
        ko: "수분이 지속 공급되는 결로선을 따라 띠 형태로 번짐",
        en: "Spreads along linear condensation tracks and window perimeters"
      }
    },
    commonHabitats: {
      ko: "창틀 실리콘, 베란다 페인트 벽, 화분 토양 표면, 욕실 타일",
      en: "Window caulking, balcony acrylic paint, potted plant soil, damp tile surrounds"
    },
    healthImpact: {
      ko: "소아 천식의 가장 강력한 유발 인자 중 하나. 심한 비염, 아토피 악화",
      en: "Major allergen linked to severe pediatric asthma, allergic rhinitis, eczema flare-ups"
    },
    removalProtocol: {
      ko: "실리콘 침투 시 곰팡이 제거 젤(락스 겔) 도포 후 3~4시간 방치 후 세척",
      en: "Apply high-viscosity bleach gel on silicone sealant, leave for 3-4 hrs, rinse clean"
    },
    preventionAdvice: {
      ko: "창문 하단 결로 흡수 테이프 부착, 화분 과습 방지, 창문 주기적 건조",
      en: "Apply condensation absorbent tape on window bottoms; avoid overwatering plants"
    },
    distinguishingFeatures: {
      ko: "창문 결로 부위 실리콘에 검은 점처럼 깊게 파고들며 락스로도 쉽게 지워지지 않는 특성",
      en: "Penetrates deep into porous silicone sealant; requires prolonged gel contact time"
    }
  },

  // 2. Bacteria & Biofilm (세균 및 생물막)
  {
    id: "serratia_marcescens",
    category: "bacteria",
    name: {
      ko: "세라티아균 ('붉은 곰팡이'로 오인되는 핑크 박테리아)",
      en: "Serratia marcescens (Pink Biofilm Bacteria)",
      zh: "粘质沙雷氏菌 (粉红浴室菌)",
      ja: "セラチア菌 (ピンクぬめり細菌)"
    },
    scientificName: "Serratia marcescens",
    dangerLevel: "LOW",
    visualCharacteristics: {
      texture: {
        ko: "미끄럽고 끈적한 젤라틴 슬라임 막 (입체 솜털/포자 없음)",
        en: "Slimy, slippery gelatinous biofilm sheen (No 3D fuzz or spores)"
      },
      colorRange: ["#fb7185", "#f43f5e", "#fda4af", "#ffedd5"],
      growthPattern: {
        ko: "물이 고이거나 흐르는 표면에 얇은 막 형태로 넓게 도포됨",
        en: "Thin continuous smooth coating where water droplets pool or drain"
      }
    },
    commonHabitats: {
      ko: "욕실 세면대 배수구, 샤워부스 유리 하단, 변기 수조 테두리, 반려동물 물그릇",
      en: "Bathroom sinks, shower corners, toilet bowl waterlines, pet water bowls"
    },
    healthImpact: {
      ko: "진균이 아닌 공기 중 박테리아. 개방된 상처 감염 및 비뇨기 질환 주의",
      en: "Bacterium (not mold); can cause opportunistic urinary or wound infections"
    },
    removalProtocol: {
      ko: "일반 중성세제와 솔로 문질러 닦은 후 알코올 또는 락스 희석액으로 가볍게 소독",
      en: "Scrub with general detergent/brush, followed by alcohol or mild disinfectant"
    },
    preventionAdvice: {
      ko: "샤워 후 스퀴지로 물기 제거, 비누 찌꺼기 헹굼, 욕실 환풍기 가동",
      en: "Squeegee water after showering, rinse soap residues, keep bathroom ventilated"
    },
    distinguishingFeatures: {
      ko: "★ 곰팡이가 아닌 세균(박테리아)입니다! 솜털이나 포자망이 없으며 비누 거품과 물기를 먹고 자랍니다.",
      en: "★ NOT a fungus/mold! It is an airborne bacterium feeding on phosphorus/fatty substances."
    }
  },
  {
    id: "pseudomonas_biofilm",
    category: "bacteria",
    name: {
      ko: "녹농균 및 배수구 슬라임 바이오필름",
      en: "Pseudomonas Biofilm & Drain Slime",
      zh: "铜绿假单胞菌及下水道生物膜",
      ja: "緑膿菌 & 排水口バイオフィルム"
    },
    scientificName: "Pseudomonas aeruginosa & Biofilms",
    dangerLevel: "MEDIUM",
    visualCharacteristics: {
      texture: {
        ko: "갈색/투명/황색의 끈적한 점액질 막",
        en: "Mucilaginous, sticky, slimy organic coating"
      },
      colorRange: ["#713f12", "#a16207", "#ca8a04"],
      growthPattern: {
        ko: "배수관 내벽 및 거름망에 엉켜 붙는 층상 형성",
        en: "Layered build-up adhering to drain walls and hair catchers"
      }
    },
    commonHabitats: {
      ko: "싱크대 거름망, 욕실 바닥 배수구 트랩, 가습기 수조 내부",
      en: "Sink strainers, floor drain traps, humidifier water chambers"
    },
    healthImpact: {
      ko: "면역력 약화 시 피부염, 중이염, 불쾌한 악취 및 호흡기 자극",
      en: "Foul odor generation; dermatitis and opportunistic ear/skin irritation"
    },
    removalProtocol: {
      ko: "과탄산소다+온수 또는 배수관 클리너로 유기물 분해 후 솔 세척",
      en: "Pour sodium percarbonate with hot water or drain cleaner, scrub residue"
    },
    preventionAdvice: {
      ko: "주 1회 끓는 물이나 베이킹소다+식초로 배수구 세척, 가습기 매일 세척",
      en: "Flush drains weekly with hot water; daily clean humidifier reservoirs"
    },
    distinguishingFeatures: {
      ko: "물 흐름이 있는 배관에 부착되며 독특한 물비린내 및 점액질 질감을 가짐",
      en: "Adheres inside wet piping; accompanied by distinct swampy microbial odor"
    }
  },

  // 3. Stains (비생물성 오염원 / 얼룩)
  {
    id: "limescale_watermark",
    category: "stain",
    name: {
      ko: "물때 / 석회 자국 (탄산칼슘 침전물)",
      en: "Limescale / Mineral Hard Water Stain",
      zh: "水垢 / 碳酸钙水渍",
      ja: "水垢 / カルシウム・ミネラル沈着"
    },
    scientificName: "Calcium / Magnesium Carbonate (CaCO3)",
    dangerLevel: "SAFE",
    visualCharacteristics: {
      texture: {
        ko: "백색의 매끄럽거나 분필처럼 단단한 무기물 결정 (생체 균사체 없음)",
        en: "Smooth, chalky, hard mineral crust (No biological mycelium)"
      },
      colorRange: ["#f8fafc", "#e2e8f0", "#cbd5e1"],
      growthPattern: {
        ko: "물방울이 증발한 원형 고리(Water ring) 또는 흘러내린 줄무늬",
        en: "Circular droplet evaporation rings or vertical runoff streaks"
      }
    },
    commonHabitats: {
      ko: "샤워부스 유리, 수전 금속 부위, 거울 하단, 타일 표면",
      en: "Shower glass, chrome faucets, mirror edges, ceramic tiles"
    },
    healthImpact: {
      ko: "인체에 무해한 무기질 미네랄 침전물. 건강 위험 없음",
      en: "Harmless inorganic mineral salt; zero biological health hazard"
    },
    removalProtocol: {
      ko: "구연산수(5%) 또는 식초를 키친타월에 적셔 15분 올려둔 후 매직블럭으로 세척",
      en: "Dissolve with acidic citric acid solution (5%) or white vinegar for 15 mins"
    },
    preventionAdvice: {
      ko: "물 사용 후 스퀴지로 즉시 유리와 거울 물기 제거",
      en: "Squeegee water droplets off glass and chrome immediately after use"
    },
    distinguishingFeatures: {
      ko: "★ 곰팡이가 아닙니다! 수돗물 속 칼슘 미네랄이 말라붙은 것으로 산성 세제(구연산/식초)로 쉽게 녹습니다.",
      en: "★ Inorganic mineral deposit! Dissolves with mild acid (citric acid/vinegar); non-living."
    }
  },
  {
    id: "tannin_wood",
    category: "stain",
    name: {
      ko: "목재 탄닌 / 누수 황갈색 번짐",
      en: "Tannin Bleed / Water Leak Brown Stain",
      zh: "单宁酸木材水浸黄色印记",
      ja: "タンニン水漏れ茶色シミ"
    },
    scientificName: "Tannic Acid & Cellulose Extractives",
    dangerLevel: "SAFE",
    visualCharacteristics: {
      texture: {
        ko: "벽지와 동일한 완전 평면 (만졌을 때 굴곡이나 솜털 전혀 없음)",
        en: "Completely flat, flush with wallpaper (No 3D elevation or fuzz)"
      },
      colorRange: ["#78350f", "#92400e", "#b45309", "#d97706"],
      growthPattern: {
        ko: "외곽으로 갈수록 색이 짙어지는 전형적인 수채화 번짐(Coffee stain effect)",
        en: "Classic capillary bleeding with darker outer boundary edge (Coffee-ring effect)"
      }
    },
    commonHabitats: {
      ko: "천장 도배지, 석고보드 누수 흔적, 합판 가구 표면",
      en: "Ceiling wallpaper, drywall leak traces, plywood furniture edges"
    },
    healthImpact: {
      ko: "천연 식물성 탄닌 색소로 인체 무해하나, 상부 배관 누수 점검이 필요함",
      en: "Harmless organic dye; serves as visual indicator of underlying plumbing leak"
    },
    removalProtocol: {
      ko: "일반 세제로는 잘 지워지지 않으므로 수성/유성 차단 프라이머(젯소) 도포 후 재도배/페인팅",
      en: "Seal with stain-blocking primer/sealer before repainting or re-papering"
    },
    preventionAdvice: {
      ko: "천장 윗집 배관 누수 원인 근본 수리",
      en: "Repair plumbing leak at source above ceiling"
    },
    distinguishingFeatures: {
      ko: "★ 곰팡이가 아닙니다! 물에 녹은 나무 성분이 말라붙은 평면 얼룩으로 테두리만 진한 고리 형태를 띱니다.",
      en: "★ Non-living stain! Capillary drying ring created by wood tannins; completely smooth."
    }
  },
  {
    id: "grease_cooking",
    category: "stain",
    name: {
      ko: "조리 기름때 / 유증기 산화 침착",
      en: "Cooking Grease & Oil Residue",
      zh: "厨房油烟及食用油残留",
      ja: "調理油煙 / 油脂酸化汚れ"
    },
    scientificName: "Oxidized Lipids & Fatty Acids",
    dangerLevel: "LOW",
    visualCharacteristics: {
      texture: {
        ko: "끈적끈적하거나 굳은 투명/황색 피막",
        en: "Sticky, tacky amber or yellowish dried oil film"
      },
      colorRange: ["#ca8a04", "#eab308", "#fde047"],
      growthPattern: {
        ko: "가열 조리기구 주변으로 비산된 미세 방울 및 흘러내림",
        en: "Micro-droplet spatter and vertical drag lines near stove"
      }
    },
    commonHabitats: {
      ko: "주방 가스레인지 벽 타일, 후드 필터, 상부장 하단",
      en: "Kitchen backsplash tiles, exhaust hood filters, cabinet undersides"
    },
    healthImpact: {
      ko: "위생상 청결 문제 및 방치 시 곰팡이/세균의 영양 공급원 역할",
      en: "Sanitation concern; uncleaned grease serves as nutrient source for microbes"
    },
    removalProtocol: {
      ko: "알칼리성 기름때 제거제 또는 베이킹소다 페이스트 도포 후 온수로 세척",
      en: "Clean with alkaline degreaser or baking soda paste with warm water"
    },
    preventionAdvice: {
      ko: "조리 시 레인지 후드 100% 가동, 조리 직후 타일 가볍게 닦기",
      en: "Always run exhaust hood during cooking; wipe backsplash while warm"
    },
    distinguishingFeatures: {
      ko: "★ 곰팡이가 아닙니다! 만졌을 때 끈적거리며 주방 전용 알칼리 세정제로 녹아내립니다.",
      en: "★ Non-living lipid deposit! Sticky to touch; dissolves easily with kitchen degreasers."
    }
  },
  {
    id: "soot_dust",
    category: "stain",
    name: {
      ko: "카본 그을음 / HVAC 먼지 번짐 (고스팅 현상)",
      en: "Carbon Soot / HVAC Dust Ghosting",
      zh: "碳烟尘 / 通风口灰尘附着",
      ja: "カーボン煤煙 / エアコン通気口粉塵"
    },
    scientificName: "Carbon Particulates & Electrostatic Dust",
    dangerLevel: "LOW",
    visualCharacteristics: {
      texture: {
        ko: "매우 고운 미세 분진으로 문지르면 회색으로 번짐 (입체 균사체 없음)",
        en: "Ultra-fine particulate coating; smears gray when rubbed (No 3D hyphae)"
      },
      colorRange: ["#475569", "#64748b", "#94a3b8"],
      growthPattern: {
        ko: "환기구 기류 방향을 따라 부드럽게 그라데이션되거나 단열 골조 라인을 따라 균일 발생",
        en: "Smooth gradient following airflow trails or structural framing lines"
      }
    },
    commonHabitats: {
      ko: "천장 환기 디퓨저 주변, 촛불/디퓨저 사용 벽면, 전자제품 열 배출구 뒤",
      en: "Ceiling diffuser perimeters, walls near scented candles, behind electronics"
    },
    healthImpact: {
      ko: "미세먼지 흡입으로 인한 호흡기 자극 (생물학적 번식 위험 없음)",
      en: "Inorganic particulate inhalation irritation (No biological growth)"
    },
    removalProtocol: {
      ko: "건식 고무 스펀지(청소용 스펀지)로 먼저 먼지를 털어낸 후 중성세제 세척 (물걸레로 바로 닦으면 번짐)",
      en: "Use dry chemical sponge first to lift soot before wet wiping to avoid smearing"
    },
    preventionAdvice: {
      ko: "환기 필터 교체, 실내 파라핀 양초 사용 자제, 공기청정기 가동",
      en: "Replace HVAC filters regularly; avoid burning paraffin candles indoors"
    },
    distinguishingFeatures: {
      ko: "★ 곰팡이가 아닙니다! 습기와 무관하게 정전기나 기류로 미세먼지가 흡착된 것입니다.",
      en: "★ Electrostatic dust deposition! Not caused by moisture or fungal growth."
    }
  }
];

/**
 * Helper to match an analysis result to the best candidate contaminant in the encyclopedia
 */
export function findMatchingContaminant(estimate: string, isMold: boolean, classification: string): ContaminantInfo {
  const lowerEst = (estimate || "").toLowerCase();

  // If mold detected
  if (isMold || classification === "MOLD_CONFIRMED" || classification === "MOLD_SUSPECTED") {
    if (lowerEst.includes("stachybotrys") || lowerEst.includes("black mold") || lowerEst.includes("흑곰팡이") || lowerEst.includes("스타키")) {
      return CONTAMINANTS_DATABASE.find(c => c.id === "stachybotrys")!;
    }
    if (lowerEst.includes("aspergillus") || lowerEst.includes("누룩") || lowerEst.includes("아스페르")) {
      return CONTAMINANTS_DATABASE.find(c => c.id === "aspergillus")!;
    }
    if (lowerEst.includes("penicillium") || lowerEst.includes("푸른") || lowerEst.includes("페니실")) {
      return CONTAMINANTS_DATABASE.find(c => c.id === "penicillium")!;
    }
    if (lowerEst.includes("alternaria") || lowerEst.includes("얼터") || lowerEst.includes("알테르")) {
      return CONTAMINANTS_DATABASE.find(c => c.id === "alternaria")!;
    }
    if (lowerEst.includes("serratia") || lowerEst.includes("pink") || lowerEst.includes("붉은") || lowerEst.includes("핑크")) {
      return CONTAMINANTS_DATABASE.find(c => c.id === "serratia_marcescens")!;
    }
    // Default fallback mold
    return CONTAMINANTS_DATABASE.find(c => c.id === "cladosporium")!;
  }

  // If non-mold stain
  if (lowerEst.includes("limescale") || lowerEst.includes("watermark") || lowerEst.includes("석회") || lowerEst.includes("물때") || lowerEst.includes("칼슘")) {
    return CONTAMINANTS_DATABASE.find(c => c.id === "limescale_watermark")!;
  }
  if (lowerEst.includes("tannin") || lowerEst.includes("wood") || lowerEst.includes("탄닌") || lowerEst.includes("누수") || lowerEst.includes("목재")) {
    return CONTAMINANTS_DATABASE.find(c => c.id === "tannin_wood")!;
  }
  if (lowerEst.includes("grease") || lowerEst.includes("oil") || lowerEst.includes("기름") || lowerEst.includes("유증기") || lowerEst.includes("음식")) {
    return CONTAMINANTS_DATABASE.find(c => c.id === "grease_cooking")!;
  }
  if (lowerEst.includes("soot") || lowerEst.includes("dust") || lowerEst.includes("그을음") || lowerEst.includes("먼지") || lowerEst.includes("카본")) {
    return CONTAMINANTS_DATABASE.find(c => c.id === "soot_dust")!;
  }

  // Default stain
  return CONTAMINANTS_DATABASE.find(c => c.id === "limescale_watermark")!;
}
