import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SHOWCASE_ITEMS,
  STORE_URL,
  type ShowcaseCardItem,
  type ShowcaseCategory,
} from '../data/brandData';
import { SafeImage } from './SafeImage';

interface LineupShowcaseSectionProps {
  onSelectItem: (item: ShowcaseCardItem) => void;
}

const FILTER_OPTIONS: { value: ShowcaseCategory; label: string }[] = [
  { value: 'all', label: '전체 보기' },
  { value: 'product', label: 'ABC주스 라인업' },
  { value: 'wellness', label: '부스트앤밸런스 활동' },
];

export function LineupShowcaseSection({ onSelectItem }: LineupShowcaseSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('all');

  const filteredItems =
    activeCategory === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="lineup" className="bg-[#FAF7F2] border-t border-[#E5DDD0] text-[#3A251B]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              LINEUP &amp; PORTFOLIO
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-[#3A251B] leading-tight">
              제품 구성과 웰니스 활동
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#5D4D42]">
              15개입 선물세트와 30개입 루틴 구성, 그리고 의성에서 이어가는 부스트앤밸런스의 활동입니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="쇼케이스 카테고리 필터"
              className="inline-flex items-center p-1 rounded-lg bg-[#F2ECE1] border border-[#E5DDD0]"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeCategory === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(opt.value)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#3A251B] shadow-sm'
                        : 'text-[#5D4D42] hover:text-[#3A251B]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors whitespace-nowrap shrink-0"
            >
              <span>스마트스토어 전체보기</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clean 3-Column Botanical Product & Activity Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="group text-left flex flex-col bg-white rounded-xl overflow-hidden border border-[#E5DDD0] hover:border-[#265C43]/50 transition-all duration-150 hover:-translate-y-1"
            >
              {/* Uniform 4:3 Photography Frame */}
              <div className="w-full aspect-[4/3] overflow-hidden bg-[#F2ECE1]">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  className={`w-full h-full transition-transform duration-200 group-hover:scale-[1.03] ${
                    item.id === 'pouch-single' ? 'object-contain p-4 bg-white' : 'object-cover'
                  }`}
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#85756A]">
                    <span style={{ color: item.accentColor }} className="font-semibold">
                      {item.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.meta}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#3A251B] group-hover:text-[#265C43] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-[#85756A]">{item.subtitle}</p>
                  <p className="mt-3 text-sm text-[#5D4D42] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EFE8DC] flex items-center justify-between text-xs font-semibold text-[#3A251B]">
                  <span>자세히 보기</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7D1E32] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
