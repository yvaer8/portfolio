import { useEffect } from 'react';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { COMPANY_INFO, NUTRITION_FACTS, STORE_URL, type ShowcaseCardItem } from '../data/brandData';
import { SafeImage } from './SafeImage';

interface NutritionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NutritionModal({ isOpen, onClose }: NutritionModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="nutrition-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1C1A]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAF7F2] text-[#3A251B] rounded-xl border border-[#E5DDD0] shadow-xl p-6 md:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] text-[#265C43]">
              NUTRITION FACTS · 식약처 식품영양성분DB 기준
            </p>
            <h2 id="nutrition-modal-title" className="mt-1 text-xl md:text-2xl font-bold text-[#3A251B]">
              팜투라이프 ABC주스 영양성분표
            </h2>
            <p className="mt-1 text-xs text-[#5D4D42]">
              식품유형: 과·채주스 · 내용량: 100mL · 품목보고번호 {COMPANY_INFO.reportNumber}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="영양성분표 닫기"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#5D4D42] hover:text-[#3A251B] hover:bg-[#F2ECE1] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Raw Ingredients Highlight */}
        <div className="mt-4 p-4 rounded-lg bg-white border border-[#E5DDD0] text-xs md:text-sm text-[#5D4D42] leading-relaxed">
          <p className="font-semibold text-[#3A251B]">원재료명 및 함량 (과즙 100%)</p>
          <p className="mt-1">
            사과 50%(국산 · 의성 사과 NFC 착즙), 당근농축액 30%(국산 · 제주 당근), 레드비트 농축액 20%
          </p>
        </div>

        {/* Nutrition Table with Tabular Numerals */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DFD5C5] text-xs text-[#85756A]">
                <th className="py-2.5 font-semibold">영양성분</th>
                <th className="py-2.5 font-semibold text-right">함량 (100mL)</th>
                <th className="py-2.5 pl-4 font-semibold">비고</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE8DC] text-sm">
              {NUTRITION_FACTS.map((row) => (
                <tr key={row.nutrient}>
                  <td className="py-3 font-semibold text-[#3A251B]">{row.nutrient}</td>
                  <td className="py-3 text-right font-mono tabular-nums font-bold text-[#7D1E32]">
                    {row.amount}
                  </td>
                  <td className="py-3 pl-4 text-xs md:text-sm text-[#5D4D42]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#5D4D42]">직사광선을 피한 서늘한 곳 실온 보관 · 제조원 (주)주스템</p>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors whitespace-nowrap shrink-0"
          >
            <span>스마트스토어 구매하기</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

interface ItemDetailModalProps {
  item: ShowcaseCardItem | null;
  onClose: () => void;
  onOpenNutrition: () => void;
}

export function ItemDetailModal({ item, onClose, onOpenNutrition }: ItemDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handlePrimaryAction = () => {
    if (item.actionType === 'nutrition') {
      onClose();
      onOpenNutrition();
    } else if (item.actionType === 'contact') {
      onClose();
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1C1A]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF7F2] text-[#3A251B] rounded-xl border border-[#E5DDD0] shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full bg-[#F2ECE1]">
          <SafeImage
            src={item.image}
            alt={item.imageAlt}
            className={`w-full h-full ${
              item.id === 'pouch-single' ? 'object-contain p-4 bg-white' : 'object-cover'
            }`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="상세 창 닫기"
            className="absolute top-3 right-3 w-10 h-10 rounded-md bg-white/90 text-[#3A251B] hover:text-[#265C43] inline-flex items-center justify-center shadow-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-7">
          <div className="flex items-center gap-2 text-xs text-[#85756A]">
            <span style={{ color: item.accentColor }} className="font-semibold">
              {item.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.meta}</span>
          </div>
          <h2 id="item-detail-title" className="mt-1.5 text-2xl font-bold text-[#3A251B]">
            {item.title}
          </h2>
          <p className="mt-3 text-sm text-[#5D4D42] leading-relaxed">{item.description}</p>

          <ul className="mt-5 space-y-2 border-t border-[#E5DDD0] pt-4">
            {item.highlights.map((hl) => (
              <li key={hl} className="flex items-center gap-2.5 text-sm text-[#3A251B]">
                <Check className="w-4 h-4 text-[#265C43] shrink-0" aria-hidden="true" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-[#5D4D42] hover:text-[#3A251B] transition-colors"
            >
              닫기
            </button>
            {item.actionType === 'store' ? (
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{item.actionLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-md bg-[#265C43] text-[#FAF7F2] hover:bg-[#7D1E32] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{item.actionLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
