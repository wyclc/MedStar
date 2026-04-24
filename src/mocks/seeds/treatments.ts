import type { Treatment } from '@/types';

// Helper to generate treatments for each clinic
// Spec: 每間 4-6 筆，共 ~30 筆
export const treatments: Treatment[] = [
  // ─── clinic-001 星光美學診所 (5 treatments) ───
  { id: 'tmt-001', clinicId: 'clinic-001', name: '玻尿酸蘋果肌填充', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 15000, priceMax: 35000, pricingNote: '實際金額依醫師評估為準', precautions: ['術後24小時避免高溫環境', '注射部位勿按壓'], description: '使用通過衛福部核准之玻尿酸，精準填充蘋果肌，打造自然飽滿輪廓。', updatedAt: '2026-04-01' },
  { id: 'tmt-002', clinicId: 'clinic-001', name: '肉毒桿菌除皺', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 8000, priceMax: 20000, pricingNote: '依注射部位與劑量計價', precautions: ['術後4小時內避免平躺', '2週內避免按摩注射部位'], description: '精準注射肉毒桿菌素，改善動態紋路，效果自然持久。', updatedAt: '2026-04-01' },
  { id: 'tmt-003', clinicId: 'clinic-001', name: '皮秒雷射', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 6000, priceMax: 15000, pricingNote: '依治療面積計價', precautions: ['術後加強防曬', '避免使用刺激性保養品'], description: '以皮秒級雷射精準擊碎色素，改善斑點、膚色不均與毛孔問題。', updatedAt: '2026-03-28' },
  { id: 'tmt-004', clinicId: 'clinic-001', name: '音波拉提', category: '緊緻拉提', isInvasive: false, directBookingEnabled: true, priceMin: 25000, priceMax: 60000, pricingNote: '依發數計價，實際金額依醫師評估', precautions: ['術後可能有輕微紅腫', '效果約1-3個月漸進顯現'], description: '聚焦超音波深入筋膜層，刺激膠原蛋白增生，達到非侵入式拉提效果。', updatedAt: '2026-04-10' },
  { id: 'tmt-005', clinicId: 'clinic-001', name: '埋線拉提', category: '緊緻拉提', isInvasive: true, directBookingEnabled: false, priceMin: 30000, priceMax: 80000, pricingNote: '需評估後報價', precautions: ['術後1週避免大幅度張嘴', '術後可能有瘀青'], description: '使用可吸收線材埋入皮下組織，提供物理性拉提效果。', updatedAt: '2026-04-05' },

  // ─── clinic-002 璀璨時光醫美 (5 treatments) ───
  { id: 'tmt-006', clinicId: 'clinic-002', name: '玻尿酸豐唇', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 10000, priceMax: 25000, pricingNote: '實際金額依醫師評估為準', precautions: ['術後避免熱飲24小時', '注射部位可能輕微腫脹'], description: '精準注射玻尿酸，打造飽滿自然的唇型。', updatedAt: '2026-04-08' },
  { id: 'tmt-007', clinicId: 'clinic-002', name: '飛梭雷射', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 5000, priceMax: 12000, pricingNote: '依治療範圍計價', precautions: ['術後加強保濕防曬', '約3-5天結痂脫落'], description: '分段式雷射促進皮膚再生，改善痘疤、毛孔與細紋。', updatedAt: '2026-04-02' },
  { id: 'tmt-008', clinicId: 'clinic-002', name: '隆鼻手術', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 50000, priceMax: 150000, pricingNote: '需評估後報價', precautions: ['術後需固定1-2週', '完全消腫約3-6個月'], description: '結合自體軟骨與假體材料，打造符合個人面部比例的鼻型。', updatedAt: '2026-03-25' },
  { id: 'tmt-009', clinicId: 'clinic-002', name: '眼部整形（雙眼皮）', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 30000, priceMax: 80000, pricingNote: '需評估後報價', precautions: ['術後1週避免碰水', '完全自然約1-3個月'], description: '依個人眼型設計最適合的雙眼皮類型與寬度。', updatedAt: '2026-04-01' },
  { id: 'tmt-010', clinicId: 'clinic-002', name: '脂肪移植豐頰', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 40000, priceMax: 100000, pricingNote: '需評估後報價', precautions: ['抽脂與填充部位皆需照護', '存活率因人而異'], description: '取自體脂肪移植至臉部，達到自然飽滿的豐頰效果。', updatedAt: '2026-03-30' },

  // ─── clinic-003 淨妍美學中心 (5 treatments) ───
  { id: 'tmt-011', clinicId: 'clinic-003', name: '皮秒雷射除斑', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 8000, priceMax: 18000, pricingNote: '依斑點範圍計價', precautions: ['術後一週避免陽光直射', '可能輕微結痂'], description: '使用755蜂巢皮秒雷射精準去除各類色素斑點。', updatedAt: '2026-04-12' },
  { id: 'tmt-012', clinicId: 'clinic-003', name: '染料雷射', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 3000, priceMax: 8000, pricingNote: '依治療面積計價', precautions: ['術後可能有暫時性紫斑', '避免三溫暖'], description: '針對紅色痘疤、酒糟泛紅與血管問題的專用雷射。', updatedAt: '2026-04-06' },
  { id: 'tmt-013', clinicId: 'clinic-003', name: '光子嫩膚（脈衝光）', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 3500, priceMax: 8000, pricingNote: '實際金額依醫師評估', precautions: ['術前2週避免曝曬', '術後加強保濕'], description: '使用寬頻脈衝光改善膚色不均、細紋與毛孔。', updatedAt: '2026-04-08' },
  { id: 'tmt-014', clinicId: 'clinic-003', name: '肉毒桿菌瘦小臉', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 10000, priceMax: 25000, pricingNote: '依劑量計價', precautions: ['效果約2-4週顯現', '效果持續4-6個月'], description: '注射肉毒桿菌素於咀嚼肌，達到瘦小臉效果。', updatedAt: '2026-04-10' },
  { id: 'tmt-015', clinicId: 'clinic-003', name: '消脂針', category: '體雕塑身', isInvasive: false, directBookingEnabled: true, priceMin: 5000, priceMax: 15000, pricingNote: '依注射部位計價', precautions: ['注射部位可能腫脹3-5天', '需多次療程'], description: '注射消脂成分溶解局部脂肪，適合小範圍體雕。', updatedAt: '2026-03-28' },

  // ─── clinic-004 美麗境界皮膚科 (5 treatments) ───
  { id: 'tmt-016', clinicId: 'clinic-004', name: '飛梭雷射痘疤', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 6000, priceMax: 15000, pricingNote: '依痘疤範圍', precautions: ['術後加強防曬保濕', '約需3-5次療程'], description: '使用分段式飛梭雷射精準改善凹洞型痘疤。', updatedAt: '2026-04-10' },
  { id: 'tmt-017', clinicId: 'clinic-004', name: 'CO2雷射除痣', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 500, priceMax: 3000, pricingNote: '依顆數計價', precautions: ['術後傷口需貼人工皮', '避免摳除結痂'], description: '使用二氧化碳雷射精準汽化痣組織。', updatedAt: '2026-03-20' },
  { id: 'tmt-018', clinicId: 'clinic-004', name: '玻尿酸填充淚溝', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 12000, priceMax: 30000, pricingNote: '實際金額依醫師評估', precautions: ['術後避免按壓', '可能有輕微瘀青'], description: '使用小分子玻尿酸精準填充淚溝，改善疲憊感。', updatedAt: '2026-04-05' },
  { id: 'tmt-019', clinicId: 'clinic-004', name: '電波拉皮', category: '緊緻拉提', isInvasive: false, directBookingEnabled: true, priceMin: 30000, priceMax: 80000, pricingNote: '依發數與探頭計價', precautions: ['術後可能有短暫紅腫', '效果約1-6個月漸進'], description: '使用電波能量加熱真皮層與皮下組織，促進膠原蛋白新生。', updatedAt: '2026-04-12' },
  { id: 'tmt-020', clinicId: 'clinic-004', name: '皮秒雷射美白', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 5000, priceMax: 12000, pricingNote: '依治療範圍', precautions: ['術後加強防曬', '建議定期保養'], description: '以皮秒雷射改善整體膚色暗沉與色素不均。', updatedAt: '2026-04-08' },

  // ─── clinic-005 雅致整形外科 (5 treatments) ───
  { id: 'tmt-021', clinicId: 'clinic-005', name: '隆鼻手術', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 60000, priceMax: 180000, pricingNote: '需評估後報價', precautions: ['術前需進行完整評估', '術後需固定鼻夾1-2週'], description: '結合自體軟骨與優質假體，精雕符合個人臉型的鼻型。', updatedAt: '2026-04-01' },
  { id: 'tmt-022', clinicId: 'clinic-005', name: '雙眼皮手術', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 25000, priceMax: 70000, pricingNote: '需評估後報價', precautions: ['術後1週避免碰水', '瘀腫約1-2週消退'], description: '提供縫合式與切開式雙眼皮手術方案。', updatedAt: '2026-03-28' },
  { id: 'tmt-023', clinicId: 'clinic-005', name: '拉皮手術', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 150000, priceMax: 350000, pricingNote: '需評估後報價', precautions: ['術後需住院觀察', '完全恢復約3-6個月'], description: '內視鏡拉皮手術，深層拉提鬆弛組織，效果持久。', updatedAt: '2026-04-08' },
  { id: 'tmt-024', clinicId: 'clinic-005', name: '自體脂肪豐胸', category: '手術整形', isInvasive: true, directBookingEnabled: false, priceMin: 120000, priceMax: 250000, pricingNote: '需評估後報價', precautions: ['抽脂與豐胸部位皆需照護', '脂肪存活率因人而異'], description: '取自體脂肪移植至胸部，達到自然柔軟的豐胸效果。', updatedAt: '2026-03-30' },
  { id: 'tmt-025', clinicId: 'clinic-005', name: '抽脂手術', category: '體雕塑身', isInvasive: true, directBookingEnabled: false, priceMin: 50000, priceMax: 150000, pricingNote: '需評估後報價', precautions: ['術後需穿塑身衣4-6週', '避免劇烈運動'], description: '使用微創抽脂技術精準雕塑體態。', updatedAt: '2026-04-05' },

  // ─── clinic-006 悅顏醫美診所 (5 treatments) ───
  { id: 'tmt-026', clinicId: 'clinic-006', name: '玻尿酸填充', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 12000, priceMax: 30000, pricingNote: '依注射部位與劑量計價', precautions: ['術後避免按壓注射部位', '24小時內避免高溫'], description: '使用原廠正品玻尿酸進行面部填充與輪廓修飾。', updatedAt: '2026-04-10' },
  { id: 'tmt-027', clinicId: 'clinic-006', name: '肉毒桿菌注射', category: '注射填充', isInvasive: false, directBookingEnabled: true, priceMin: 6000, priceMax: 18000, pricingNote: '依部位與劑量', precautions: ['4小時內避免平躺或按壓', '效果約2週後顯現'], description: '注射肉毒桿菌素改善皺紋、國字臉與腋下多汗。', updatedAt: '2026-04-08' },
  { id: 'tmt-028', clinicId: 'clinic-006', name: '皮秒雷射', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 5000, priceMax: 15000, pricingNote: '依治療範圍', precautions: ['術後加強防曬保濕', '可能有暫時性泛紅'], description: '皮秒雷射改善色素斑點、毛孔粗大與膚色不均。', updatedAt: '2026-04-06' },
  { id: 'tmt-029', clinicId: 'clinic-006', name: '電波拉皮', category: '緊緻拉提', isInvasive: false, directBookingEnabled: true, priceMin: 25000, priceMax: 70000, pricingNote: '依發數計價', precautions: ['術後可能有暫時性紅腫', '效果漸進顯現'], description: '電波深層加熱促進膠原蛋白新生，達到非侵入式拉提。', updatedAt: '2026-04-12' },
  { id: 'tmt-030', clinicId: 'clinic-006', name: '淨膚雷射', category: '雷射光療', isInvasive: false, directBookingEnabled: true, priceMin: 2500, priceMax: 6000, pricingNote: '依治療面積', precautions: ['術後加強防曬', '術後避免使用酸類保養品'], description: '適合日常保養的入門級雷射，改善膚色暗沉與毛孔。', updatedAt: '2026-04-01' },
];
