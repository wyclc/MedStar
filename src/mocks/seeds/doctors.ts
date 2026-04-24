import type { Doctor } from '@/types';

export const doctors: Doctor[] = [
  // ─── clinic-001 星光美學診所 ───
  { id: 'doc-001', clinicId: 'clinic-001', name: '王雅芳', photoUrl: '/mock/doctors/doc-001.jpg', education: ['台大醫學系'], experience: ['台大醫院皮膚科住院醫師', '星光美學診所主治醫師'], specialties: ['玻尿酸注射', '肉毒桿菌', '皮秒雷射'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Allergan 喬雅登原廠認證', 'Ulthera 超音波拉提認證'], intro: '王雅芳醫師擅長面部微整形注射，追求自然、不過度的美學理念。', verified: true },
  { id: 'doc-002', clinicId: 'clinic-001', name: '林俊宏', photoUrl: '/mock/doctors/doc-002.jpg', education: ['陽明大學醫學系'], experience: ['長庚醫院整形外科主治醫師', '星光美學診所院長'], specialties: ['電波拉皮', '音波拉提', '埋線拉提'], boardCertifications: ['整形外科專科醫師'], manufacturerCertifications: ['Thermage 電波拉皮原廠認證'], intro: '林俊宏醫師在抗衰老醫美領域深耕超過15年。', verified: true },

  // ─── clinic-002 璀璨時光醫美 ───
  { id: 'doc-003', clinicId: 'clinic-002', name: '陳美玲', photoUrl: '/mock/doctors/doc-003.jpg', education: ['成大醫學系'], experience: ['成大醫院皮膚部住院醫師', '璀璨時光醫美主治醫師'], specialties: ['飛梭雷射', '淨膚雷射', '玻尿酸'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Restylane 原廠認證'], intro: '陳美玲醫師專精雷射與注射複合療程。', verified: true },
  { id: 'doc-004', clinicId: 'clinic-002', name: '張維中', photoUrl: '/mock/doctors/doc-004.jpg', education: ['北醫醫學系'], experience: ['馬偕醫院整形外科住院醫師', '璀璨時光醫美院長'], specialties: ['隆鼻', '眼部整形', '脂肪移植'], boardCertifications: ['整形外科專科醫師'], manufacturerCertifications: [], intro: '張維中醫師擅長五官精雕手術，注重個人化設計。', verified: true },

  // ─── clinic-003 淨妍美學中心 ───
  { id: 'doc-005', clinicId: 'clinic-003', name: '李靜怡', photoUrl: '/mock/doctors/doc-005.jpg', education: ['高醫醫學系'], experience: ['台北榮總皮膚科住院醫師', '淨妍美學中心主治醫師'], specialties: ['皮秒雷射', '染料雷射', '光子嫩膚'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['PicoSure 皮秒雷射原廠認證'], intro: '李靜怡醫師在雷射光療領域擁有超過10年經驗。', verified: true },
  { id: 'doc-006', clinicId: 'clinic-003', name: '黃志豪', photoUrl: '/mock/doctors/doc-006.jpg', education: ['中國醫藥大學醫學系'], experience: ['中國醫藥大學附設醫院皮膚科', '淨妍美學中心副院長'], specialties: ['肉毒桿菌', '消脂針', '微整形'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Allergan 肉毒桿菌原廠認證'], intro: '黃志豪醫師專注於臉部輪廓與體雕注射。', verified: true },

  // ─── clinic-004 美麗境界皮膚科 ───
  { id: 'doc-007', clinicId: 'clinic-004', name: '劉佳欣', photoUrl: '/mock/doctors/doc-007.jpg', education: ['台大醫學系'], experience: ['台大醫院皮膚部研究醫師', '美麗境界皮膚科主治醫師'], specialties: ['痘疤治療', '飛梭雷射', 'CO2雷射'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Fraxel 飛梭雷射原廠認證'], intro: '劉佳欣醫師在痘疤與疤痕治療方面具有卓越專業。', verified: true },
  { id: 'doc-008', clinicId: 'clinic-004', name: '蔡文祥', photoUrl: '/mock/doctors/doc-008.jpg', education: ['長庚大學醫學系'], experience: ['林口長庚皮膚科主治醫師', '美麗境界皮膚科院長'], specialties: ['玻尿酸注射', '電波拉皮', '皮秒雷射'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Juvederm 原廠認證', 'Thermage FLX 原廠認證'], intro: '蔡文祥醫師致力於結合醫學與美學的膚質管理。', verified: true },

  // ─── clinic-005 雅致整形外科 ───
  { id: 'doc-009', clinicId: 'clinic-005', name: '吳明哲', photoUrl: '/mock/doctors/doc-009.jpg', education: ['台大醫學系'], experience: ['台大醫院整形外科主治醫師', '雅致整形外科院長'], specialties: ['雙眼皮手術', '隆鼻手術', '拉皮手術'], boardCertifications: ['整形外科專科醫師', '外科專科醫師'], manufacturerCertifications: ['Motiva 波力美原廠認證'], intro: '吳明哲醫師擁有超過20年整形外科手術經驗。', verified: true },
  { id: 'doc-010', clinicId: 'clinic-005', name: '許雅婷', photoUrl: '/mock/doctors/doc-010.jpg', education: ['陽明大學醫學系'], experience: ['榮總整形外科住院醫師', '雅致整形外科主治醫師'], specialties: ['眼袋手術', '抽脂手術', '自體脂肪豐胸'], boardCertifications: ['整形外科專科醫師'], manufacturerCertifications: [], intro: '許雅婷醫師專精身體雕塑與眼部整形手術。', verified: true },

  // ─── clinic-006 悅顏醫美診所 ───
  { id: 'doc-011', clinicId: 'clinic-006', name: '鄭凱文', photoUrl: '/mock/doctors/doc-011.jpg', education: ['高醫醫學系'], experience: ['高雄長庚皮膚科住院醫師', '悅顏醫美診所院長'], specialties: ['玻尿酸', '肉毒桿菌', '皮秒雷射'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Allergan 喬雅登原廠認證'], intro: '鄭凱文醫師深耕南部醫美市場超過10年。', verified: true },
  { id: 'doc-012', clinicId: 'clinic-006', name: '周曉萱', photoUrl: '/mock/doctors/doc-012.jpg', education: ['成大醫學系'], experience: ['奇美醫院皮膚科住院醫師', '悅顏醫美診所主治醫師'], specialties: ['淨膚雷射', '光子嫩膚', '電波拉皮'], boardCertifications: ['皮膚科專科醫師'], manufacturerCertifications: ['Thermage 電波拉皮原廠認證'], intro: '周曉萱醫師擅長使用複合光電療程改善膚質。', verified: true },
];
