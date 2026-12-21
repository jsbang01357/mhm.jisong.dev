# mhm.jisong.dev 배포 메모

## 배포 구조

- 저장소: `https://github.com/jsbang01357/mhm.jisong.dev` (`main`)
- Cloudflare Pages 프로젝트: `mhm-jisong-dev` (Git 연결 없음, Wrangler로 수동 업로드)
- 커스텀 도메인: `mhm.jisong.dev`
- 이전 주소 `mhm.medicalframe.ai`(Pages 프로젝트 `mhm-medicalframe-ai`)는 2026-12-21 폐기
- Canonical book source: `book/`

공개 파일만 올린다. `book/`은 업로드하지 않는다. `downloads/MHMbook.pdf`(약 24.4MiB)는 Pages 파일 한도 25MiB에 가깝다. PDF를 다시 빌드하면 크기를 먼저 확인한다.

```bash
rm -rf tmp/pages-dist && mkdir -p tmp/pages-dist
cp -R index.html styles.css LICENSE .nojekyll assets downloads tmp/pages-dist/
wrangler pages deploy tmp/pages-dist --project-name mhm-jisong-dev --branch main
curl -I https://mhm.jisong.dev/
```

## 현재 산출물

- `index.html`: 공개 웹사이트
- `styles.css`: 스타일
- `assets/cover/book-cover.png`: 책 표지 및 웹 히어로 이미지
- `assets/cover/cover-art.png`: 표지 배경 원본
- `assets/hero-workflow.png`: 초기 HyperFrame 히어로 콘셉트 이미지
- `assets/illustrations/part-01.png`-`part-09.png`: 부별 삽화 9장
- `downloads/MHMbook.pdf`: PDF 초안
- `downloads/mhmbook-draft.md`: Markdown 원고 초안
- `downloads/hyperframe-strategy.md`: 공개용 HyperFrame 전략 요약
- `book/`: MHMbook 원천 원고와 빌드 파이프라인
- `LICENSE`: MIT License
- `.nojekyll`: 정적 파일 보호용

## 배포 전 확인

배포 전에 다음을 확인한다.

- PDF 파일이 최신 합본에서 생성되었는가
- `downloads/MHMbook.pdf`와 `book/output/pdf/MHMbook.pdf`가 같은 파일인가
- `downloads/mhmbook-draft.md`와 `book/output/mhmbook-draft.md`가 같은 파일인가
- 표지 이미지가 로드되는가
- MIT License 파일이 공개 폴더에 있는가
- 목차가 9부 28장 구조로 보이는가
- 부별 삽화 9장이 모두 로드되는가
- HTML 링크 검사에서 누락이 0개인가
- 데스크톱/모바일 렌더링에서 가로 넘침이 없는가
- 외부 공개 문서에 내부 과격 표현이 남지 않았는가

## 갱신 순서

1. `cd book`
2. `python3 00_management/scripts/build_mhmbook.py`
3. `python3 00_management/scripts/build_mhmbook_pdf.py`
4. `cp output/mhmbook-draft.md ../downloads/mhmbook-draft.md`
5. `cp output/pdf/MHMbook.pdf ../downloads/MHMbook.pdf`
6. `assets/cover/` 변경분이 있으면 `../assets/cover/`와 동기화한다.
7. `assets/illustrations/` 변경분이 있으면 `../assets/illustrations/`와 동기화한다.
8. 웹사이트 링크, 표지/삽화 로딩, 데스크톱/모바일 렌더링을 확인한다.
