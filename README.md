# MacroFundamental Research Desk

미국 상장사의 뉴스, 공시, 실적 가이던스, 거시경제 방향, 금리, 정책, 섹터 순환 흐름을 함께 반영해 자동 점수를 재평가하는 리서치 대시보드 MVP입니다.

## 실행

의존성 없이 Python 표준 라이브러리만으로 실행됩니다.

```bash
python3 server.py
```

브라우저에서 `http://localhost:4173`을 열면 됩니다.

## Render 배포

1. GitHub 저장소를 만들고 이 폴더의 파일을 커밋합니다.
2. Render에서 새 Web Service를 생성하고 GitHub 저장소를 연결합니다.
3. 설정은 다음을 사용합니다.
   - Runtime: Python
   - Build command: `true`
   - Start command: `python3 server.py`
   - Plan: Free 또는 Starter
4. 배포 후 Render 기본 URL에서 `/`, `/api/news?type=market`, `/api/indices`, `/api/flows`, `/api/universe`를 확인합니다.

`render.yaml`이 포함되어 있어 Render Blueprint로도 배포할 수 있습니다.

## 구현된 MVP

- 시장 메인 페이지: 주요 경제 보고서, 최신 시장 뉴스, 자금 이동 추정, 섹터 강약 그래프
- 시장 메인 페이지: 공포·탐욕지수, S&P 500, Nasdaq Composite, Dow Jones, VIX, 10년물 금리, QQQ 등 유명 지수 카드
- 종목 상세 페이지: 회사 점수, 외부 환경 점수, 이벤트 타임라인, 종목/관련 뉴스, 재평가 메모
- 내 페이지: 관심 종목을 폴더별로 저장하고 다시 볼 수 있는 저장 목록
- 사이드바: 로고 홈 이동, 검색, 카테고리 필터, 저장 폴더, 종목 점수 배지를 포함한 증권 앱형 탐색 패널
- Nasdaq-100 101개 티커 전체와 `HIMS`, `OSCR`, `SOFI`, `HOOD`, `RKLB`, `RDDT`, `DUOL`, `NET`, `TMDX`, `IONQ` 등 추가 성장주
- 회사 자체 점수: `growth`, `profitability`, `fundamentals`, `guidance`, `companyRisk`
- 외부 환경 점수: `macroRegime`, `rateSensitivity`, `policyImpact`, `sectorMomentum`, `cycleFit`
- 종합 점수 `compositeScore`
- 뉴스/공시 반영 시 회사 점수 변경. 같은 이벤트는 반복 클릭해도 중복 반영되지 않습니다.
- 매크로 이벤트 반영 시 금리 민감도, 정책 영향, 섹터 사이클 점수 변경. 같은 이벤트는 반복 클릭해도 중복 반영되지 않습니다.
- 종목 상세의 `재평가 반영` 버튼 하나로 뉴스/공시 요인과 매크로 요인을 함께 반영합니다.
- 고위험·저수익 성장주는 뉴스/공시 이벤트가 항상 긍정적으로 반영되지 않고 리스크 상승 또는 수익성 하향으로도 반영됩니다.
- 선택한 티커별 최신 뉴스 헤드라인과 관련 섹터·매크로 뉴스 헤드라인. 제목은 한국어로 번역하고, 가능한 경우 기사 대표 이미지를 함께 표시합니다.
- 최신 시장 뉴스는 외부 링크로 바로 보내지 않고 내부 기사 모달에서 한국어 요약, 핵심 내용, 신호 이유, 원문 링크를 함께 보여줍니다.
- 섹터 순환 흐름은 상세 페이지에서 제거하고 시장 메인 페이지의 4분면 로테이션 보드와 순위 표로 표시합니다.
- 기업 요인, 매크로 요인, 섹터 요인, 정책 요인을 분리한 재평가 메모
- `Composite Score`, `Company Factors`, `External Environment`는 실제 뉴스/지표에서 확인한 근거와 최종 판단을 별도로 설명합니다.

## 업데이트 보호 규칙

정기 업데이트나 데이터 갱신 작업은 [UPDATE_GUARDRAILS.md](./UPDATE_GUARDRAILS.md)를 먼저 확인해야 합니다.

- 새 데이터가 없으면 기존 유효 뉴스, 경제 보고서, 점수 근거를 유지합니다.
- 사이드바, 내 페이지 저장 폴더, 내부 뉴스 모달, 섹터 로테이션 보드, 주가 차트 UX를 예전 형태로 되돌리지 않습니다.
- 점수 상세 설명은 산식 설명이 아니라 “어떤 뉴스/지표의 어떤 내용 때문에 긍정 또는 부정인지”를 보여줘야 합니다.

## 다음 구현 단계

1. Next.js 앱으로 전환하고 PostgreSQL/Supabase 저장소를 연결합니다.
2. SEC EDGAR, FRED, 재무 데이터 API, 뉴스 API 수집 작업을 추가합니다.
3. OpenAI API로 원문 요약, 이벤트 분류, 점수 변경 근거 생성을 연결합니다.
4. 점수 변경 이력 테이블과 근거 문서 링크를 영구 저장합니다.
5. 티커별 매크로 민감도 프로필을 DB에서 관리하도록 분리합니다.

## 면책

호재야호재는 투자 판단 보조용 정보 도구이며, 투자 자문이나 매수·매도 추천이 아닙니다. 외부 공개 데이터 호출 실패, 지연, 부정확성이 발생할 수 있습니다.
