import { ArrowUpRight } from 'lucide-react';
import { BRAND_IMAGES, STORE_URL, TARGET_AUDIENCE } from '../data/brandData';
import { SafeImage } from './SafeImage';

export function MorningRoutineBand() {
  return (
    <section className="bg-white border-t border-[#E5DDD0] text-[#3A251B]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Real Gifting Moments Photography */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#FAF7F2]">
              <SafeImage
                src={BRAND_IMAGES.giftMoments}
                alt="부모님, 감사한 분, 거래처, 집들이에 전하는 팜투라이프 ABC주스 선물세트"
                className="w-full h-full min-h-[340px] object-cover object-center"
              />
            </div>
          </div>

          {/* Right Recommended Audience & Moments */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              WHO NEEDS THIS · 추천 대상 &amp; 선물의 순간
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-[#3A251B] leading-tight">
              매일의 건강한 습관부터
              <br />
              마음을 전하는 순간까지
            </h2>
            <p className="mt-3 text-sm md:text-[15px] text-[#5D4D42] leading-relaxed">
              바쁜 아침을 깨우는 가벼운 루틴, 아이를 위한 안심 간식, 그리고 소중한 분들께 건네는 품격 있는 선물로
              함께하세요.
            </p>

            <div className="mt-7 divide-y divide-[#E5DDD0] border-t border-b border-[#E5DDD0]">
              {TARGET_AUDIENCE.map((item) => (
                <div key={item.number} className="py-4 flex items-start gap-4">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#7D1E32] pt-1 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-sm md:text-base font-bold text-[#3A251B]">{item.title}</h3>
                    <p className="mt-1 text-xs md:text-sm text-[#5D4D42] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#265C43] text-[#FAF7F2] hover:bg-[#7D1E32] transition-colors whitespace-nowrap shrink-0"
              >
                <span>내 루틴·선물 세트 보기</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
