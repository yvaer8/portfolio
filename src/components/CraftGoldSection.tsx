import { PROOF_HIGHLIGHTS } from '../data/brandData';
import { SafeImage } from './SafeImage';

export function CraftGoldSection() {
  return (
    <section className="bg-[#ECF2EC] border-t border-[#DAE4DA] text-[#3A251B]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              CRAFT &amp; TRUST · 자연을 담는 정직한 과정
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-[#3A251B] leading-tight">
              온 가족이 안심하고 마시는
              <br />
              투명한 웰니스 기준
            </h2>
          </div>
          <p className="text-sm text-[#5D4D42] max-w-sm leading-relaxed">
            원물 선별부터 3단계 세척, 안전한 포장 설비, 그리고 고객의 재구매로 입증된 팜투라이프의 약속입니다.
          </p>
        </div>

        {/* 3 Balanced Trust & Process Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {PROOF_HIGHLIGHTS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col bg-white rounded-xl overflow-hidden border border-[#DAE4DA]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF7F2]">
                <SafeImage
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold text-[#265C43]">{card.kicker}</p>
                <h3 className="mt-1.5 text-lg font-bold text-[#3A251B] leading-snug">{card.title}</h3>
                <p className="mt-1 text-xs font-mono tabular-nums font-semibold text-[#7D1E32]">
                  {card.metric}
                </p>
                <p className="mt-3 text-sm text-[#5D4D42] leading-relaxed">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
