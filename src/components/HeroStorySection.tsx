import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, FileText } from 'lucide-react';
import {
  BRAND_IMAGES,
  FIVE_ZERO_PROMISES,
  HERO_METRICS,
  INGREDIENTS,
  STORE_URL,
  type IngredientItem,
} from '../data/brandData';
import { SafeImage } from './SafeImage';

interface HeroStorySectionProps {
  onOpenNutrition: () => void;
}

export function HeroStorySection({ onOpenNutrition }: HeroStorySectionProps) {
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientItem>(INGREDIENTS[0]);

  return (
    <div id="top">
      {/* 1. SUNLIT SPLIT BOTANICAL HERO (#FAF7F2) */}
      <section className="bg-[#FAF7F2] text-[#3A251B]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
                부스트앤밸런스 · 팜투라이프 (Farm to Life)
              </p>
              <h1 className="mt-4 text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold text-[#3A251B] leading-[1.2] tracking-tight">
                농장의 신선함을
                <br />
                당신의 일상으로,
                <span className="block font-editorial font-semibold text-[#7D1E32] text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.08] mt-1">
                  Farm to Life
                </span>
              </h1>
              <p className="mt-5 text-base md:text-[17px] font-medium text-[#3A251B]/90 leading-relaxed">
                좋은 것을 선물하는 가장 아름다운 방법 — 의성의 건강한 자연과 청년의 진심이 만나 탄생한 프리미엄
                웰니스 라이프
              </p>
              <p className="mt-3 text-sm md:text-[15px] text-[#5D4D42] leading-relaxed max-w-xl">
                의성 사과 본연의 맛과 영양을 그대로 담은{' '}
                <strong className="font-semibold text-[#3A251B]">NFC 착즙 ABC주스</strong>부터 지역과 함께 숨 쉬는
                웰니스 콘텐츠까지, <strong className="font-semibold text-[#3A251B]">부스트앤밸런스</strong>가 당신의
                건강한 밸런스를 채웁니다.
              </p>

              {/* Balanced CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>스마트스토어 구매하기</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#ingredients"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md border border-[#3A251B]/25 text-[#3A251B] hover:border-[#265C43] hover:text-[#265C43] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>제품 자세히 보기</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5DDD0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5D4D42]">
                <span>과즙 100% 과·채주스</span>
                <span aria-hidden="true">·</span>
                <span>100mL 스파우트 파우치</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenNutrition}
                  className="inline-flex items-center gap-1 font-semibold text-[#265C43] hover:text-[#7D1E32] underline underline-offset-4 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>영양성분표 보기</span>
                </button>
              </div>
            </div>

            {/* Right Real SmartStore Product Hero Photograph */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#F2ECE1]">
                <SafeImage
                  src={BRAND_IMAGES.heroGiftTable}
                  alt="햇살 아래 놓인 팜투라이프 포레스트 그린 선물박스와 보태니컬 5포입 단상자, 100mL ABC주스 파우치"
                  className="w-full h-full min-h-[320px] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Editorial Proof Strip Below Hero Split */}
          <div className="mt-12 pt-8 border-t border-[#E5DDD0] grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="text-xs font-medium text-[#85756A]">{metric.label}</span>
                <span className="mt-1.5 font-mono tabular-nums text-xl md:text-2xl font-bold text-[#3A251B]">
                  {metric.value}
                </span>
                <span className="mt-1 text-xs text-[#5D4D42]">{metric.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. GOLDEN RATIO A·B·C & 100% NFC SECTION (#FFFFFF) */}
      <section id="ingredients" className="bg-white border-t border-[#E5DDD0] text-[#3A251B]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              FLAGSHIP PRODUCT · 팜투라이프 의성 사과 NFC 착즙 ABC주스
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-[#3A251B] leading-tight">
              좋은 원료는 아끼지 않았습니다.
              <br />
              물 한 방울 없는 과즙 100% 황금 배합
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#5D4D42] leading-relaxed">
              100mL 한 포에 의성 사과 약 1/2개 분량을 담아 사과 50% · 제주 당근 30% · 국내산 비트 20%의 균형을
              완성했습니다. 각 원물을 눌러 영양 특징을 확인해 보세요.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Real SmartStore Pouch & 50:30:20 Cross-Section Visual */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-4 flex flex-col items-center justify-center">
                <div className="w-full aspect-[4/5] overflow-hidden rounded-lg bg-white flex items-center justify-center p-2">
                  <SafeImage
                    src={BRAND_IMAGES.pouchRenewal}
                    alt="팜투라이프 리뉴얼 100mL 스파우트 파우치"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#3A251B]">리뉴얼 100mL 파우치</p>
                <p className="text-[11px] text-[#85756A]">HACCP 인증 · 실온 보관</p>
              </div>

              <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-4 flex flex-col items-center justify-center">
                <div className="w-full aspect-[4/5] overflow-hidden rounded-lg bg-white flex items-center justify-center p-2">
                  <SafeImage
                    src={BRAND_IMAGES.abcRatioPouch}
                    alt="사과 50%, 제주 당근 30%, 국내산 비트 20% 배합 비주얼"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#3A251B]">과채 함량 100%</p>
                <p className="text-[11px] font-mono tabular-nums text-[#85756A]">50% : 30% : 20%</p>
              </div>
            </div>

            {/* Right Interactive Ingredient Tabs + 5-ZERO & NFC Details */}
            <div className="lg:col-span-7 flex flex-col">
              {/* Interactive Ratio Tabs */}
              <div
                role="tablist"
                aria-label="ABC주스 핵심 원물 3종"
                className="grid grid-cols-3 gap-3"
              >
                {INGREDIENTS.map((item) => {
                  const isActive = selectedIngredient.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedIngredient(item)}
                      className={`text-left p-4 rounded-lg border transition-all duration-150 ${
                        isActive
                          ? 'bg-[#FAF7F2] border-[#3A251B] shadow-sm'
                          : 'bg-white border-[#E5DDD0] hover:border-[#3A251B]/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          style={{ color: item.accentHex }}
                          className="font-editorial text-xl font-bold"
                        >
                          {item.letter}
                        </span>
                        <span
                          style={{ color: item.accentHex }}
                          className="font-mono tabular-nums text-lg font-bold"
                        >
                          {item.ratio}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#3A251B] truncate">{item.koreanName}</p>
                      <p className="text-[11px] text-[#85756A] truncate">{item.englishName}</p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Ingredient Detail Card */}
              <div
                role="tabpanel"
                className="mt-5 p-6 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D4D42]">
                  <span>{selectedIngredient.origin}</span>
                  <span style={{ color: selectedIngredient.accentHex }} className="font-semibold">
                    {selectedIngredient.keyNutrients}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#3A251B]">
                  {selectedIngredient.letter}. {selectedIngredient.koreanName}{' '}
                  <span className="font-mono tabular-nums text-base text-[#5D4D42] ml-1">
                    ({selectedIngredient.ratio})
                  </span>
                </h3>
                <p className="mt-2.5 text-sm md:text-[15px] text-[#5D4D42] leading-relaxed">
                  {selectedIngredient.description}
                </p>
              </div>

              {/* 5-ZERO Additive-Free Strip */}
              <div className="mt-6 pt-6 border-t border-[#E5DDD0]">
                <p className="text-xs font-semibold text-[#265C43] mb-3">첨가물 ZERO · 과채 본연의 맛에 집중했습니다</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#3A251B]">
                  {FIVE_ZERO_PROMISES.map((promise) => (
                    <span key={promise} className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#C6332D] shrink-0" aria-hidden="true" />
                      <span>{promise}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* NFC & Room Temp Summary + Nutrition Modal Trigger */}
              <div className="mt-6 pt-6 border-t border-[#E5DDD0] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-[#3A251B]">100% NFC 비농축 사과 착즙</h4>
                  <p className="mt-1.5 text-xs md:text-sm text-[#5D4D42] leading-relaxed">
                    농축액을 다시 희석하는 방식이 아닌 NFC(Not From Concentrate) 착즙 사과로 본연의 향긋한 맛과
                    영양소를 살렸습니다.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#3A251B]">언제 어디서나 간편한 실온 보관</h4>
                  <p className="mt-1.5 text-xs md:text-sm text-[#5D4D42] leading-relaxed">
                    냉장고 자리 차지 없이 집·사무실·학교·운동 후 언제나 챙길 수 있으며, 차갑게 드시면 더욱 맛있습니다.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenNutrition}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-md border border-[#3A251B]/30 text-[#3A251B] hover:bg-[#265C43] hover:text-white hover:border-[#265C43] transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>식약처 DB 기준 영양성분표 &amp; 원재료 보기</span>
                </button>
                <span className="text-xs text-[#85756A] font-mono tabular-nums">
                  100mL 기준 · 32 kcal · 자연 유래 당 7.0g
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
