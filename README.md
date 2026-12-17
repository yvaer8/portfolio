# 부스트앤밸런스(Boost & Balance) & 팜투라이프(Farm to Life) 공식 웹사이트

의성 사과 본연의 맛과 영양을 담은 **NFC 착즙 ABC주스** 브랜드 **팜투라이프(Farm to Life)**와 로컬 웰니스 기업 **부스트앤밸런스(Boost & Balance)**의 공식 웹사이트입니다.

## 주요 기술 스택
- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Lucide Icons

## 콘텐츠 수정 가이드
모든 브랜드 카피, 제품 구성, 영양성분표, FAQ, 연락처(이메일·고객센터 전화번호)는 `src/data/brandData.ts` 파일에 정리되어 있습니다. 운영 정보 업데이트 시 해당 파일만 수정하면 전체 페이지에 자동 반영됩니다.

## 로컬 실행 및 빌드
```bash
npm install
npm run dev
npm run build
```

## Vercel 배포 (GitHub 연동)
1. 이 저장소를 GitHub에 푸시합니다.
2. [Vercel](https://vercel.com)에서 해당 GitHub 저장소를 Import합니다.
3. 별도 환경변수 없이 기본 설정(`vercel.json` 자동 인식, `npm run build` → `dist`)으로 즉시 배포됩니다.
