import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRAND_IMAGES, COMPANY_INFO, NAV_LINKS, STORE_URL } from '../data/brandData';
import { SafeImage } from './SafeImage';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactFooterSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: '제품·대량 선물 문의',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = '성함 또는 기관명을 입력해 주세요.';
    if (!form.email.trim()) {
      next.email = '회신받으실 이메일 주소를 입력해 주세요.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = '올바른 이메일 형식을 입력해 주세요.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      next.message = '문의 내용을 5자 이상 입력해 주세요.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      topic: '제품·대량 선물 문의',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div id="contact">
      {/* Calm Split Inquiry & Official Store Section */}
      <section className="bg-[#FAF7F2] border-t border-[#E5DDD0] text-[#3A251B]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Minimalist Validated Inquiry Form */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
              CONTACT · 부스트앤밸런스
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#3A251B] leading-tight">
              제품·대량 선물 및
              <br />
              로컬 협업 문의
            </h2>
            <p className="mt-3 text-sm text-[#5D4D42] max-w-md leading-relaxed">
              기업·단체 명절 선물, 지역 상생 협업, 맞춤형 웰니스·운동 프로그램 문의 모두 정성껏 답변드립니다.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-8 p-6 rounded-xl bg-[#ECF2EC] border border-[#265C43]/30 max-w-md"
              >
                <div className="flex items-center gap-2.5 text-[#265C43]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-base font-bold">문의가 정상적으로 접수되었습니다.</p>
                </div>
                <p className="mt-2 text-sm text-[#3A251B]/85 leading-relaxed">
                  {form.name}님({form.email})의 [{form.topic}] 내용을 확인했습니다. 영업일 기준 빠르게 회신드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 px-4 py-2 text-xs font-semibold rounded-md bg-[#265C43] text-white hover:bg-[#7D1E32] transition-colors"
                >
                  추가 문의 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4 max-w-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-semibold text-[#3A251B] mb-1.5">
                      성함 / 소속
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="홍길동"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white text-[#3A251B] placeholder:text-[#85756A]/70 border border-[#DFD5C5] focus:border-[#265C43] focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 text-xs font-medium text-[#C6332D]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="inquiry-email" className="block text-xs font-semibold text-[#3A251B] mb-1.5">
                      이메일
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white text-[#3A251B] placeholder:text-[#85756A]/70 border border-[#DFD5C5] focus:border-[#265C43] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs font-medium text-[#C6332D]">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-topic" className="block text-xs font-semibold text-[#3A251B] mb-1.5">
                    문의 유형
                  </label>
                  <select
                    id="inquiry-topic"
                    value={form.topic}
                    onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white text-[#3A251B] border border-[#DFD5C5] focus:border-[#265C43] focus:outline-none"
                  >
                    <option value="제품·대량 선물 문의">제품·대량 선물 문의</option>
                    <option value="지역 상생·로컬 협업">지역 상생·로컬 협업</option>
                    <option value="맞춤형 웰니스·운동 프로그램">맞춤형 웰니스·운동 프로그램</option>
                    <option value="기타 브랜드 문의">기타 브랜드 문의</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="block text-xs font-semibold text-[#3A251B] mb-1.5">
                    문의 내용
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="문의하실 내용을 편하게 적어주세요."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white text-[#3A251B] placeholder:text-[#85756A]/70 border border-[#DFD5C5] focus:border-[#265C43] focus:outline-none resize-none"
                  />
                  {errors.message && <p className="mt-1 text-xs font-medium text-[#C6332D]">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-md bg-[#265C43] text-[#FAF7F2] hover:bg-[#7D1E32] transition-colors whitespace-nowrap shrink-0"
                >
                  문의 내용 접수하기
                </button>
              </form>
            )}
          </div>

          {/* Right: Official Naver SmartStore Card */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl bg-[#ECF2EC] border border-[#DAE4DA] p-7 md:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#265C43]">
                  OFFICIAL NAVER SMARTSTORE
                </p>
                <h2 className="mt-2 text-2xl md:text-3xl font-bold text-[#3A251B] leading-snug">
                  열었을 때 좋고,
                  <br />
                  마셨을 때 또 좋은 선물
                </h2>
                <p className="mt-3 text-sm text-[#5D4D42] leading-relaxed">
                  올해의 의성 사과로 준비한 15개입 한정 선물세트와 30개입 1개월 루틴 세트를 팜투라이프 공식 네이버
                  스마트스토어에서 만나보세요.
                </p>
                <div className="mt-6">
                  <a
                    href={STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#7D1E32] text-[#FAF7F2] hover:bg-[#265C43] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>네이버 스마트스토어 바로가기</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-8 aspect-[16/10] w-full rounded-lg overflow-hidden border border-[#DAE4DA] bg-white">
                <SafeImage
                  src={BRAND_IMAGES.giftFlatlay}
                  alt="팜투라이프 선물박스, 리뉴얼 파우치 2포, 5포입 보태니컬 단상자, 의성 사과"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Heritage Forest Green Footer (Harmonized with the Farm to Life Gift Box) */}
      <footer className="bg-[#213329] text-[#F2ECE1] pt-16 pb-12">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Brand & Navigation */}
            <div className="md:col-span-5">
              <p className="font-editorial text-3xl font-semibold text-[#FAF7F2]">Farm to Life</p>
              <p className="mt-2 text-xs text-[#F2ECE1]/70">
                농장의 신선함을 당신의 일상으로 · 부스트앤밸런스(Boost &amp; Balance)
              </p>
              <nav aria-label="푸터 메뉴" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#F2ECE1]/85">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F6E5C6] hover:text-white transition-colors"
                >
                  <span>스마트스토어</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </nav>
            </div>

            {/* Verified Company Metadata */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs md:text-sm">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.1em] text-[#F2ECE1]/60">기업 정보</h3>
                <dl className="mt-3 space-y-2 text-[#F2ECE1]/85">
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">회사명</dt>
                    <dd>{COMPANY_INFO.companyName}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">대표자</dt>
                    <dd>{COMPANY_INFO.ceo}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">브랜드</dt>
                    <dd>{COMPANY_INFO.brandName}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">소재지</dt>
                    <dd>{COMPANY_INFO.location}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.1em] text-[#F2ECE1]/60">고객상담 및 제품 정보</h3>
                <dl className="mt-3 space-y-2 text-[#F2ECE1]/85">
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">고객상담실</dt>
                    <dd className="font-mono tabular-nums">{COMPANY_INFO.phone}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">이메일</dt>
                    <dd>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">품목보고번호</dt>
                    <dd className="font-mono tabular-nums">{COMPANY_INFO.reportNumber}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-[#F2ECE1]/55 shrink-0">공식 스토어</dt>
                    <dd>
                      <a
                        href={STORE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-white transition-colors"
                      >
                        네이버 스마트스토어 바로가기
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#F2ECE1]/60">
            <p>{COMPANY_INFO.copyright}</p>
            <p>경상북도 의성군 청년 여성기업 · 로컬 웰니스 브랜드</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
