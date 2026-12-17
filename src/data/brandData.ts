import heroGiftTableImg from '../assets/products/hero_gift_table.jpg';
import pouchRenewalImg from '../assets/products/pouch_renewal.jpg';
import abcRatioPouchImg from '../assets/products/abc_ratio_pouch.jpg';
import giftBoxOpen15Img from '../assets/products/gift_box_open_15.jpg';
import nfcSunlitGlassImg from '../assets/products/nfc_sunlit_glass.jpg';
import orchardFreshJuiceImg from '../assets/products/orchard_fresh_juice.jpg';
import giftFlatlayImg from '../assets/products/gift_flatlay.jpg';
import giftMomentsImg from '../assets/products/gift_moments.jpg';
import processOemImg from '../assets/products/process_oem.jpg';

export const BRAND_IMAGES = {
  heroGiftTable: heroGiftTableImg,
  pouchRenewal: pouchRenewalImg,
  abcRatioPouch: abcRatioPouchImg,
  giftBoxOpen15: giftBoxOpen15Img,
  nfcSunlitGlass: nfcSunlitGlassImg,
  orchardFreshJuice: orchardFreshJuiceImg,
  giftFlatlay: giftFlatlayImg,
  giftMoments: giftMomentsImg,
  processOem: processOemImg,
};

export const STORE_URL = 'https://smartstore.naver.com/farm2life/products/13883789864';

export const COMPANY_INFO = {
  companyName: '부스트앤밸런스 (Boost & Balance)',
  ceo: '백보영',
  brandName: '팜투라이프 (Farm to Life)',
  location: '경상북도 의성군 의성읍 중앙길 73-1, 2F',
  shortLocation: '경상북도 의성군',
  foundedYear: '2022',
  reportNumber: '202508792057',
  manufacturer: '식음료 OEM/ODM 전문 제조기업 (주)주스템',
  storeUrl: STORE_URL,
  email: 'bnb240701@naver.com',
  phone: '054-995-9877',
  copyright: '© 2026 Boost & Balance / Farm to Life. All rights reserved.',
};

export const NAV_LINKS = [
  { label: '브랜드 스토리', href: '#about' },
  { label: 'ABC주스', href: '#ingredients' },
  { label: '라인업', href: '#lineup' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_METRICS = [
  { label: '1차 생산 누적', value: '12,000포 완판', note: '리뉴얼 패키지 출시' },
  { label: '와디즈 펀딩', value: '502만 원+ 모금', note: '목표 100% 초과 달성' },
  { label: '과채 원물 함량', value: '과즙 100%', note: '사과 50 · 당근 30 · 비트 20' },
  { label: '100mL 데일리 열량', value: '32 kcal', note: '물 한 방울 없는 실온 보관' },
];

export interface IngredientItem {
  id: 'apple' | 'beet' | 'carrot';
  letter: string;
  ratio: string;
  englishName: string;
  koreanName: string;
  origin: string;
  keyNutrients: string;
  accentHex: string;
  description: string;
}

export const INGREDIENTS: IngredientItem[] = [
  {
    id: 'apple',
    letter: 'A',
    ratio: '50%',
    englishName: 'Uiseong Apple',
    koreanName: '국내산 의성 사과',
    origin: '경북 의성 사과 NFC 착즙',
    keyNutrients: '펙틴 · 폴리페놀 · 한 포당 사과 약 1/2개',
    accentHex: '#C6332D',
    description:
      '일교차가 큰 경북 의성에서 자라 당도와 아삭함이 뛰어난 의성 사과를 NFC 방식으로 착즙했습니다. 풍부한 펙틴과 폴리페놀이 장 건강과 항산화에 도움을 주며, ABC주스가 처음인 분도 부담 없이 즐길 수 있는 자연스러운 달콤함을 완성합니다.',
  },
  {
    id: 'carrot',
    letter: 'C',
    ratio: '30%',
    englishName: 'Jeju Carrot',
    koreanName: '제주 당근',
    origin: '신선한 국내산 제주 당근',
    keyNutrients: '베타카로틴 · 눈 건강 · 피부 밸런스',
    accentHex: '#E06D1F',
    description:
      '베타카로틴이 풍부해 눈 건강과 피부 밸런스를 챙겨주는 제주 당근을 30% 배합해 부드러운 단맛과 영양의 균형을 잡았습니다.',
  },
  {
    id: 'beet',
    letter: 'B',
    ratio: '20%',
    englishName: 'Red Beetroot',
    koreanName: '레드비트',
    origin: '엄선된 레드비트 원물',
    keyNutrients: '베타인 · 혈액순환 · 데일리 활력',
    accentHex: '#7D1E32',
    description:
      '혈액순환과 활력에 도움을 주는 베타인 성분이 풍부한 레드비트를 20% 조화롭게 담았습니다. 의성 사과와 제주 당근의 황금 배합으로 비트 특유의 흙내음을 줄여 깊은 풍미만 깔끔하게 남겼습니다.',
  },
];

export const FIVE_ZERO_PROMISES = [
  '정제수 무첨가',
  '설탕 무첨가',
  '향료 무첨가',
  '색소 무첨가',
  '보존료 무첨가',
];

export interface CoreValue {
  index: string;
  titleEn: string;
  titleKo: string;
  description: string;
}

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    titleEn: 'Local Co-existence',
    titleKo: '지역 상생',
    description: '의성 농가와 직접 협력하여 최상급 로컬 농산물의 가치를 알립니다.',
  },
  {
    index: '02',
    titleEn: 'Authentic Wellness',
    titleKo: '진정성 있는 웰니스',
    description: '몸의 활력(Boost)과 일상의 균형(Balance)을 동시에 추구합니다.',
  },
  {
    index: '03',
    titleEn: 'Community Impact',
    titleKo: '연대와 성장',
    description: '혼자 버티는 창업이 아닌, 지역 청년 및 주민과 함께 성장하는 문화를 만듭니다.',
  },
];

