import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ENJOY_GUIDES, FAQ_ITEMS } from '../data/brandData';
import { SafeImage } from './SafeImage';

export function CobaltFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-[#F2ECE1] border-t border-[#E5DDD0] text-[#3A251B]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Top Half: Enjoy Guide */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              DAILY WELLNESS GUIDE
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-[#3A251B] leading-tight">
              일상 속에서 더 맛있게 즐기는 방법
            </h2>
          </div>
          <p className="text-sm text-[#5D4D42] max-w-sm leading-relaxed">
            실온 보관의 간편함과 차갑게 즐길 때의 상큼함까지, 팜투라이프 ABC주스를 가장 맛있게 즐겨보세요.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {ENJOY_GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="flex flex-col bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#E5DDD0]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                <SafeImage
                  src={guide.image}
                  alt={guide.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-[#7D1E32]">{guide.tag}</p>
                <h3 className="mt-1.5 text-base md:text-lg font-bold text-[#3A251B]">{guide.title}</h3>
                <p className="mt-2 text-sm text-[#5D4D42] leading-relaxed">{guide.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Half: Serene Interactive FAQ Accordion */}
        <div className="mt-20 pt-16 border-t border-[#DFD5C5] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h3 className="mt-2 text-2xl md:text-3xl font-bold text-[#3A251B] leading-tight">
              자주 묻는 질문
            </h3>
            <p className="mt-3 text-sm text-[#5D4D42] leading-relaxed">
              아이 섭취 가능 여부, 실온 보관 방법, 비트 특유의 맛 등 구매 전 궁금한 점을 투명하게 안내합니다.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DFD5C5] border-t border-b border-[#DFD5C5]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-[#265C43] transition-colors"
                  >
                    <span className="text-base md:text-lg font-semibold text-[#3A251B]">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#265C43]' : 'text-[#85756A]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm md:text-[15px] text-[#5D4D42] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
