import { BRAND_IMAGES, CORE_VALUES } from '../data/brandData';
import { SafeImage } from './SafeImage';

export function AboutCrimsonSection() {
  return (
    <section id="about" className="bg-[#F2ECE1] border-t border-[#E5DDD0] text-[#3A251B]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Top Editorial Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              ABOUT US &amp; BRAND STORY · 부스트앤밸런스
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-[#3A251B] leading-tight">
              지역과 사람이 함께 건강해지는
              <br />
              웰니스 기업, 부스트앤밸런스
            </h2>

            <div className="mt-6 space-y-4 text-sm md:text-[15px] text-[#5D4D42] leading-relaxed">
              <p>
                <strong className="font-semibold text-[#3A251B]">부스트앤밸런스(Boost &amp; Balance)</strong>는 2022년
                경북 의성군에서 출발한 청년 여성기업입니다. 서울에서 모델로 활동하던 백보영 대표가 의성의 평온한
                자연환경과 가능성에 반해 정착하면서,{' '}
                <strong className="font-semibold text-[#7D1E32]">
                  “의성은 잠시 머무는 곳이 아닌, 함께 살아갈 곳”
                </strong>
                이라는 믿음으로 시작되었습니다.
              </p>
              <p>
                우리는 단순한 제품 제조를 넘어 의성의 농업인·예술인·청년 창업가들과 연대하여 지역 상생 모델을
                만들어갑니다. 지역 농산물의 가치를 높이는{' '}
                <strong className="font-semibold text-[#3A251B]">이너뷰티 푸드 브랜드 ‘팜투라이프’</strong>는 물론,
                지역민을 위한 <strong className="font-semibold text-[#3A251B]">맞춤형 웰니스·운동 프로그램</strong>과{' '}
                <strong className="font-semibold text-[#3A251B]">청년 공동체 ‘의성만의’</strong> 활동을 통해 지속
                가능한 로컬 웰니스 생태계를 확장하고 있습니다.
              </p>
            </div>

            <div className="mt-7 p-5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
              <p className="font-editorial text-lg font-semibold text-[#265C43]">
                “자연에서 식탁까지, 가장 정직한 웰니스 푸드”
              </p>
              <p className="mt-1.5 text-xs md:text-sm text-[#5D4D42] leading-relaxed">
                바쁜 일상 속에서 나와 우리 가족이 매일 마시는 한 잔만큼은 타협하지 않아야 한다는 철학으로, 의성 땅에서
                정성껏 자란 신선한 원물을 가장 자연에 가까운 형태로 전합니다.
              </p>
            </div>
          </div>

          {/* Right Sunlit Authentic Brand Photography */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#FAF7F2]">
              <SafeImage
                src={BRAND_IMAGES.nfcSunlitGlass}
                alt="햇살이 비치는 창가 테이블 위 팜투라이프 선물박스와 ABC주스 파우치, 유리잔"
                className="w-full h-full min-h-[340px] object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Bottom 3 Core Values — Spacious Hairline Editorial Columns */}
        <div className="mt-16 pt-12 border-t border-[#DFD5C5] grid grid-cols-1 md:grid-cols-3 gap-8">
          {CORE_VALUES.map((val) => (
            <div key={val.index} className="flex flex-col">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#265C43]">
                  {val.index}
                </span>
                <span className="font-editorial text-base font-semibold text-[#85756A]">
                  {val.titleEn}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-[#3A251B]">{val.titleKo}</h3>
              <p className="mt-2 text-sm text-[#5D4D42] leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