export interface ProofHighlight {
  kicker: string;
  title: string;
  metric: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PROOF_HIGHLIGHTS: ProofHighlight[] = [
  {
    kicker: '검증된 브랜드 신뢰',
    title: '1차 12,000포 완판 & 와디즈 502만 원+',
    metric: '15포입 기준 단 800박스 한정 생산',
    description:
      '와디즈 “아이 주스 아무거나 주시나요? [인증 완료 ABC주스]” 펀딩 100% 초과 달성 및 1차 완판 성원에 힘입어 더욱 아름다운 기프트 패키지로 리뉴얼했습니다.',
    image: giftBoxOpen15Img,
    imageAlt: '팜투라이프 15포입 2단 리뉴얼 선물세트 오픈 구성',
  },
  {
    kicker: '첨가물 ZERO · 과즙 100%',
    title: '물 한 방울 없는 100% NFC 비농축 착즙',
    metric: '사과 50% · 당근 30% · 비트 20%',
    description:
      '과즙 95% 이상 제품만 표기할 수 있는 과·채주스 유형으로, 100mL 한 포에 사과 약 1/2개와 당근·비트를 정직하게 채웠습니다.',
    image: nfcSunlitGlassImg,
    imageAlt: '햇살 아래 팜투라이프 ABC주스 파우치와 루비빛 주스 한 잔',
  },
  {
    kicker: '철저한 위생과 안전 인증',
    title: '6단계 세척·제조 공정 및 안전검사 완료',
    metric: 'ISO 9001 · ISO 14001 · HACCP',
    description:
      '식음료 OEM/ODM 전문기업 (주)주스템에서 3단계 초음파 세척부터 포장 설비까지 철저히 관리하며 식품안전·포장재안전검사를 완료했습니다.',
    image: processOemImg,
    imageAlt: '1차 이송세척부터 포장설비까지 6단계 위생 제조 공정',
  },
];

export interface NutritionRow {
  nutrient: string;
  amount: string;
  note: string;
}

export const NUTRITION_FACTS: NutritionRow[] = [
  { nutrient: '열량', amount: '32 kcal', note: '가볍고 부담 없는 데일리 루틴' },
  { nutrient: '탄수화물', amount: '7.1 g', note: '식약처 DB 기준' },
  { nutrient: '당류', amount: '7.0 g', note: '원물 본연의 자연 유래 당' },
  { nutrient: '단백질', amount: '0.7 g', note: '식물성 원물 유래' },
  { nutrient: '지방', amount: '0.1 g', note: '저지방 설계' },
  { nutrient: '나트륨', amount: '14 mg', note: '부담 없는 저나트륨' },
];

export type ShowcaseCategory = 'all' | 'product' | 'wellness';

export interface ShowcaseCardItem {
  id: string;
  category: 'product' | 'wellness';
  categoryLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  highlights: string[];
  accentColor: string;
  image: string;
  imageAlt: string;
  actionType: 'store' | 'nutrition' | 'contact';
  actionLabel: string;
}

export const SHOWCASE_ITEMS: ShowcaseCardItem[] = [
  {
    id: 'gift-15',
    category: 'product',
    categoryLabel: 'ABC주스 라인업',
    title: '15개입 기프트 세트',
    subtitle: '100mL × 5PACK × 3EA (한정 800박스)',
    meta: '선물 추천 · 2단 하드박스',
    description:
      '열었을 때 좋고, 마셨을 때 또 좋은 프리미엄 선물 패키지입니다. 포레스트 그린 명화 2단 박스 안에 보태니컬 5포입 단상자 3세트가 정갈하게 담겨 있습니다.',
    highlights: ['부모님·감사한 분·거래처·집들이 선물 추천', '100mL 스파우트 파우치 15포 (실온 보관)', '올해의 의성 사과로 준비한 800상자 한정 구성'],
    accentColor: '#265C43',
    image: giftBoxOpen15Img,
    imageAlt: '팜투라이프 ABC주스 15개입 2단 선물세트',
    actionType: 'store',
    actionLabel: '스마트스토어에서 보기',
  },
  {
    id: 'routine-30',
    category: 'product',
    categoryLabel: 'ABC주스 라인업',
    title: '30개입 1개월 루틴 세트',
    subtitle: 'MONTHLY WELLNESS ROUTINE · 30 PACKS',
    meta: '베스트 실속 구성 · 매일 한 포',
    description:
      '매일 아침 꾸준한 건강 습관을 위한 1개월 실속 구성입니다. 실온 보관이 가능해 집·사무실·학교 어디서나 간편하게 하루 한 포를 챙길 수 있습니다.',
    highlights: ['30일 꾸준한 아침 모닝 루틴', '100mL당 32 kcal, 정제수·설탕 5-ZERO', '아이부터 어른까지 온 가족 데일리 주스'],
    accentColor: '#7D1E32',
    image: giftFlatlayImg,
    imageAlt: '팜투라이프 ABC주스 리뉴얼 파우치와 패키지 구성',
    actionType: 'store',
    actionLabel: '스마트스토어에서 구매',
  },
  {
    id: 'pouch-single',
    category: 'product',
    categoryLabel: 'ABC주스 라인업',
    title: '리뉴얼 100mL 스파우트 파우치',
    subtitle: 'REAL ABC JUICE · HACCP 인증',
    meta: '32 kcal / 100mL · 실온 보관',
    description:
      '1차 생산 12,000포 완판 이후 고객 성원에 힘입어 새롭게 리뉴얼한 100mL 파우치입니다. 사과 50%·당근 30%·비트 20% 과즙 100% 원액을 한 손에 가볍게 담았습니다.',
    highlights: ['한 포에 의성 사과 약 1/2개 분량', '품목보고번호 202508792057 · HACCP 인증', '식약처 DB 기준 투명한 영양성분 공개'],
    accentColor: '#C6332D',
    image: pouchRenewalImg,
    imageAlt: '팜투라이프 리뉴얼 100mL 스파우트 파우치 단품',
    actionType: 'nutrition',
    actionLabel: '영양성분표 자세히 보기',
  },
  {
    id: 'local-coexistence',
    category: 'wellness',
    categoryLabel: '부스트앤밸런스 활동',
    title: '의성 로컬 농가 상생 & 오프라인 팝업',
    subtitle: 'LOCAL CO-EXISTENCE',
    meta: '경북 의성 · 농가 직접 협력',
    description:
      '의성의 농업인·예술인·청년 창업가들과 연대하며 의성 벚꽃 축제 팝업, 어린이날 행사, 산수유꽃맞이 행사 등 현장에서 소비자와 직접 만나 로컬 농산물의 가치를 전합니다.',
    highlights: ['경북 의성 농가 직접 협력 수매', '지역 축제 팝업·현장 시음 소통 활동', '지속 가능한 로컬 푸드 가치 창출'],
    accentColor: '#265C43',
    image: heroGiftTableImg,
    imageAlt: '의성의 자연을 담은 팜투라이프 브랜드 쇼케이스',
    actionType: 'contact',
    actionLabel: '로컬 협업 문의하기',
  },
  {
    id: 'wellness-program',
    category: 'wellness',
    categoryLabel: '부스트앤밸런스 활동',
    title: '맞춤형 웰니스·운동 프로그램',
    subtitle: 'AUTHENTIC WELLNESS',
    meta: 'Boost & Balance · 지역민 프로그램',
    description:
      '몸의 활력(Boost)과 일상의 균형(Balance)을 함께 돌볼 수 있도록 지역민을 위한 맞춤형 웰니스·운동 클래스를 기획하고 운영합니다.',
    highlights: ['지역민 맞춤형 웰니스·운동 콘텐츠', '이너뷰티 푸드와 신체 활력의 결합', '건강한 의성 라이프스타일 확산'],
    accentColor: '#E06D1F',
    image: orchardFreshJuiceImg,
    imageAlt: '신선한 의성 사과, 당근, 비트와 웰니스 주스',
    actionType: 'contact',
    actionLabel: '프로그램 문의하기',
  },
  {
    id: 'uiseong-community',
    category: 'wellness',
    categoryLabel: '부스트앤밸런스 활동',
    title: "청년 공동체 '의성만의'",
    subtitle: 'COMMUNITY IMPACT',
    meta: '청년 여성기업 · 연대와 성장',
    description:
      '“의성은 잠시 머무는 곳이 아닌, 함께 살아갈 곳.” 혼자 버티는 창업이 아닌, 지역 청년 및 주민과 함께 연대하고 성장하는 문화를 만들어갑니다.',
    highlights: ['2022년 의성 정착 청년 여성기업 출발', "지역 청년 공동체 '의성만의' 활동", '기업·단체 대량 선물 및 로컬 상생 제휴'],
    accentColor: '#7D1E32',
    image: giftMomentsImg,
    imageAlt: '부모님, 감사한 분, 거래처, 집들이에 마음을 전하는 선물 순간',
    actionType: 'contact',
    actionLabel: '커뮤니티·단체 문의',
  },
];

export const TARGET_AUDIENCE = [
  {
    number: '01',
    title: '가벼운 모닝 루틴을 찾는 분',
    detail: '아침마다 몸이 무겁고 부담 없는 첫 한 잔으로 하루를 깨우고 싶을 때',
  },
  {
    number: '02',
    title: '아이 건강 간식을 고민하는 부모님',
    detail: '정제수·설탕·향료·색소·보존료 없는 안전한 과채 주스를 먹이고 싶을 때',
  },
  {
    number: '03',
    title: '과채 섭취가 부족한 직장인·학생',
    detail: '냉장 보관 걱정 없이 가방과 책상 위에서 간편하게 영양을 챙길 때',
  },
  {
    number: '04',
    title: '마음을 전할 품격 있는 선물이 필요할 때',
    detail: '부모님, 감사한 분, 거래처, 집들이에 열었을 때도 마셨을 때도 좋은 선물을 찾을 때',
  },
];

export const ENJOY_GUIDES = [
  {
    tag: '아침 공복 · 1분 루틴',
    title: '차갑게 즐기는 모닝 ABC 한 잔',
    description: '섭취 전 냉장 보관하거나 얼음을 곁들이면 의성 사과의 상큼하고 깔끔한 목넘김이 살아납니다.',
    image: nfcSunlitGlassImg,
    imageAlt: '햇살 아래 차갑게 준비된 팜투라이프 ABC주스',
  },
  {
    tag: '온 가족 · 안심 간식',
    title: '아이도 좋아하는 부드러운 자연 단맛',
    description: '사과 50%·당근 30%·비트 20% 황금 비율로 비트 특유의 흙내음을 줄여 온 가족이 맛있게 마십니다.',
    image: orchardFreshJuiceImg,
    imageAlt: '의성 사과와 당근, 비트로 만든 건강한 ABC주스',
  },
  {
    tag: '기프트 · 소중한 순간',
    title: '열었을 때 좋고, 마셨을 때 또 좋은 선물',
    description: '명화 감성의 2단 포레스트 그린 패키지로 부모님, 감사한 분, 거래처, 집들이 선물에 품격을 더합니다.',
    image: giftFlatlayImg,
    imageAlt: '팜투라이프 선물박스와 보태니컬 5포입 패키지',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Q1. 아이가 먹어도 괜찮을까요?',
    answer:
      '네, 의성 사과와 당근, 비트 원물 그대로를 담은 과즙 100% 과채주스로 정제수·설탕·향료·색소·보존료를 전혀 넣지 않아 아이부터 어른까지 온 가족이 안심하고 즐길 수 있습니다.',
  },
  {
    question: 'Q2. 보관은 어떻게 해야 하나요?',
    answer:
      '직사광선을 피해 서늘한 곳에 실온 보관이 가능합니다. 차갑게 드시면 더욱 맛있으므로 섭취 전 냉장 보관하시거나 얼음을 곁들여 드시는 것을 추천합니다.',
  },
  {
    question: 'Q3. 비트 특유의 흙내음이 나지 않나요?',
    answer:
      '달콤한 의성 사과(50%)와 제주 당근(30%), 레드비트(20%)를 최적의 비율로 배합하여, 비트 특유의 흙내음을 줄이고 누구나 맛있게 마실 수 있는 깔끔하고 부드러운 맛을 구현했습니다.',
  },
];
