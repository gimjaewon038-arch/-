const companies = [
  {
    ticker: "AAPL",
    name: "Apple",
    sector: "Technology Hardware",
    profile: "서비스 매출과 프리미엄 기기 생태계가 핵심인 대형 현금흐름 기업",
    sensitivity: { duration: 0.45, cyclical: 0.38, policy: 0.34, dollar: 0.48 },
    scores: { growth: 78, profitability: 90, fundamentals: 92, guidance: 78, companyRisk: 26, macroRegime: 58, rateSensitivity: 51, policyImpact: 63, sectorMomentum: 70, cycleFit: 63 },
  },
  {
    ticker: "NVDA",
    name: "NVIDIA",
    sector: "Semiconductors",
    profile: "AI 인프라 투자 사이클과 데이터센터 가속기 수요에 민감한 고성장 기업",
    sensitivity: { duration: 0.82, cyclical: 0.58, policy: 0.52, dollar: 0.44 },
    scores: { growth: 96, profitability: 93, fundamentals: 85, guidance: 91, companyRisk: 45, macroRegime: 60, rateSensitivity: 42, policyImpact: 57, sectorMomentum: 84, cycleFit: 74 },
  },
  {
    ticker: "TSLA",
    name: "Tesla",
    sector: "Consumer Discretionary",
    profile: "전기차 수요, 가격 정책, 금리, 정책 보조금에 모두 민감한 성장주",
    sensitivity: { duration: 0.9, cyclical: 0.72, policy: 0.76, dollar: 0.35 },
    scores: { growth: 60, profitability: 55, fundamentals: 58, guidance: 48, companyRisk: 68, macroRegime: 43, rateSensitivity: 31, policyImpact: 52, sectorMomentum: 42, cycleFit: 38 },
  },
  {
    ticker: "JPM",
    name: "JPMorgan Chase",
    sector: "Financials",
    profile: "순이자마진, 신용 사이클, 자본 규제, 경기 방향에 민감한 대형 은행",
    sensitivity: { duration: -0.22, cyclical: 0.7, policy: 0.69, dollar: 0.18 },
    scores: { growth: 60, profitability: 78, fundamentals: 85, guidance: 64, companyRisk: 38, macroRegime: 58, rateSensitivity: 74, policyImpact: 56, sectorMomentum: 56, cycleFit: 56 },
  },
  {
    ticker: "XOM",
    name: "Exxon Mobil",
    sector: "Energy",
    profile: "유가, 정제마진, 자본환원, 에너지 정책에 민감한 업스트림 중심 기업",
    sensitivity: { duration: -0.08, cyclical: 0.64, policy: 0.73, dollar: 0.41 },
    scores: { growth: 51, profitability: 80, fundamentals: 82, guidance: 67, companyRisk: 34, macroRegime: 72, rateSensitivity: 71, policyImpact: 47, sectorMomentum: 84, cycleFit: 74 },
  },
  {
    ticker: "HIMS",
    name: "Hims & Hers Health",
    sector: "Digital Health",
    profile: "구독형 원격진료와 개인화 헬스케어 수요에 노출된 고성장 헬스 플랫폼",
    sensitivity: { duration: 0.86, cyclical: 0.46, policy: 0.82, dollar: 0.12 },
    scores: { growth: 82, profitability: 49, fundamentals: 59, guidance: 68, companyRisk: 70, macroRegime: 48, rateSensitivity: 35, policyImpact: 40, sectorMomentum: 47, cycleFit: 51 },
  },
  {
    ticker: "OSCR",
    name: "Oscar Health",
    sector: "Managed Care",
    profile: "ACA 개인 보험 시장, 의료비 추세, 정책 변화에 민감한 성장형 헬스케어 보험사",
    sensitivity: { duration: 0.62, cyclical: 0.34, policy: 0.9, dollar: 0.08 },
    scores: { growth: 82, profitability: 66, fundamentals: 66, guidance: 76, companyRisk: 59, macroRegime: 56, rateSensitivity: 53, policyImpact: 45, sectorMomentum: 50, cycleFit: 58 },
  },
  {
    ticker: "SOFI",
    name: "SoFi Technologies",
    sector: "Fintech",
    profile: "대출 성장, 예금 조달비용, 신용 사이클에 민감한 디지털 금융 플랫폼",
    sensitivity: { duration: 0.78, cyclical: 0.76, policy: 0.64, dollar: 0.1 },
    scores: { growth: 80, profitability: 58, fundamentals: 62, guidance: 73, companyRisk: 64, macroRegime: 46, rateSensitivity: 35, policyImpact: 51, sectorMomentum: 51, cycleFit: 45 },
  },
  {
    ticker: "HOOD",
    name: "Robinhood Markets",
    sector: "Fintech",
    profile: "거래 활동, 현금 잔고 수익, 암호자산 사이클에 민감한 리테일 브로커리지",
    sensitivity: { duration: 0.64, cyclical: 0.82, policy: 0.7, dollar: 0.15 },
    scores: { growth: 80, profitability: 67, fundamentals: 67, guidance: 72, companyRisk: 60, macroRegime: 55, rateSensitivity: 52, policyImpact: 48, sectorMomentum: 64, cycleFit: 58 },
  },
  {
    ticker: "RKLB",
    name: "Rocket Lab",
    sector: "Space & Defense",
    profile: "발사 서비스와 우주 시스템 수주, 정부 예산, 장기 성장 할인율에 민감한 우주 기업",
    sensitivity: { duration: 0.93, cyclical: 0.52, policy: 0.78, dollar: 0.28 },
    scores: { growth: 82, profitability: 36, fundamentals: 49, guidance: 67, companyRisk: 75, macroRegime: 43, rateSensitivity: 28, policyImpact: 62, sectorMomentum: 63, cycleFit: 51 },
  },
  {
    ticker: "RDDT",
    name: "Reddit",
    sector: "Internet Media",
    profile: "광고 경기, 데이터 라이선싱, AI 검색 트래픽 변화에 민감한 커뮤니티 플랫폼",
    sensitivity: { duration: 0.83, cyclical: 0.7, policy: 0.46, dollar: 0.22 },
    scores: { growth: 88, profitability: 52, fundamentals: 61, guidance: 77, companyRisk: 63, macroRegime: 52, rateSensitivity: 37, policyImpact: 56, sectorMomentum: 70, cycleFit: 60 },
  },
  {
    ticker: "DUOL",
    name: "Duolingo",
    sector: "Consumer Software",
    profile: "구독 전환, AI 학습 기능, 글로벌 소비 지출에 민감한 교육 소프트웨어 기업",
    sensitivity: { duration: 0.87, cyclical: 0.43, policy: 0.26, dollar: 0.36 },
    scores: { growth: 84, profitability: 73, fundamentals: 77, guidance: 79, companyRisk: 46, macroRegime: 58, rateSensitivity: 39, policyImpact: 66, sectorMomentum: 70, cycleFit: 65 },
  },
  {
    ticker: "PLTR",
    name: "Palantir",
    sector: "AI Software",
    profile: "정부·상업 AI 플랫폼 도입, 국방 예산, 고멀티플 밸류에이션에 민감한 소프트웨어 기업",
    sensitivity: { duration: 0.88, cyclical: 0.48, policy: 0.74, dollar: 0.32 },
    scores: { growth: 88, profitability: 76, fundamentals: 75, guidance: 83, companyRisk: 52, macroRegime: 59, rateSensitivity: 37, policyImpact: 64, sectorMomentum: 82, cycleFit: 69 },
  },
  {
    ticker: "CRWD",
    name: "CrowdStrike",
    sector: "Cybersecurity",
    profile: "엔터프라이즈 보안 지출, ARR 성장, 소프트웨어 밸류에이션에 민감한 보안 플랫폼",
    sensitivity: { duration: 0.79, cyclical: 0.4, policy: 0.38, dollar: 0.3 },
    scores: { growth: 82, profitability: 74, fundamentals: 78, guidance: 78, companyRisk: 44, macroRegime: 60, rateSensitivity: 42, policyImpact: 68, sectorMomentum: 78, cycleFit: 68 },
  },
  {
    ticker: "NET",
    name: "Cloudflare",
    sector: "Cloud Infrastructure",
    profile: "네트워크 보안, 엣지 컴퓨팅, 개발자 플랫폼 수요에 민감한 클라우드 인프라 기업",
    sensitivity: { duration: 0.91, cyclical: 0.45, policy: 0.34, dollar: 0.31 },
    scores: { growth: 77, profitability: 50, fundamentals: 60, guidance: 68, companyRisk: 60, macroRegime: 50, rateSensitivity: 31, policyImpact: 62, sectorMomentum: 66, cycleFit: 55 },
  },
  {
    ticker: "APP",
    name: "AppLovin",
    sector: "AdTech",
    profile: "모바일 광고 예산, AI 광고 최적화, 소비 앱 사이클에 민감한 광고 기술 기업",
    sensitivity: { duration: 0.76, cyclical: 0.84, policy: 0.36, dollar: 0.27 },
    scores: { growth: 89, profitability: 84, fundamentals: 76, guidance: 83, companyRisk: 53, macroRegime: 58, rateSensitivity: 42, policyImpact: 64, sectorMomentum: 76, cycleFit: 68 },
  },
  {
    ticker: "TMDX",
    name: "TransMedics",
    sector: "Medical Technology",
    profile: "장기 이식 물류 플랫폼과 의료기기 채택률에 민감한 고성장 메드테크 기업",
    sensitivity: { duration: 0.81, cyclical: 0.25, policy: 0.58, dollar: 0.09 },
    scores: { growth: 79, profitability: 41, fundamentals: 55, guidance: 71, companyRisk: 70, macroRegime: 55, rateSensitivity: 40, policyImpact: 57, sectorMomentum: 58, cycleFit: 56 },
  },
  {
    ticker: "IONQ",
    name: "IonQ",
    sector: "Quantum Computing",
    profile: "양자컴퓨팅 상용화 기대와 장기 R&D 자금조달 환경에 민감한 초기 성장주",
    sensitivity: { duration: 0.98, cyclical: 0.5, policy: 0.67, dollar: 0.18 },
    scores: { growth: 74, profitability: 17, fundamentals: 35, guidance: 56, companyRisk: 86, macroRegime: 36, rateSensitivity: 18, policyImpact: 54, sectorMomentum: 55, cycleFit: 39 },
  },
  {
    ticker: "SES",
    name: "SES AI",
    sector: "Battery Technology",
    profile: "AI 기반 리튬메탈 배터리 개발과 자동차 OEM 협력, 장기 상용화 일정, 자금조달 환경에 민감한 초기 성장주",
    sensitivity: { duration: 0.96, cyclical: 0.62, policy: 0.7, dollar: 0.18 },
    scores: { growth: 70, profitability: 16, fundamentals: 34, guidance: 52, companyRisk: 88, macroRegime: 36, rateSensitivity: 18, policyImpact: 58, sectorMomentum: 44, cycleFit: 38 },
  },
];

const API_ORIGIN =
  typeof window !== "undefined" && window.location && window.location.protocol === "file:"
    ? "https://hojae-ya-hojae.onrender.com"
    : "";

function apiUrl(path) {
  return `${API_ORIGIN}${path}`;
}

function readStoredJson(key, fallback) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStoredJson(key, value) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    // Keep in-memory data if browser storage is unavailable.
  }
}

const FALLBACK_ASOF = new Date().toISOString().slice(0, 10);

let macroState = {
  fedFunds: {
    label: "Fed Funds",
    value: "N/A",
    trend: `${FALLBACK_ASOF} 기준 (대시보드 연결 시 자동 갱신)`,
    interpretation: "정책금리 레벨은 성장주 할인율·은행 NIM·신용 사이클에 모두 영향을 줍니다.",
  },
  tenYear: {
    label: "10Y Treasury",
    value: "N/A",
    trend: `${FALLBACK_ASOF} 기준 (대시보드 연결 시 자동 갱신)`,
    interpretation: "장기금리 상승은 고PER 성장주·소형 성장주의 멀티플 부담으로 반영되는 경향이 있습니다.",
  },
  cpi: {
    label: "CPI",
    value: "N/A",
    trend: `${FALLBACK_ASOF} 기준 (대시보드 연결 시 자동 갱신)`,
    interpretation: "물가가 끈적하면 금리 인하 기대가 늦어져 성장주에는 부담, 인플레 헤지/에너지에는 일부 우호적일 수 있습니다.",
  },
  ism: {
    label: "Cycle/Oil",
    value: "N/A",
    trend: `${FALLBACK_ASOF} 기준 (대시보드 연결 시 자동 갱신)`,
    interpretation: "유가·경기 민감 변수는 에너지/원자재에는 우호적일 수 있지만 소비재·운송·마진 민감 업종에는 부담이 될 수 있습니다.",
  },
};

const defaultMacroReports = [
  {
    name: "CPI",
    date: "2026-04",
    releaseDate: "2026-05-12",
    value: "3.8%",
    previous: "3.3%",
    consensus: "N/A",
    tone: "negative",
    verdict: "시장에 부담",
    reason: "BLS의 2026년 4월 CPI 발표에서 headline CPI가 전년 대비 3.8%로 재가속했습니다. 에너지와 주거비가 월간 상승에 기여해 금리 인하 기대와 장기 성장주 밸류에이션에는 부담입니다.",
    source: "BLS",
  },
  {
    name: "Core CPI",
    date: "2026-04",
    releaseDate: "2026-05-12",
    value: "2.8%",
    previous: "2.6%",
    consensus: "N/A",
    tone: "negative",
    verdict: "근원물가 재상승",
    reason: "식품·에너지를 제외한 Core CPI도 전년 대비 2.8%로 전월 2.6%보다 높아졌습니다. 서비스와 일부 재화 가격 압력이 남아 있어 고PER 성장주와 소형 성장주의 할인율 부담을 높입니다.",
    source: "BLS",
  },
  {
    name: "PPI",
    date: "2026-04",
    releaseDate: "2026-05-13",
    value: "6.0%",
    previous: "4.0%",
    consensus: "N/A",
    tone: "negative",
    verdict: "원가 압력 급등",
    reason: "BLS의 2026년 4월 PPI 발표에서 final demand 가격이 전년 대비 6.0% 상승했습니다. 에너지와 운송·도매 관련 비용 압력이 커져 가격 전가력이 약한 업종의 마진에는 부담입니다.",
    source: "BLS",
  },
  {
    name: "PCE",
    date: "2026-03",
    releaseDate: "2026-04-30",
    value: "3.5%",
    previous: "2.8%",
    consensus: "N/A",
    tone: "negative",
    verdict: "소비물가 부담",
    reason: "BEA의 2026년 3월 개인소득·지출 발표에서 PCE 가격지수가 전년 대비 3.5%로 높아졌습니다. 소비 지출이 늘어나는 가운데 물가 압력이 남아 Fed의 완화 기대를 제한합니다.",
    source: "BEA",
  },
  {
    name: "Core PCE",
    date: "2026-03",
    releaseDate: "2026-04-30",
    value: "3.2%",
    previous: "3.0%",
    consensus: "N/A",
    tone: "negative",
    verdict: "Fed 선호 물가 부담",
    reason: "BEA 기준 Core PCE는 전년 대비 3.2%로, Fed가 보는 기조적 물가 압력이 아직 목표보다 높다는 신호입니다. 금리 민감 성장주에는 외부 환경 할인 요인입니다.",
    source: "BEA",
  },
  {
    name: "Nonfarm Payrolls",
    date: "2026-04",
    releaseDate: "2026-05-08",
    value: "+115K",
    previous: "little net change",
    consensus: "N/A",
    tone: "mixed",
    verdict: "고용 완만한 증가",
    reason: "BLS의 2026년 4월 고용보고서에서 비농업 고용은 11만5000명 증가했습니다. 고용은 침체 우려를 낮추지만, 강한 수요와 물가가 동시에 남으면 금리 인하 기대를 제약할 수 있습니다.",
    source: "BLS",
  },
  {
    name: "Unemployment Rate",
    date: "2026-04",
    releaseDate: "2026-05-08",
    value: "4.3%",
    previous: "4.3%",
    consensus: "N/A",
    tone: "mixed",
    verdict: "고용 안정",
    reason: "실업률은 4.3%로 전월과 같았습니다. 급격한 경기 훼손 신호는 아니지만, 물가가 높은 상태에서는 Fed가 빠르게 완화하기 어려운 조합입니다.",
    source: "BLS",
  },
  {
    name: "Fed Funds",
    date: "2026-04",
    releaseDate: "2026-04-30",
    value: "3.50-3.75%",
    previous: "3.50-3.75%",
    consensus: "동결",
    tone: "mixed",
    verdict: "동결 장기화",
    reason: "Fed는 2026년 4월 말 회의 이후 정책금리 목표 범위를 3.50~3.75%로 유지했습니다. 물가 재상승 구간에서는 장기 성장주 할인율 부담이 남고, 은행·현금흐름 방어주는 상대적으로 방어적입니다.",
    source: "Federal Reserve",
  },
];

const defaultMarketNews = [
  {
    title: "Inflation and rates keep market leadership selective",
    titleKo: "물가·금리 부담 속 시장 주도주는 선별 흐름 유지",
    source: "기존 시장 요약",
    published: FALLBACK_ASOF,
    url: "#",
    image: "",
    snippetKo: "CPI/Core CPI/PPI 부담이 남아 있어 고PER 성장주는 할인율 압박을 받고, AI 실적 기대와 방어 섹터 흐름이 종목별 차이를 만듭니다.",
  },
  {
    title: "Sector rotation remains tied to AI demand, energy prices, and defensive cash flow",
    titleKo: "섹터 순환은 AI 수요·유가·방어 현금흐름에 좌우",
    source: "기존 시장 요약",
    published: FALLBACK_ASOF,
    url: "#",
    image: "",
    snippetKo: "AI 인프라 수요는 기술주에 우호적이고, 유가와 금리는 에너지·금융·소비재 점수에 서로 다른 영향을 줍니다.",
  },
  {
    title: "Existing valid market signals are preserved when live news is delayed",
    titleKo: "실시간 뉴스 지연 시 기존 유효 시장 신호 유지",
    source: "데이터 보존",
    published: FALLBACK_ASOF,
    url: "#",
    image: "",
    snippetKo: "외부 뉴스 호출이 실패해도 뉴스 영역을 빈칸으로 덮어쓰지 않고, 직전 유효 뉴스와 주요 경제 보고서를 유지합니다.",
  },
];

const marketNewsCategories = [
  { key: "all", label: "전체" },
  { key: "economy", label: "경제" },
  { key: "finance", label: "금융" },
  { key: "technology", label: "기술·AI" },
  { key: "energy", label: "에너지" },
  { key: "healthcare", label: "헬스케어" },
];

const defaultMarketNewsByCategory = {
  all: defaultMarketNews,
  economy: defaultMarketNews,
  finance: defaultMarketNews,
  technology: defaultMarketNews,
  energy: defaultMarketNews,
  healthcare: defaultMarketNews,
};

const MACRO_REPORT_STORAGE_KEY = "hojae.macroReports.releaseDate.v1";
const storedMacroReports = readStoredJson(MACRO_REPORT_STORAGE_KEY, null);
let macroReports = hasUsableMacroReports(storedMacroReports) ? storedMacroReports : defaultMacroReports;
const MARKET_NEWS_STORAGE_KEY = "hojae.marketNews.byCategory.v1";
const storedMarketNews = readStoredJson(MARKET_NEWS_STORAGE_KEY, null);
let marketNewsCache =
  storedMarketNews && !Array.isArray(storedMarketNews) && typeof storedMarketNews === "object"
    ? storedMarketNews
    : {};
marketNewsCategories.forEach((category) => {
  if (!hasUsableMarketNews(marketNewsCache[category.key])) {
    marketNewsCache[category.key] = defaultMarketNewsByCategory[category.key] || defaultMarketNews;
  }
});

const nasdaq100Constituents = [
  ["AAPL", "Apple", "Technology Hardware"],
  ["ABNB", "Airbnb", "Travel Platform"],
  ["ADBE", "Adobe", "Creative Software"],
  ["ADI", "Analog Devices", "Semiconductors"],
  ["ADP", "Automatic Data Processing", "Human Capital Management"],
  ["ADSK", "Autodesk", "Design Software"],
  ["AEP", "American Electric Power", "Utilities"],
  ["ALNY", "Alnylam Pharmaceuticals", "Biotechnology"],
  ["AMAT", "Applied Materials", "Semiconductor Equipment"],
  ["AMD", "Advanced Micro Devices", "Semiconductors"],
  ["AMGN", "Amgen", "Biotechnology"],
  ["AMZN", "Amazon.com", "E-Commerce & Cloud"],
  ["APP", "AppLovin", "AdTech"],
  ["ARM", "Arm Holdings", "Semiconductors"],
  ["ASML", "ASML Holding", "Semiconductor Equipment"],
  ["AVGO", "Broadcom", "Semiconductors"],
  ["AXON", "Axon Enterprise", "Public Safety Technology"],
  ["BKNG", "Booking Holdings", "Online Travel"],
  ["BKR", "Baker Hughes", "Energy Services"],
  ["CCEP", "Coca-Cola Europacific Partners", "Consumer Staples"],
  ["CDNS", "Cadence Design Systems", "EDA Software"],
  ["CEG", "Constellation Energy", "Clean Energy"],
  ["CHTR", "Charter Communications", "Telecom"],
  ["CMCSA", "Comcast", "Media & Telecom"],
  ["COST", "Costco Wholesale", "Retail"],
  ["CPRT", "Copart", "Auction Services"],
  ["CRWD", "CrowdStrike", "Cybersecurity"],
  ["CSCO", "Cisco Systems", "Networking"],
  ["CSGP", "CoStar Group", "Real Estate Data"],
  ["CSX", "CSX", "Railroads"],
  ["CTAS", "Cintas", "Business Services"],
  ["CTSH", "Cognizant", "IT Services"],
  ["DASH", "DoorDash", "Local Commerce"],
  ["DDOG", "Datadog", "Observability Software"],
  ["DXCM", "DexCom", "Medical Devices"],
  ["EA", "Electronic Arts", "Gaming"],
  ["EXC", "Exelon", "Utilities"],
  ["FANG", "Diamondback Energy", "Energy"],
  ["FAST", "Fastenal", "Industrial Distribution"],
  ["FER", "Ferrovial", "Infrastructure"],
  ["FTNT", "Fortinet", "Cybersecurity"],
  ["GEHC", "GE HealthCare", "Medical Technology"],
  ["GILD", "Gilead Sciences", "Biotechnology"],
  ["GOOG", "Alphabet Class C", "Internet Platforms"],
  ["GOOGL", "Alphabet Class A", "Internet Platforms"],
  ["HON", "Honeywell", "Industrials"],
  ["IDXX", "IDEXX Laboratories", "Animal Health"],
  ["INSM", "Insmed", "Biotechnology"],
  ["INTC", "Intel", "Semiconductors"],
  ["INTU", "Intuit", "Financial Software"],
  ["ISRG", "Intuitive Surgical", "Medical Technology"],
  ["KDP", "Keurig Dr Pepper", "Consumer Staples"],
  ["KHC", "Kraft Heinz", "Consumer Staples"],
  ["KLAC", "KLA", "Semiconductor Equipment"],
  ["LIN", "Linde", "Industrial Gases"],
  ["LRCX", "Lam Research", "Semiconductor Equipment"],
  ["MAR", "Marriott International", "Lodging"],
  ["MCHP", "Microchip Technology", "Semiconductors"],
  ["MDLZ", "Mondelez International", "Consumer Staples"],
  ["MELI", "MercadoLibre", "E-Commerce & Fintech"],
  ["META", "Meta Platforms", "Social Platforms"],
  ["MNST", "Monster Beverage", "Consumer Staples"],
  ["MPWR", "Monolithic Power Systems", "Semiconductors"],
  ["MRVL", "Marvell Technology", "Semiconductors"],
  ["MSFT", "Microsoft", "Cloud Software"],
  ["MSTR", "MicroStrategy", "Bitcoin Treasury & Software"],
  ["MU", "Micron Technology", "Memory Semiconductors"],
  ["NFLX", "Netflix", "Streaming Media"],
  ["NVDA", "NVIDIA", "Semiconductors"],
  ["NXPI", "NXP Semiconductors", "Semiconductors"],
  ["ODFL", "Old Dominion Freight Line", "Logistics"],
  ["ORLY", "O'Reilly Automotive", "Auto Parts Retail"],
  ["PANW", "Palo Alto Networks", "Cybersecurity"],
  ["PAYX", "Paychex", "Human Capital Management"],
  ["PCAR", "PACCAR", "Truck Manufacturing"],
  ["PDD", "PDD Holdings", "E-Commerce"],
  ["PEP", "PepsiCo", "Consumer Staples"],
  ["PLTR", "Palantir", "AI Software"],
  ["PYPL", "PayPal", "Fintech"],
  ["QCOM", "Qualcomm", "Semiconductors"],
  ["REGN", "Regeneron Pharmaceuticals", "Biotechnology"],
  ["ROP", "Roper Technologies", "Vertical Software"],
  ["ROST", "Ross Stores", "Off-Price Retail"],
  ["SBUX", "Starbucks", "Restaurants"],
  ["SHOP", "Shopify", "E-Commerce Software"],
  ["SNPS", "Synopsys", "EDA Software"],
  ["STX", "Seagate Technology", "Data Storage"],
  ["TEAM", "Atlassian", "Collaboration Software"],
  ["TMUS", "T-Mobile US", "Telecom"],
  ["TRI", "Thomson Reuters", "Information Services"],
  ["TSLA", "Tesla", "Electric Vehicles"],
  ["TTWO", "Take-Two Interactive", "Gaming"],
  ["TXN", "Texas Instruments", "Semiconductors"],
  ["VRSK", "Verisk Analytics", "Data Analytics"],
  ["VRTX", "Vertex Pharmaceuticals", "Biotechnology"],
  ["WBD", "Warner Bros. Discovery", "Media"],
  ["WDAY", "Workday", "Enterprise Software"],
  ["WDC", "Western Digital", "Data Storage"],
  ["WMT", "Walmart", "Retail"],
  ["XEL", "Xcel Energy", "Utilities"],
  ["ZS", "Zscaler", "Cybersecurity"],
];

const sectorDefaults = {
  "Semiconductors": { duration: 0.78, cyclical: 0.58, policy: 0.46, dollar: 0.34 },
  "Semiconductor Equipment": { duration: 0.74, cyclical: 0.66, policy: 0.48, dollar: 0.38 },
  "Biotechnology": { duration: 0.72, cyclical: 0.22, policy: 0.62, dollar: 0.16 },
  "Cybersecurity": { duration: 0.72, cyclical: 0.36, policy: 0.38, dollar: 0.22 },
  "Utilities": { duration: -0.12, cyclical: 0.18, policy: 0.55, dollar: 0.04 },
  "Consumer Staples": { duration: 0.2, cyclical: 0.24, policy: 0.24, dollar: 0.22 },
  "Retail": { duration: 0.38, cyclical: 0.58, policy: 0.18, dollar: 0.16 },
  "Telecom": { duration: 0.3, cyclical: 0.28, policy: 0.48, dollar: 0.08 },
  "Energy": { duration: -0.08, cyclical: 0.64, policy: 0.73, dollar: 0.41 },
  "Energy Services": { duration: 0.08, cyclical: 0.72, policy: 0.66, dollar: 0.38 },
  "Information Technology": { duration: 0.72, cyclical: 0.5, policy: 0.38, dollar: 0.3 },
  "Health Care": { duration: 0.56, cyclical: 0.24, policy: 0.68, dollar: 0.12 },
  "Financials": { duration: -0.05, cyclical: 0.66, policy: 0.64, dollar: 0.12 },
  "Consumer Discretionary": { duration: 0.5, cyclical: 0.68, policy: 0.24, dollar: 0.18 },
  "Industrials": { duration: 0.36, cyclical: 0.68, policy: 0.34, dollar: 0.26 },
  "Communication Services": { duration: 0.55, cyclical: 0.52, policy: 0.42, dollar: 0.18 },
  "Real Estate": { duration: 0.18, cyclical: 0.46, policy: 0.36, dollar: 0.08 },
  "Materials": { duration: 0.22, cyclical: 0.72, policy: 0.34, dollar: 0.42 },
  "Nasdaq Listed": { duration: 0.64, cyclical: 0.48, policy: 0.36, dollar: 0.22 },
};

function hashTicker(ticker) {
  return ticker.split("").reduce((sum, character) => sum + character.charCodeAt(0), 0);
}

function defaultSensitivity(sector) {
  return sectorDefaults[sector] || { duration: 0.62, cyclical: 0.46, policy: 0.36, dollar: 0.24 };
}

function defaultScores(ticker, sector) {
  const seed = hashTicker(ticker);
  const isGrowth =
    /Information Technology|Software|Cloud|AI|Internet|E-Commerce|Cybersecurity|Biotechnology|Semiconductors|Medical|Gaming|Fintech/.test(sector);
  const isDefensive = /Utilities|Consumer Staples|Telecom|Retail|Health Care/.test(sector);
  const isCyclical = /Energy|Industrial|Industrials|Materials|Consumer Discretionary|Travel|Lodging|Restaurants|Auto|Logistics|Advertising|Media/.test(sector);
  return {
    growth: clamp(58 + (seed % 18) + (isGrowth ? 10 : 0) - (isDefensive ? 4 : 0)),
    profitability: clamp(55 + ((seed * 3) % 22) + (isDefensive ? 7 : 0)),
    fundamentals: clamp(58 + ((seed * 5) % 20) + (isDefensive ? 6 : 0)),
    guidance: clamp(55 + ((seed * 7) % 21) + (isGrowth ? 4 : 0)),
    companyRisk: clamp(32 + ((seed * 11) % 25) + (isGrowth ? 8 : 0) + (isCyclical ? 6 : 0)),
    macroRegime: clamp(50 + ((seed * 13) % 22) - (isCyclical ? 3 : 0)),
    rateSensitivity: clamp(45 + ((seed * 17) % 22) - (isGrowth ? 7 : 0) + (isDefensive ? 5 : 0)),
    policyImpact: clamp(48 + ((seed * 19) % 20)),
    sectorMomentum: clamp(50 + ((seed * 23) % 24) + (isGrowth ? 4 : 0)),
    cycleFit: clamp(48 + ((seed * 29) % 24) - (isCyclical ? 2 : 0)),
  };
}

const companyProfileOverrides = {
  ABNB: "전 세계 숙박·체험 예약을 연결하는 여행 플랫폼으로, 여행 수요와 호스트 공급, 규제, 소비 경기 변화에 민감합니다.",
  ADBE: "Creative Cloud, Document Cloud, Experience Cloud를 보유한 소프트웨어 기업으로, 구독 유지율과 생성형 AI 기능의 수익화가 핵심입니다.",
  ADI: "산업·자동차·통신용 아날로그 반도체를 공급하며, 산업 자동화와 자동차 전장화 사이클에 민감합니다.",
  ADP: "급여 처리와 인사관리 솔루션을 제공하는 반복매출 기업으로, 고용 시장과 중소기업 활동성이 실적의 주요 변수입니다.",
  ADSK: "건축, 제조, 미디어 설계 소프트웨어를 제공하며, 건설 투자와 제조 설계 수요, 클라우드 전환이 성장 동력입니다.",
  AEP: "미국 전력 유틸리티 기업으로, 전력 수요와 송전망 투자, 규제 수익률, 금리 변화가 밸류에이션에 큰 영향을 줍니다.",
  ALNY: "RNAi 기반 희귀질환 치료제를 개발·판매하는 바이오 기업으로, 파이프라인 임상 성과와 약가/보험 적용이 핵심입니다.",
  AMAT: "반도체 제조 장비를 공급하며, 메모리·파운드리 투자 사이클과 AI 반도체 증설 수요에 민감합니다.",
  AMD: "CPU, GPU, 데이터센터 가속기를 판매하는 반도체 기업으로, AI 서버 수요와 PC·게임 콘솔 사이클이 실적을 좌우합니다.",
  AMGN: "바이오 의약품 포트폴리오와 신약 파이프라인을 보유한 제약사로, 특허 만료와 신제품 성장률이 핵심 변수입니다.",
  AMZN: "전자상거래, AWS 클라우드, 광고 사업을 보유한 플랫폼 기업으로, 소비 경기와 클라우드 지출, 물류 효율성이 중요합니다.",
  ARM: "저전력 반도체 설계 IP를 라이선스하는 기업으로, 모바일·서버·AI칩 채택 확대와 로열티 단가가 성장 동력입니다.",
  ASML: "EUV 노광장비를 독점적으로 공급하는 반도체 장비 기업으로, 선단공정 투자와 대중국 수출 규제가 핵심 리스크입니다.",
  AVGO: "네트워킹·무선·스토리지 반도체와 인프라 소프트웨어를 보유하며, AI 네트워크 투자와 VMware 통합 성과가 중요합니다.",
  AXON: "경찰·공공안전용 바디캠, 테이저, 클라우드 증거관리 플랫폼을 제공하며, 공공 예산과 구독형 소프트웨어 확장이 핵심입니다.",
  BKNG: "Booking.com, Priceline 등 온라인 여행 예약 플랫폼을 운영하며, 글로벌 여행 수요와 숙박 가격, 환율에 민감합니다.",
  BKR: "유전 서비스와 에너지 장비를 공급하며, LNG 투자, 업스트림 자본지출, 유가 사이클에 민감합니다.",
  CCEP: "유럽·아시아태평양 지역 코카콜라 보틀링 기업으로, 음료 소비와 가격 전가력, 환율, 원재료 비용이 중요합니다.",
  CDNS: "반도체 설계 자동화 소프트웨어를 제공하며, AI칩 설계 복잡도 상승과 반도체 R&D 지출 증가의 수혜를 받습니다.",
  CEG: "원자력과 청정 전력 생산 비중이 높은 발전 기업으로, 전력 가격과 데이터센터 전력 수요, 에너지 정책이 핵심입니다.",
  CHTR: "미국 케이블·브로드밴드 사업자로, 인터넷 가입자 순증, 무선 번들 전략, 콘텐츠 비용과 경쟁 강도가 실적을 좌우합니다.",
  CMCSA: "브로드밴드, 케이블, NBCUniversal, 테마파크를 보유한 미디어·통신 기업으로, 가입자 감소와 광고 경기 회복이 주요 변수입니다.",
  COST: "회원제 창고형 할인점으로, 멤버십 갱신율과 트래픽, 식품 가격, 소비자 가격 민감도가 핵심입니다.",
  CPRT: "온라인 차량 경매 플랫폼을 운영하며, 보험 전손 차량 물량과 중고차 가격, 해외 바이어 수요에 민감합니다.",
  CSCO: "네트워킹 장비와 보안·협업 소프트웨어를 제공하며, 기업 IT 투자와 반복매출 전환, AI 네트워크 수요가 중요합니다.",
  CSGP: "상업용 부동산 데이터와 마켓플레이스를 제공하며, 부동산 거래량과 구독 데이터 수요, 금리 환경에 민감합니다.",
  CSX: "미국 동부 철도 운송 기업으로, 산업 생산과 석탄·복합운송 물동량, 연료비, 운임이 실적을 좌우합니다.",
  CTAS: "유니폼 렌탈과 시설관리 서비스를 제공하는 기업으로, 고용 수준과 서비스 가격 전가력, 중소기업 활동성이 중요합니다.",
  CTSH: "IT 컨설팅과 아웃소싱 서비스를 제공하며, 기업 디지털 전환 예산과 금융·헬스케어 고객 지출이 핵심 변수입니다.",
  DASH: "음식배달과 지역 커머스 플랫폼으로, 주문 빈도와 광고/멤버십 수익화, 배달 비용 효율성이 중요합니다.",
  DDOG: "클라우드 모니터링과 보안 관측성 플랫폼을 제공하며, 클라우드 사용량 회복과 대형 고객 확장이 성장 동력입니다.",
  DXCM: "연속혈당측정기 CGM을 판매하는 의료기기 기업으로, 당뇨 환자 침투율과 보험 적용 확대, 경쟁 제품 출시가 중요합니다.",
  EA: "스포츠와 라이브서비스 게임 포트폴리오를 보유하며, 신작 출시 성과와 인게임 결제, 콘솔 사이클에 민감합니다.",
  EXC: "미국 전력·가스 유틸리티 기업으로, 규제 승인 투자와 전력망 현대화, 금리 수준이 주가와 실적에 영향을 줍니다.",
  FANG: "미국 셰일 중심의 석유·가스 생산 기업으로, 유가와 생산 효율, 자본환원 정책, 시추 비용이 핵심입니다.",
  FAST: "산업용 패스너와 MRO 제품을 공급하며, 제조업 가동률과 고객 현장 자동판매기 침투율이 성장의 핵심입니다.",
  FER: "교통 인프라와 공항·도로 운영 자산을 보유하며, 통행량과 인프라 투자, 금리와 규제 수익률이 중요합니다.",
  FTNT: "방화벽과 보안 플랫폼을 제공하는 사이버보안 기업으로, 네트워크 보안 교체주기와 SASE 전환이 핵심입니다.",
  GEHC: "영상진단, 초음파, 환자 모니터링 장비를 공급하며, 병원 자본지출과 절차량 회복, 서비스 매출이 중요합니다.",
  GILD: "항바이러스제와 항암제 포트폴리오를 보유한 제약사로, HIV 프랜차이즈 방어와 신약 파이프라인 성과가 핵심입니다.",
  GOOG: "검색, YouTube, 광고, Google Cloud, AI 인프라를 보유한 플랫폼 기업으로, 광고 경기와 AI 검색 전환이 핵심입니다.",
  GOOGL: "검색, YouTube, 광고, Google Cloud, AI 인프라를 보유한 플랫폼 기업으로, 광고 경기와 AI 검색 전환이 핵심입니다.",
  HON: "항공우주, 자동화, 에너지 솔루션을 보유한 산업재 기업으로, 항공 수요와 자동화 투자, 주문잔고가 중요합니다.",
  IDXX: "동물병원 진단 장비와 검사 서비스를 제공하며, 반려동물 의료 지출과 진단 소모품 반복매출이 성장 동력입니다.",
  INSM: "희귀 폐질환 치료제와 파이프라인을 보유한 바이오 기업으로, 임상 데이터와 승인 일정, 상업화 속도가 핵심입니다.",
  INTC: "CPU와 파운드리 전환을 추진하는 반도체 기업으로, 공정 경쟁력 회복과 AI/서버 점유율, 설비투자 부담이 중요합니다.",
  INTU: "TurboTax, QuickBooks, Credit Karma를 보유한 금융 소프트웨어 기업으로, 중소기업 활동과 AI 자동화 수익화가 핵심입니다.",
  ISRG: "다빈치 수술 로봇 플랫폼을 제공하며, 설치 대수 증가와 수술 건수, 소모품 반복매출이 실적을 견인합니다.",
  KDP: "커피와 탄산·비탄산 음료 포트폴리오를 보유하며, 가격 전가력과 유통 채널, 원재료 비용이 중요합니다.",
  KHC: "가공식품 브랜드를 보유한 소비재 기업으로, 가격 전가 이후 물량 회복과 브랜드 투자, 원가 안정이 핵심입니다.",
  KLAC: "반도체 공정 검사·계측 장비를 공급하며, 선단공정 수율 관리와 파운드리·메모리 투자 사이클에 민감합니다.",
  LIN: "산업용 가스 글로벌 리더로, 장기 공급계약과 에너지·화학·전자 고객 수요, 가격 전가력이 핵심입니다.",
  LRCX: "식각·증착 장비를 공급하는 반도체 장비 기업으로, 메모리 투자 회복과 선단공정 장비 수요가 중요합니다.",
  MAR: "글로벌 호텔 브랜드와 프랜차이즈 모델을 운영하며, 객실당 매출, 여행 수요, 개발 파이프라인이 핵심입니다.",
  MCHP: "마이크로컨트롤러와 아날로그 반도체를 공급하며, 산업·자동차 재고 조정과 경기 회복 속도에 민감합니다.",
  MDLZ: "스낵과 초콜릿 브랜드를 보유한 글로벌 식품 기업으로, 신흥국 수요와 코코아 비용, 가격 전가력이 중요합니다.",
  MELI: "라틴아메리카 전자상거래와 핀테크 플랫폼으로, 물류 효율, 결제 성장, 환율과 지역 소비 경기가 핵심입니다.",
  META: "Facebook, Instagram, WhatsApp과 광고 플랫폼을 보유하며, AI 추천 효율과 광고 경기, 메타버스 투자 부담이 변수입니다.",
  MNST: "에너지드링크 브랜드를 판매하며, 유통 확장과 해외 성장, 소비재 마진, 경쟁 브랜드 동향이 중요합니다.",
  MPWR: "고성능 전력반도체를 공급하며, AI 서버 전력관리와 자동차·산업용 수요가 성장의 핵심입니다.",
  MRVL: "데이터센터 네트워킹과 맞춤형 실리콘을 공급하며, AI 인프라 투자와 통신·스토리지 사이클에 민감합니다.",
  MSFT: "Azure, Office, Windows, LinkedIn, AI 서비스를 보유한 소프트웨어 기업으로, 클라우드 성장과 AI 코파일럿 수익화가 핵심입니다.",
  MSTR: "엔터프라이즈 소프트웨어와 대규모 비트코인 보유 전략을 가진 기업으로, 비트코인 가격과 자본조달 환경에 매우 민감합니다.",
  MU: "DRAM과 NAND 메모리를 생산하며, AI 서버 HBM 수요와 메모리 가격 사이클, 설비투자 규율이 핵심입니다.",
  NFLX: "글로벌 스트리밍 플랫폼으로, 가입자 성장과 광고 요금제, 콘텐츠 투자 효율, 가격 인상이 실적을 좌우합니다.",
  NXPI: "자동차·산업용 반도체를 공급하며, 차량 전장화와 산업 수요 회복, 재고 정상화가 핵심 변수입니다.",
  ODFL: "미국 LTL 화물 운송사로, 산업 물동량과 운임, 운영 효율성, 경기 사이클에 민감합니다.",
  ORLY: "자동차 애프터마켓 부품 유통 기업으로, 차량 노후화와 DIY/정비 수요, 소비 둔화 방어력이 중요합니다.",
  PANW: "차세대 방화벽, 클라우드 보안, 보안 운영 플랫폼을 제공하며, 플랫폼 통합 전략과 대형 계약이 핵심입니다.",
  PAYX: "급여·HR 아웃소싱 서비스를 제공하며, 중소기업 고용과 금리수익, 고객 유지율이 실적을 좌우합니다.",
  PCAR: "Kenworth와 Peterbilt 트럭을 생산하며, 북미 트럭 교체수요와 운송 경기, 부품·금융 수익이 중요합니다.",
  PDD: "중국과 글로벌 e커머스 플랫폼을 운영하며, 소비 경기와 가격 경쟁, 해외 Temu 성장, 규제 리스크가 핵심입니다.",
  PEP: "음료와 스낵을 보유한 글로벌 소비재 기업으로, 가격 전가력과 물량 회복, 원재료 비용, 해외 성장률이 중요합니다.",
  PYPL: "디지털 결제 플랫폼으로, 결제 거래액 성장과 브랜드 체크아웃 경쟁력, 마진 회복, 금리수익이 핵심입니다.",
  QCOM: "스마트폰·자동차·IoT용 통신칩과 라이선스를 보유하며, 핸드셋 사이클과 온디바이스 AI 채택이 중요합니다.",
  REGN: "안과·면역·항암제 포트폴리오를 보유한 바이오 기업으로, 핵심 의약품 성장과 임상 파이프라인 성과가 변수입니다.",
  ROP: "고마진 버티컬 소프트웨어와 산업 기술 자산을 보유하며, 인수합병과 반복매출 성장, 가격 결정력이 핵심입니다.",
  ROST: "오프프라이스 의류 할인점으로, 저가 소비 수요와 재고 매입 기회, 임금·운임 비용이 중요합니다.",
  SBUX: "글로벌 커피 체인으로, 미국·중국 트래픽 회복과 가격 정책, 매장 생산성, 원두·인건비가 핵심입니다.",
  SHOP: "상인을 위한 e커머스 소프트웨어와 결제·물류 서비스를 제공하며, GMV 성장과 결제 침투율, 소비 경기 민감도가 중요합니다.",
  SNPS: "반도체 설계 자동화와 IP를 제공하며, AI칩 설계 수요와 반도체 R&D 지출, 소프트웨어 반복매출이 핵심입니다.",
  STX: "하드디스크와 데이터 저장장치를 공급하며, 클라우드 저장 수요와 엔터프라이즈 교체주기, 가격 사이클에 민감합니다.",
  TEAM: "Jira, Confluence 등 협업 소프트웨어를 제공하며, 클라우드 전환과 개발자 생산성 수요, 좌석 확장이 핵심입니다.",
  TMUS: "미국 무선통신 사업자로, 가입자 순증과 5G 네트워크 품질, 가격 경쟁, 자사주 매입이 중요합니다.",
  TRI: "법률·세무·뉴스 정보 서비스를 제공하며, 전문 데이터 구독과 AI 워크플로 도입, 반복매출 안정성이 핵심입니다.",
  TTWO: "Grand Theft Auto 등 게임 IP를 보유하며, 대형 신작 출시 일정과 라이브서비스 매출, 개발비가 핵심 변수입니다.",
  TXN: "아날로그와 임베디드 반도체를 공급하며, 산업·자동차 수요 회복과 재고 조정, 설비투자 효율이 중요합니다.",
  VRSK: "보험·리스크 데이터 분석 서비스를 제공하며, 보험사 데이터 수요와 구독 갱신, 재난 모델링 활용이 핵심입니다.",
  VRTX: "낭포성 섬유증 치료제와 유전자·세포치료 파이프라인을 보유하며, 신약 확장성과 약가 방어가 중요합니다.",
  WBD: "영화·TV·스트리밍 자산을 보유한 미디어 기업으로, 스트리밍 수익성, 광고 경기, 부채 축소가 핵심입니다.",
  WDAY: "인사·재무 클라우드 소프트웨어를 제공하며, 대기업 SaaS 지출과 갱신율, AI 기능 확장이 성장 변수입니다.",
  WDC: "하드디스크와 NAND 저장장치를 공급하며, 데이터센터 저장 수요와 메모리 가격 사이클, 분사/구조조정 효과가 중요합니다.",
  WMT: "대형 할인점과 식료품·이커머스 사업을 운영하며, 소비자 가격 민감도와 광고·멤버십 수익화, 재고 관리가 핵심입니다.",
  XEL: "전력·가스 유틸리티 기업으로, 재생에너지 투자와 규제 수익률, 전력 수요, 금리 수준이 중요합니다.",
  ZS: "클라우드 기반 제로트러스트 보안 플랫폼을 제공하며, 대기업 보안 통합과 SASE 채택, 영업 효율성이 핵심입니다.",
};

function buildUniverseProfile({ ticker, name, sector, industry, indexes }) {
  if (companyProfileOverrides[ticker]) return companyProfileOverrides[ticker];
  const indexText = indexes?.includes("Nasdaq Listed")
    ? `나스닥 상장${indexes.length > 1 ? ` 및 ${indexes.filter((index) => index !== "Nasdaq Listed").join(", ")} 편입` : ""} 종목`
    : indexes?.length
      ? `${indexes.join(", ")} 편입 종목`
      : "미국 상장사";
  const industryText = industry
    ? `${sector} 섹터의 ${industry} 산업`
    : sector === "Nasdaq Listed"
      ? "상세 산업 분류 확인 전 기본 나스닥 유니버스"
      : `${sector} 섹터`;
  return `${name}은 ${indexText}으로, ${industryText}에서 사업을 영위합니다. 매출 성장, 마진 추세, 밸류에이션, 정책·금리·경기 사이클 변화가 상세 재평가의 핵심 변수입니다.`;
}

function buildCompanyRecord({ ticker, name, sector, industry = "", indexes = [] }) {
  return {
    ticker,
    name,
    sector,
    industry,
    indexes,
    profile: buildUniverseProfile({ ticker, name, sector, industry, indexes }),
    sensitivity: defaultSensitivity(sector),
    scores: defaultScores(ticker, sector),
  };
}

function buildNasdaqCompany([ticker, name, sector]) {
  return buildCompanyRecord({ ticker, name, sector, indexes: ["Nasdaq-100"] });
}

const existingCompanies = new Map(companies.map((company) => [company.ticker, company]));
nasdaq100Constituents.forEach((constituent) => {
  if (!existingCompanies.has(constituent[0])) {
    companies.push(buildNasdaqCompany(constituent));
  }
});

function mergeUniverseItems(items) {
  const byTicker = new Map(companies.map((company) => [company.ticker, company]));
  items.forEach((item) => {
    const ticker = item.ticker;
    if (!ticker) return;
    const existing = byTicker.get(ticker);
    if (existing) {
      const indexes = new Set([...(existing.indexes || []), ...(item.indexes || [])]);
      existing.indexes = [...indexes].sort();
      existing.industry = existing.industry || item.industry || "";
      existing.sector = existing.sector || item.sector || "Unknown";
      if (!companyProfileOverrides[ticker]) {
        existing.profile = buildUniverseProfile(existing);
      }
      return;
    }
    const company = buildCompanyRecord({
      ticker,
      name: item.name,
      sector: item.sector || "Unknown",
      industry: item.industry || "",
      indexes: item.indexes || [],
    });
    byTicker.set(ticker, company);
    companies.push(company);
  });
  companies.sort((a, b) => a.ticker.localeCompare(b.ticker));
}

async function loadUniverse() {
  try {
    const response = await fetch(apiUrl("/api/universe"));
    if (!response.ok) throw new Error(`Universe request failed: ${response.status}`);
    const data = await response.json();
    mergeUniverseItems(data.items || []);
    universeLoaded = true;
    renderCompanyList();
    renderHomeSearch();
  } catch (error) {
    universeLoaded = false;
  }
}

let sectorSummary = "섹터 상대강도 데이터를 계산 중입니다.";

let sectors = [
  // Offline fallback: keep placeholders neutral and avoid embedding time-sensitive claims.
  // When online, this array is replaced by `/api/dashboard.sectors.items`.
  { etf: "XLK", name: "Technology", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 섹터 상대강도/순환 해석이 자동 갱신됩니다." },
  { etf: "XLF", name: "Financials", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 섹터 상대강도/순환 해석이 자동 갱신됩니다." },
  { etf: "XLE", name: "Energy", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 섹터 상대강도/순환 해석이 자동 갱신됩니다." },
  { etf: "XLY", name: "Consumer Discretionary", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 섹터 상대강도/순환 해석이 자동 갱신됩니다." },
  { etf: "XLV", name: "Healthcare", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 섹터 상대강도/순환 해석이 자동 갱신됩니다." },
  { etf: "XLI", name: "Industrials", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 섹터 상대강도/순환 해석이 자동 갱신됩니다." },
  { etf: "ARKK", name: "High Growth", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 성장주 바스켓 상대강도가 자동 갱신됩니다." },
  { etf: "ARKG", name: "Digital Health", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "FINX", name: "Fintech", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "ITA", name: "Space & Defense", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "CIBR", name: "Cybersecurity", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "CLOU", name: "Cloud Infrastructure", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "BOTZ", name: "AI Software", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "SOCL", name: "Internet Media", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "BLOK", name: "AdTech", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
  { etf: "QTUM", name: "Quantum Computing", relative: 50, rate: "N/A", cycle: "대시보드 연결 시 하위섹터 상대강도가 자동 갱신됩니다." },
];

const latestRevaluationNotes = {
  AAPL: "최신 실적/가이던스/제품 이벤트 관련 근거는 `/api/revaluation`에서 자동 갱신됩니다(오프라인에서는 최신 수치가 비어 있을 수 있음).",
  NVDA: "AI 수요/가이던스(회사 요인)와 금리/정책/섹터(외부 요인)는 `/api/revaluation`에서 긍정/부정으로 분리해 자동 갱신됩니다.",
  TSLA: "인도량/마진/가격정책/규제 등 상충 요인은 `/api/revaluation` 최신 뉴스·관련 뉴스로 반영됩니다.",
  JPM: "NII/신용 사이클/규제 이슈는 `/api/revaluation`에서 회사/외부환경으로 분리 반영됩니다.",
  XOM: "유가/정책/수요(사이클) 변화는 `/api/revaluation`에서 섹터·매크로와 함께 연결해 설명됩니다.",
  HIMS: "수요(성장)와 수익성(마진/비용) 상충은 `/api/revaluation`의 최신 헤드라인 근거로 업데이트됩니다.",
  OSCR: "정책/MLR/가이던스 등 핵심 변수는 `/api/revaluation` 최신 뉴스·관련 뉴스로 업데이트됩니다.",
  SOFI: "고금리/신용/소비 민감도 관련 근거는 `/api/revaluation`에서 최신 뉴스로 업데이트됩니다.",
  HOOD: "거래 활동/리테일 심리/규제 뉴스는 `/api/revaluation`에서 최신 근거로 업데이트됩니다.",
  RKLB: "정부 계약/발사 일정/정책 이슈는 `/api/revaluation`에서 최신 헤드라인으로 업데이트됩니다.",
  RDDT: "광고/플랫폼/데이터 라이선싱 등 핵심 이슈는 `/api/revaluation`에서 최신 헤드라인으로 업데이트됩니다.",
  DUOL: "구독 성장/마진/가격 정책 등 근거는 `/api/revaluation`에서 최신 뉴스로 업데이트됩니다.",
  PLTR: "정부/상업 수주·제품(플랫폼) 뉴스와 금리/정책 상충은 `/api/revaluation`에서 분리 반영됩니다.",
  CRWD: "사고/리콜/규제·수요(보안 지출) 등 근거는 `/api/revaluation`에서 최신 뉴스로 업데이트됩니다.",
  NET: "수요(클라우드)와 수익성/경쟁/금리 상충은 `/api/revaluation`에서 최신 헤드라인으로 업데이트됩니다.",
  APP: "광고 경기/제품 변화/가이던스 신호는 `/api/revaluation`에서 최신 근거로 업데이트됩니다.",
  TMDX: "수요/실적/규제·정책 이슈는 `/api/revaluation`에서 최신 근거로 업데이트됩니다.",
  IONQ: "장기 성장 옵션과 단기 실적/현금흐름(금리 민감) 상충은 `/api/revaluation`에서 최신 근거로 업데이트됩니다.",
};

const scoringNarratives = {
  AAPL: {
    positives: ["최근 실적/가이던스(서비스·하드웨어 믹스 포함) 관련 긍정 헤드라인은 성장·가이던스 근거로 반영합니다.", "현금흐름/주주환원 신호는 펀더멘탈(재무 체력) 점수의 우호 요인입니다."],
    negatives: ["수요 둔화·경쟁 심화·규제 이슈 등은 성장/리스크 할인 요인으로 반영됩니다.", "금리 상승은 대형 기술주 멀티플에 부담이어서 외부 환경 점수에서 일부 할인됩니다."],
    conflict: "회사 뉴스가 우호적이어도 금리·섹터 환경이 불리하면 composite score 상승폭을 제한합니다(회사/외부환경 분리 반영).",
  },
  NVDA: {
    positives: ["AI 인프라 수요/가이던스 상향 등은 growth/guidance의 우호 근거로 반영됩니다.", "마진/플랫폼 생태계 관련 신호는 profitability/fundamentals에 긍정적으로 반영합니다."],
    negatives: ["금리 상승/리스크오프 국면은 rateSensitivity/macroRegime에 부담으로 반영됩니다.", "수출 규제/공급망 이슈는 policyImpact/companyRisk 측면의 할인 요인입니다."],
    conflict: "회사 뉴스(실적/가이던스)와 매크로·정책(금리/규제) 신호가 상충하면, company factors는 유지하되 external environment에서 보수적으로 균형을 맞춥니다.",
  },
  TSLA: {
    positives: ["장기 자율주행/에너지 사업 등 옵션 가치는 성장 내러티브(positives)로 반영됩니다.", "수요 회복·마진 개선 등 긍정 헤드라인은 guidance와 fundamentals에 우호적으로 반영합니다."],
    negatives: ["가격 경쟁·수요 둔화·마진 압박 등은 growth/guidance/profitability의 할인 요인입니다.", "고금리/유가/정책 변화는 외부환경 점수(금리 민감도·사이클 적합도)에 부담으로 반영됩니다."],
    conflict: "장기 옵션(긍정)과 단기 수요/마진(부정)이 상충할 수 있어, 긍정·부정 요인을 분리해 점수에 반영합니다.",
  },
  JPM: {
    positives: ["NII/비이자수익/자본비율 등 펀더멘탈 신호는 profitability/fundamentals에 우호적으로 반영됩니다.", "정책금리 레벨은 은행 업종의 방어력에 유리할 수 있어 rateSensitivity에 일부 우호적입니다."],
    negatives: ["경기 둔화·신용 비용·규제 강화는 companyRisk/policyImpact의 할인 요인입니다.", "리스크오프 국면에서는 금융 섹터 모멘텀이 약해질 수 있어 sectorMomentum을 보수적으로 반영합니다."],
    conflict: "금리(부분 호재)와 신용/정책(악재)이 동시에 존재할 수 있어, 긍정/부정 요인을 분리해 회사/외부환경 점수에 나눠 반영합니다.",
  },
  XOM: {
    positives: ["유가/정제마진/자본환원 관련 우호 신호는 profitability/fundamentals의 근거로 반영됩니다.", "에너지 섹터 상대강도 강세는 sectorMomentum/cycleFit에 우호적으로 반영합니다."],
    negatives: ["정책·환경 규제, 유가 급등 이후 수요 둔화 가능성은 companyRisk/policyImpact 할인 요인입니다.", "유가 상승이 물가/금리 경로를 자극하면 macroRegime/rateSensitivity에 부담으로 반영됩니다."],
    conflict: "유가 상승은 회사에는 호재일 수 있지만 시장·물가에는 악재일 수 있어, company factors와 external environment를 분리해 상충을 반영합니다.",
  },
  HIMS: {
    positives: ["구독/반복매출 성장, 신규 카테고리 확장 등은 growth/guidance의 우호 근거입니다.", "브랜드/채널 효율 개선 신호는 fundamentals(지속성) 측면의 긍정 요인입니다."],
    negatives: ["마진 압박·비용 증가·전략 전환 비용 등은 profitability/guidance 할인 요인입니다.", "의료 규제/정책 변화와 고금리 성장주 할인은 external environment 및 companyRisk에 부담으로 반영됩니다."],
    conflict: "성장(긍정)과 수익성/리스크(부정)가 상충할 수 있어, 긍정·부정을 분리해 점수에 반영합니다.",
  },
  OSCR: {
    positives: ["MLR/회원수/가격 정책 등 운영지표 개선 신호는 profitability/fundamentals에 우호적으로 반영됩니다.", "가이던스(전망) 관련 우호 신호는 guidance 점수 상향 근거입니다."],
    negatives: ["ACA/의료보험 정책 변화, 의료비 추세(리스크) 등은 policyImpact/companyRisk의 핵심 할인 요인입니다.", "헬스케어 섹터 자금 흐름이 약하면 sectorMomentum을 보수적으로 반영합니다."],
    conflict: "회사 지표가 개선되어도 정책/섹터 환경이 불리하면 composite score 상승폭이 제한될 수 있어, company/external을 분리해 반영합니다.",
  },
  PLTR: {
    positives: ["정부/상업 수요(계약·도입) 관련 우호 신호는 growth/guidance에 반영됩니다.", "소프트웨어 마진/현금흐름 신호는 profitability/fundamentals의 긍정 근거입니다."],
    negatives: ["금리 상승/리스크오프 국면은 rateSensitivity/macroRegime 부담으로 반영됩니다.", "정부 예산/조달 사이클·정책 변수는 policyImpact/companyRisk 변동 요인입니다."],
    conflict: "최신 긍정/부정 헤드라인은 `/api/revaluation`에서 분리해 표시하고, 상충 시 회사/외부환경 점수로 나눠 반영합니다.",
  },
  CRWD: {
    positives: ["사이버보안 수요/플랫폼 통합 관련 우호 신호는 growth/guidance에 반영됩니다.", "반복매출/유지율/현금흐름 신호는 fundamentals/profitability에 긍정적으로 반영됩니다."],
    negatives: ["사고/소송/규제 등 리스크 이벤트는 companyRisk/policyImpact 할인 요인입니다.", "금리 상승은 소프트웨어 밸류/멀티플에 부담이어서 external environment에서 일부 할인됩니다."],
    conflict: "회사 뉴스가 우호적이어도 금리/섹터 흐름이 불리하면 composite score 상승폭을 제한합니다.",
  },
  IONQ: {
    positives: ["양자컴퓨팅 상용화 기대와 기술 내러티브는 장기 성장 옵션을 유지합니다."],
    negatives: ["실적/현금흐름 가시성이 낮으면 profitability/fundamentals에서 보수적으로 반영됩니다.", "고금리·리스크오프 구간에서는 rateSensitivity/macroRegime에서 추가 할인될 수 있습니다."],
    conflict: "장기 옵션(긍정)과 단기 펀더멘탈/매크로(부정)가 상충하면, `/api/revaluation`의 최신 헤드라인 근거를 바탕으로 점수를 분리 반영합니다.",
  },
};

let marketBriefCards = [
  {
    label: "시장 레짐",
    value: "데이터 로딩",
    tone: "mixed",
    text: "/api/dashboard에서 최신 매크로·지수 요약을 자동 갱신합니다.",
  },
  {
    label: "상대 강세",
    value: "데이터 로딩",
    tone: "mixed",
    text: "섹터 상대강도와 뉴스 흐름을 반영해 자동 갱신합니다.",
  },
  {
    label: "상대 약세",
    value: "데이터 로딩",
    tone: "mixed",
    text: "섹터 상대강도와 금리 민감도를 반영해 자동 갱신합니다.",
  },
  {
    label: "점수 반영",
    value: "뉴스+매크로",
    tone: "mixed",
    text: "상세 페이지에서 긍정/부정 요인을 분리해 점수 근거로 표시합니다.",
  },
];

const revaluationCache = new Map();
const revaluationInFlight = new Set();
const REVALUATION_TTL_MS = 1000 * 60 * 15;

function getCachedRevaluation(ticker) {
  const cached = revaluationCache.get(ticker);
  if (!cached) return null;
  if (Date.now() - cached.updatedAt > REVALUATION_TTL_MS) return null;
  return cached.data;
}

function ensureRevaluation(company) {
  const ticker = company?.ticker;
  if (!ticker) return;
  if (getCachedRevaluation(ticker)) return;
  if (revaluationInFlight.has(ticker)) return;
  revaluationInFlight.add(ticker);
  const url = apiUrl(
    `/api/revaluation?ticker=${encodeURIComponent(ticker)}&name=${encodeURIComponent(company.name || ticker)}&sector=${encodeURIComponent(company.sector || "")}`,
  );
  fetch(url)
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (!data || data.error) return;
      revaluationCache.set(ticker, { updatedAt: Date.now(), data });
    })
    .catch(() => {})
    .finally(() => {
      revaluationInFlight.delete(ticker);
      if (currentPage === "detail" && selectedTicker === ticker) render();
    });
}

const koreanTickerAliases = {
  AAPL: ["애플", "아이폰", "맥", "서비스"],
  NVDA: ["엔비디아", "앤비디아", "인비디아", "지포스", "ai칩", "인공지능 반도체"],
  TSLA: ["테슬라", "전기차", "일론", "머스크", "로보택시"],
  JPM: ["제이피모건", "JP모건", "제이피 모건", "은행", "대형은행"],
  XOM: ["엑슨모빌", "엑손모빌", "정유", "석유", "에너지"],
  HIMS: ["힘스앤허스", "힘스 앤 허스", "힘스", "허스", "원격진료", "디지털 헬스"],
  OSCR: ["오스카헬스", "오스카 헬스", "오스카", "건강보험", "의료보험"],
  SOFI: ["소파이", "소파이 테크놀로지", "핀테크", "대출"],
  HOOD: ["로빈후드", "로빈 후드", "증권앱", "브로커리지"],
  RKLB: ["로켓랩", "로켓 랩", "우주", "발사체"],
  RDDT: ["레딧", "커뮤니티", "소셜"],
  DUOL: ["듀오링고", "교육", "언어학습"],
  PLTR: ["팔란티어", "팰런티어", "AI소프트웨어", "국방소프트웨어"],
  CRWD: ["크라우드스트라이크", "크라우드 스트라이크", "사이버보안", "보안"],
  NET: ["클라우드플레어", "클라우드 플레어", "클라우드", "엣지"],
  APP: ["앱러빈", "앱로빈", "애드테크", "광고"],
  TMDX: ["트랜스메딕스", "트랜스 메딕스", "장기이식", "메드테크"],
  IONQ: ["아이온큐", "이온큐", "양자컴퓨팅", "양자"],
  SES: ["SES AI", "ses ai", "에스이에스", "에스이에스에이아이", "리튬메탈", "배터리"],
  MSFT: ["마이크로소프트", "마소", "윈도우", "애저"],
  AMZN: ["아마존", "AWS", "이커머스", "클라우드"],
  GOOGL: ["알파벳", "구글", "유튜브", "검색"],
  GOOG: ["알파벳", "구글", "유튜브", "검색"],
  META: ["메타", "페이스북", "인스타그램", "릴스"],
  AMD: ["AMD", "에이엠디", "반도체", "라이젠"],
  AVGO: ["브로드컴", "반도체", "네트워크칩"],
  ASML: ["ASML", "에이에스엠엘", "노광장비", "반도체장비"],
  ARM: ["ARM", "암홀딩스", "암 홀딩스", "반도체IP"],
  INTC: ["인텔", "반도체"],
  COST: ["코스트코", "소비재", "창고형 할인점"],
  NFLX: ["넷플릭스", "스트리밍", "OTT"],
  ADBE: ["어도비", "크리에이티브", "소프트웨어"],
  CRM: ["세일즈포스", "CRM", "소프트웨어"],
  ORCL: ["오라클", "데이터베이스", "클라우드"],
  BAC: ["뱅크오브아메리카", "뱅크 오브 아메리카", "미국은행"],
  WFC: ["웰스파고", "은행"],
  GS: ["골드만삭스", "투자은행"],
  MS: ["모건스탠리", "모건 스탠리", "투자은행"],
  UNH: ["유나이티드헬스", "유나이티드 헬스", "건강보험"],
  LLY: ["일라이릴리", "일라이 릴리", "비만치료제", "제약"],
  NVO: ["노보노디스크", "노보 노디스크", "비만치료제", "제약"],
  PFE: ["화이자", "제약"],
  MRK: ["머크", "제약"],
  DIS: ["디즈니", "미디어", "스트리밍"],
  UBER: ["우버", "승차공유", "배달"],
  ABNB: ["에어비앤비", "숙박", "여행"],
  SHOP: ["쇼피파이", "이커머스"],
  COIN: ["코인베이스", "암호화폐", "가상자산"],
  MSTR: ["마이크로스트래티지", "비트코인"],
};

const koreanSectorAliases = [
  { terms: ["semiconductor", "chip", "반도체"], aliases: ["반도체", "칩", "AI칩", "반도체 장비", "파운드리"] },
  { terms: ["software", "cloud", "internet", "technology", "information technology"], aliases: ["기술주", "테크", "소프트웨어", "클라우드", "인터넷", "성장주"] },
  { terms: ["cybersecurity", "security"], aliases: ["사이버보안", "보안", "제로트러스트"] },
  { terms: ["financial", "fintech", "insurance"], aliases: ["금융", "핀테크", "보험", "증권"] },
  { terms: ["bank", "banking"], aliases: ["은행"] },
  { terms: ["energy", "oil", "gas"], aliases: ["에너지", "석유", "원유", "가스", "정유"] },
  { terms: ["health", "medical", "biotechnology", "pharmaceutical", "managed care"], aliases: ["헬스케어", "의료", "바이오", "제약", "건강보험", "의료기기"] },
  { terms: ["consumer discretionary", "retail", "e-commerce", "travel", "restaurant"], aliases: ["소비재", "임의소비재", "리테일", "전자상거래", "여행", "외식"] },
  { terms: ["consumer staples", "food", "beverage"], aliases: ["필수소비재", "식품", "음료", "방어주"] },
  { terms: ["utilities", "electric", "power"], aliases: ["유틸리티", "전력", "전기", "방어주"] },
  { terms: ["industrial", "aerospace", "defense", "railroad"], aliases: ["산업재", "항공우주", "방산", "철도"] },
  { terms: ["communication", "media", "streaming", "advertising"], aliases: ["커뮤니케이션", "미디어", "스트리밍", "광고"] },
  { terms: ["real estate", "reit"], aliases: ["부동산", "리츠"] },
  { terms: ["materials", "chemical", "mining"], aliases: ["소재", "화학", "광산", "원자재"] },
  { terms: ["auto", "automobile"], aliases: ["자동차"] },
  { terms: ["electric vehicle"], aliases: ["전기차", "EV"] },
  { terms: ["quantum"], aliases: ["양자", "양자컴퓨팅"] },
  { terms: ["space"], aliases: ["우주", "발사체"] },
];

const eventTemplates = {
  company: {
    title: "가이던스 업데이트",
    source: "Earnings call / SEC 8-K",
    summary: "최신 실적·뉴스·공시에서 확인된 매출 성장, 마진, 가이던스, 리스크 변화를 회사 자체 점수에 반영했습니다.",
  },
  macro: {
    title: "금리·물가 이벤트",
    source: "FRED / Federal Reserve / Policy news",
    summary: "최신 CPI/금리/유가/정책 변화는 `/api/dashboard`(FRED)와 시장 뉴스에서 자동 갱신되며, external environment 점수에 연결해 반영합니다.",
  },
};

let selectedTicker = "NVDA";
let currentPage = "overview";
let revisions = {};
let selectedCompanyFactor = "growth";
let selectedEnvironmentFactor = "macroRegime";
let expandedNewsLists = {};
let newsEvidenceCache = {};
let newsArticleCache = {};
let savedQuoteCache = {};
let savedQuoteLoading = {};
let universeLoaded = false;
let selectedPriceRange = "3M";
let activeHomeFilter = "all";
let activeSidebarFilter = "all";
let activeMarketNewsCategory = "all";
let marketNewsWarmStarted = false;
let savedFolders = readStoredJson("hojae.savedFolders.v1", null);
let activeSavedFolderId = "";
const companyFactorKeys = ["growth", "profitability", "fundamentals", "guidance", "companyRisk"];
const environmentFactorKeys = ["macroRegime", "rateSensitivity", "policyImpact", "sectorMomentum", "cycleFit"];
const homeFilters = [
  { key: "all", label: "전체" },
  { key: "ai", label: "AI·반도체", terms: ["ai", "semiconductor", "software", "cloud", "cybersecurity", "technology"] },
  { key: "growth", label: "성장주", terms: ["growth", "fintech", "digital health", "internet", "quantum", "space", "adtech"] },
  { key: "finance", label: "금융", terms: ["financial", "fintech", "bank", "insurance"] },
  { key: "energy", label: "에너지", terms: ["energy", "oil", "gas"] },
  { key: "defensive", label: "방어·헬스", terms: ["health", "consumer staples", "utilities", "managed care", "medical"] },
];
const priceRangeOptions = [
  ["1D", "일"],
  ["5D", "5일"],
  ["1M", "월"],
  ["3M", "3월"],
  ["6M", "6월"],
  ["1Y", "년"],
];

const SAVED_FOLDERS_STORAGE_KEY = "hojae.savedFolders.v1";

function clamp(score) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

const largeCapGrowthTickers = new Set(["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "GOOG", "META", "TSLA", "AVGO", "AMD", "CRM", "ADBE", "NFLX", "COST"]);

const structuralGrowthThemes = [
  {
    pattern: /digital health|managed care|medical technology|health technology|biotechnology/i,
    label: "헬스케어 디지털화·전문 의료 수요",
    opportunity: "진료 접근성, 보험 효율화, 의료기기 채택률처럼 장기 수요가 커지는 시장입니다.",
    risk: "규제, 보험수가, 임상·상용화 속도, 의료비 추세가 성장 경로를 흔들 수 있습니다.",
  },
  {
    pattern: /fintech|financial technology|brokerage|payments/i,
    label: "디지털 금융·플랫폼 금융",
    opportunity: "예금, 대출, 결제, 투자 활동이 앱 기반으로 이동하면서 고객 확대 여지가 있는 시장입니다.",
    risk: "신용 사이클, 조달 비용, 규제, 거래 활동 둔화가 단기 실적을 압박할 수 있습니다.",
  },
  {
    pattern: /space|defense|aerospace/i,
    label: "우주·방산 인프라",
    opportunity: "정부 예산, 위성 수요, 발사·우주 시스템 수주가 장기 매출 기반을 키울 수 있습니다.",
    risk: "프로젝트 지연, 고정비 부담, 정부 조달 사이클, 추가 자금조달이 핵심 리스크입니다.",
  },
  {
    pattern: /ai software|cloud infrastructure|cybersecurity|internet media|consumer software|adtech|software/i,
    label: "AI·클라우드·소프트웨어 확산",
    opportunity: "AI 도입, 보안 지출, 클라우드 인프라, 구독 전환이 반복매출과 장기 성장성을 지지합니다.",
    risk: "고멀티플 부담, 기업 IT 예산 둔화, 경쟁 심화, 수익화 속도 지연은 할인 요인입니다.",
  },
  {
    pattern: /quantum|battery technology|clean technology|ev/i,
    label: "차세대 기술 상용화",
    opportunity: "상용화에 성공하면 시장 규모가 크게 열릴 수 있는 초기 기술 옵션을 보유한 분야입니다.",
    risk: "기술 검증, 양산 지연, 고객 채택 지연, 희석 가능성이 커서 리스크 할인도 함께 필요합니다.",
  },
  {
    pattern: /semiconductor|semiconductors|semiconductor equipment/i,
    label: "AI 반도체·첨단 제조 사이클",
    opportunity: "AI 서버, 데이터센터, 첨단 공정 투자가 장기 수요를 지지하는 분야입니다.",
    risk: "재고 사이클, 고객 집중도, 수출 규제, CAPEX 변동성이 점수 변동을 키울 수 있습니다.",
  },
];

function structuralGrowthProfile(company) {
  const haystack = `${company.sector || ""} ${company.industry || ""} ${company.profile || ""}`;
  return (
    structuralGrowthThemes.find((theme) => theme.pattern.test(haystack)) || {
      label: `${company.sector} 구조 성장성`,
      opportunity: "시장 성장률, 점유율 확대, 반복매출 가능성이 장기 점수의 핵심입니다.",
      risk: "경쟁 심화, 수요 둔화, 비용 증가가 장기 성장 프리미엄을 낮출 수 있습니다.",
    }
  );
}

function isSmallMidGrowthCompany(company, scores = company.scores) {
  const text = `${company.sector || ""} ${company.industry || ""} ${company.profile || ""}`.toLowerCase();
  const growthSector = structuralGrowthThemes.some((theme) => theme.pattern.test(text));
  const indexHint = (company.indexes || []).some((index) => /russell|nasdaq/i.test(index)) && !(company.indexes || []).some((index) => /s&p 500/i.test(index));
  const earlyStageHint = /초기|고성장|성장형|상용화|플랫폼|핀테크|digital|cloud|ai|quantum|space|battery|biotechnology|medical/i.test(text);
  const notMegaGrowth = !largeCapGrowthTickers.has(company.ticker);
  return notMegaGrowth && growthSector && (indexHint || earlyStageHint || scores.companyRisk >= 55 || scores.profitability < 65 || company.sensitivity.duration >= 0.72);
}

function longTermGrowthAssessment(company, scores = companyScores(company)) {
  const theme = structuralGrowthProfile(company);
  const isSmallMid = isSmallMidGrowthCompany(company, scores);
  const companyGrowth = clamp(scores.growth * 0.42 + scores.guidance * 0.22 + scores.fundamentals * 0.18 + (100 - scores.companyRisk) * 0.1 + scores.sectorMomentum * 0.08);
  const fieldGrowth = clamp(scores.sectorMomentum * 0.34 + scores.cycleFit * 0.24 + scores.growth * 0.22 + scores.policyImpact * 0.1 + scores.macroRegime * 0.1);
  const conversionRisk =
    scores.profitability < 45 || scores.companyRisk >= 75
      ? "수익성 전환, 현금 소진, 추가 자금조달 가능성이 아직 큰 확인 과제입니다."
      : scores.profitability < 65 || scores.companyRisk >= 60
        ? "성장성은 보이지만 마진 개선과 리스크 완화가 함께 확인되어야 장기 프리미엄이 유지됩니다."
        : "수익성 또는 리스크 관리가 비교적 확인되어 장기 성장 근거의 신뢰도가 높습니다.";
  const adjustment = isSmallMid ? clamp((companyGrowth + fieldGrowth) / 2) : 0;
  return {
    isSmallMid,
    theme,
    companyGrowth,
    fieldGrowth,
    adjustment,
    conversionRisk,
  };
}

function applyGrowthEvaluationFramework(company, rawScores) {
  const scores = { ...rawScores };
  const longTerm = longTermGrowthAssessment(company, scores);
  if (!longTerm.isSmallMid) return scores;
  const opportunityBonus = Math.max(0, Math.round((longTerm.adjustment - 58) / 7));
  const riskPenalty = scores.companyRisk >= 78 || scores.profitability < 30 ? 2 : scores.companyRisk >= 65 ? 1 : 0;
  scores.growth = clamp(scores.growth + Math.min(5, opportunityBonus));
  scores.guidance = clamp(scores.guidance + Math.min(3, Math.max(0, opportunityBonus - 1)));
  scores.fundamentals = clamp(scores.fundamentals + Math.min(3, Math.max(0, opportunityBonus - riskPenalty)));
  scores.cycleFit = clamp(scores.cycleFit + Math.min(3, Math.max(0, Math.round((longTerm.fieldGrowth - 55) / 10))));
  scores.companyRisk = clamp(scores.companyRisk + riskPenalty);
  return scores;
}

function getCompany(ticker = selectedTicker) {
  return companies.find((company) => company.ticker === ticker) || companies[0];
}

function makeFolderId(name) {
  const base = String(name || "folder")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  return `${base || "folder"}-${Date.now().toString(36)}`;
}

function normalizeSavedFolders(value) {
  const folders = Array.isArray(value?.folders) ? value.folders : [];
  const normalized = folders
    .map((folder) => ({
      id: folder.id || makeFolderId(folder.name || "관심종목"),
      name: String(folder.name || "관심종목").trim() || "관심종목",
      tickers: [...new Set((Array.isArray(folder.tickers) ? folder.tickers : []).map((ticker) => String(ticker).toUpperCase()).filter(Boolean))],
      createdAt: folder.createdAt || new Date().toISOString(),
      updatedAt: folder.updatedAt || new Date().toISOString(),
    }))
    .filter((folder) => folder.name);
  return { folders: normalized };
}

function persistSavedFolders() {
  savedFolders = normalizeSavedFolders(savedFolders);
  writeStoredJson(SAVED_FOLDERS_STORAGE_KEY, savedFolders);
}

function getSavedFolder(folderId = activeSavedFolderId) {
  return savedFolders.folders.find((folder) => folder.id === folderId) || savedFolders.folders[0] || null;
}

function createSavedFolder(name) {
  const cleanName = String(name || "").trim();
  if (!cleanName) return null;
  const existing = savedFolders.folders.find((folder) => folder.name.toLowerCase() === cleanName.toLowerCase());
  if (existing) {
    activeSavedFolderId = existing.id;
    return existing;
  }
  const now = new Date().toISOString();
  const folder = { id: makeFolderId(cleanName), name: cleanName, tickers: [], createdAt: now, updatedAt: now };
  savedFolders.folders.push(folder);
  activeSavedFolderId = folder.id;
  persistSavedFolders();
  return folder;
}

function saveTickerToFolder(ticker, folderId) {
  const folder = getSavedFolder(folderId);
  if (!folder || !ticker) return false;
  const normalizedTicker = String(ticker).toUpperCase();
  if (!folder.tickers.includes(normalizedTicker)) {
    folder.tickers.push(normalizedTicker);
    folder.updatedAt = new Date().toISOString();
    persistSavedFolders();
  }
  activeSavedFolderId = folder.id;
  return true;
}

function removeTickerFromFolder(ticker, folderId) {
  const folder = getSavedFolder(folderId);
  if (!folder) return;
  folder.tickers = folder.tickers.filter((item) => item !== ticker);
  folder.updatedAt = new Date().toISOString();
  persistSavedFolders();
}

function deleteSavedFolder(folderId) {
  savedFolders.folders = savedFolders.folders.filter((folder) => folder.id !== folderId);
  if (activeSavedFolderId === folderId) activeSavedFolderId = savedFolders.folders[0]?.id || "";
  persistSavedFolders();
}

function isTickerSaved(ticker) {
  return savedFolders.folders.some((folder) => folder.tickers.includes(ticker));
}

function miniChartFromSeed(company, score) {
  const seed = hashTicker(company.ticker);
  const start = 42 + (seed % 16);
  return Array.from({ length: 18 }, (_, index) => {
    const wave = Math.sin((seed + index * 7) / 5) * 5;
    const drift = (score - 55) * 0.18 * (index / 17);
    const noise = ((seed * (index + 3)) % 9) - 4;
    return Math.max(20, start + wave + drift + noise);
  });
}

function renderMiniSparkline(values, tone = "positive") {
  const data = (Array.isArray(values) && values.length ? values : [50, 52, 51, 54, 55, 57]).map(Number).filter(Number.isFinite);
  const width = 124;
  const height = 46;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const spread = max - min || 1;
  const points = data.map((value, index) => {
    const x = data.length === 1 ? width : (index / (data.length - 1)) * width;
    const y = height - ((value - min) / spread) * (height - 8) - 4;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `
    <svg class="saved-mini-chart ${tone}" viewBox="0 0 ${width} ${height}" aria-hidden="true">
      <polyline points="${points.join(" ")}"></polyline>
    </svg>
  `;
}

function savedQuoteFor(company) {
  return savedQuoteCache[company.ticker] || null;
}

function savedPerformance(company, scores) {
  const quote = savedQuoteFor(company);
  if (quote && Array.isArray(quote.history) && quote.history.length) {
    const change = Number(quote.change || 0);
    const changePercent = Number(quote.changePercent || 0);
    const tone = change >= 0 ? "positive" : "negative";
    return {
      price: quote.price ? `$${Number(quote.price).toFixed(2)}` : "N/A",
      change: `${change >= 0 ? "+" : ""}${change.toFixed(2)} · ${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(2)}%`,
      tone,
      values: quote.history.map((item) => Number(item.close)).filter(Number.isFinite),
      label: quote.rangeLabel || "1일",
    };
  }
  const score = calculateComposite(scores, company);
  const seed = hashTicker(company.ticker);
  const pseudoChange = ((score - 58) / 18 + ((seed % 7) - 3) * 0.18).toFixed(2);
  const tone = Number(pseudoChange) >= 0 ? "positive" : "negative";
  return {
    price: savedQuoteLoading[company.ticker] ? "불러오는 중" : "가격 대기",
    change: `${Number(pseudoChange) >= 0 ? "+" : ""}${pseudoChange}%`,
    tone,
    values: miniChartFromSeed(company, score),
    label: "점수 흐름",
  };
}

async function hydrateSavedQuotes(folder) {
  if (!folder || currentPage !== "myPage") return;
  const tickers = folder.tickers.filter((ticker) => !Object.prototype.hasOwnProperty.call(savedQuoteCache, ticker) && !savedQuoteLoading[ticker]).slice(0, 12);
  if (!tickers.length) return;
  tickers.forEach((ticker) => {
    savedQuoteLoading[ticker] = true;
  });
  await Promise.allSettled(
    tickers.map(async (ticker) => {
      try {
        const response = await fetch(apiUrl(`/api/price?ticker=${encodeURIComponent(ticker)}&range=1D`));
        if (!response.ok) throw new Error("price");
        savedQuoteCache[ticker] = await response.json();
      } catch (error) {
        savedQuoteCache[ticker] = null;
      } finally {
        delete savedQuoteLoading[ticker];
      }
    }),
  );
  if (currentPage === "myPage" && getSavedFolder()?.id === folder.id) renderMyPage();
}

savedFolders = normalizeSavedFolders(savedFolders);
activeSavedFolderId = savedFolders.folders[0]?.id || "";

function companyScores(company) {
  return applyGrowthEvaluationFramework(company, { ...company.scores, ...(revisions[company.ticker]?.scores || {}) });
}

function ensureRevision(ticker) {
  revisions[ticker] = revisions[ticker] || { scores: {}, events: [], applied: {} };
  revisions[ticker].applied = revisions[ticker].applied || {};
  return revisions[ticker];
}

function mergeScores(company, changedScores, keys) {
  const revision = ensureRevision(company.ticker);
  const next = { ...revision.scores };
  keys.forEach((key) => {
    next[key] = changedScores[key];
  });
  revision.scores = next;
}

function scoreSignalLabel(score) {
  if (score >= 80) return "강한 긍정 신호";
  if (score >= 65) return "긍정 우위";
  if (score >= 50) return "중립·확인 필요";
  if (score >= 35) return "부정 우위";
  return "강한 부정 신호";
}

function newsEvidenceStrength(text = "") {
  const lower = String(text || "").toLowerCase();
  if (/revenue|eps|margin|cash flow|guidance|earnings|beat|miss|raise|cut|contract|approval|regulatory|inventory|demand|매출|eps|마진|현금흐름|가이던스|실적|상향|하향|계약|승인|규제|재고|수요/.test(lower)) return 90;
  if (/analyst|price target|upgrade|downgrade|sector|etf|competitor|product|policy|rate|inflation|목표주가|상향|하향|섹터|경쟁사|제품|정책|금리|물가/.test(lower)) return 70;
  if (/rumor|reportedly|shares|stock moves|interest|ai 기대|루머|주가|관심|기대감/.test(lower)) return 42;
  return 55;
}

function newsGuidanceSignalScore(company, scores) {
  const narrative = getNarrative(company);
  const evidence = [...(narrative.positives || []), ...(narrative.negatives || [])].filter(Boolean);
  const evidenceStrength = evidence.length ? clamp(evidence.reduce((sum, item) => sum + newsEvidenceStrength(item), 0) / evidence.length) : 55;
  const positiveTilt = clamp(50 + ((narrative.positives || []).length - (narrative.negatives || []).length) * 8);
  return clamp(scores.guidance * 0.42 + scores.growth * 0.22 + scores.profitability * 0.1 + (100 - scores.companyRisk) * 0.08 + evidenceStrength * 0.1 + positiveTilt * 0.08);
}

function companyQualityScore(company, scores) {
  const longTerm = longTermGrowthAssessment(company, scores);
  if (longTerm.isSmallMid) {
    return clamp(
      scores.growth * 0.26 +
        scores.fundamentals * 0.2 +
        scores.guidance * 0.17 +
        longTerm.companyGrowth * 0.17 +
        longTerm.fieldGrowth * 0.1 +
        scores.profitability * 0.05 +
        (100 - scores.companyRisk) * 0.05,
    );
  }
  return clamp(scores.growth * 0.22 + scores.profitability * 0.22 + scores.fundamentals * 0.28 + scores.guidance * 0.12 + (100 - scores.companyRisk) * 0.16);
}

function macroRatesScore(scores) {
  return clamp(scores.macroRegime * 0.55 + scores.rateSensitivity * 0.45);
}

function sectorFlowScore(scores) {
  return clamp(scores.sectorMomentum * 0.6 + scores.cycleFit * 0.4);
}

function valuationPressureScore(company, scores) {
  const durationPenalty = Math.max(0, company.sensitivity.duration) * 18;
  const growthPremiumPenalty = Math.max(0, scores.growth - 75) * 0.28;
  const profitabilitySupport = scores.profitability * 0.14;
  const riskSupport = (100 - scores.companyRisk) * 0.18;
  return clamp(68 - durationPenalty - growthPremiumPenalty + profitabilitySupport + riskSupport);
}

function scorePillText(score) {
  return `${score}점 · ${scoreSignalLabel(score)}`;
}

function scoringBreakdown(company, scores) {
  const longTerm = longTermGrowthAssessment(company, scores);
  const companyQuality = companyQualityScore(company, scores);
  const newsGuidance = newsGuidanceSignalScore(company, scores);
  const macroRates = macroRatesScore(scores);
  const sectorFlow = sectorFlowScore(scores);
  const valuation = valuationPressureScore(company, scores);
  const weights = longTerm.isSmallMid
    ? { companyQuality: 0.4, newsGuidance: 0.2, macroRates: 0.17, sectorFlow: 0.19, valuation: 0.04 }
    : { companyQuality: 0.35, newsGuidance: 0.25, macroRates: 0.2, sectorFlow: 0.15, valuation: 0.05 };
  const composite = clamp(
    companyQuality * weights.companyQuality +
      newsGuidance * weights.newsGuidance +
      macroRates * weights.macroRates +
      sectorFlow * weights.sectorFlow +
      valuation * weights.valuation,
  );
  return { companyQuality, newsGuidance, macroRates, sectorFlow, valuation, weights, composite, longTerm };
}

function calculateComposite(scores, company = null) {
  if (!company) {
    const companyPart =
      scores.growth * 0.18 +
      scores.profitability * 0.17 +
      scores.fundamentals * 0.18 +
      scores.guidance * 0.13 +
      (100 - scores.companyRisk) * 0.09;
    const externalPart =
      scores.macroRegime * 0.08 +
      scores.rateSensitivity * 0.06 +
      scores.policyImpact * 0.04 +
      scores.sectorMomentum * 0.04 +
      scores.cycleFit * 0.03;
    return clamp(companyPart + externalPart);
  }
  return scoringBreakdown(company, scores).composite;
}

function companyPartScore(scores) {
  return clamp(
    scores.growth * 0.24 +
      scores.profitability * 0.23 +
      scores.fundamentals * 0.24 +
      scores.guidance * 0.17 +
      (100 - scores.companyRisk) * 0.12,
  );
}

function externalPartScore(scores) {
  return clamp(
    scores.macroRegime * 0.32 +
      scores.rateSensitivity * 0.24 +
      scores.policyImpact * 0.16 +
      scores.sectorMomentum * 0.16 +
      scores.cycleFit * 0.12,
  );
}

function getNarrative(company) {
  const apiReval = getCachedRevaluation(company.ticker);
  const apiNarrative = apiReval && apiReval.narrative ? apiReval.narrative : null;
  const live = liveNewsNarrative(company);
  const fallback = latestRevaluationNotes[company.ticker] || `${company.sector}의 최신 뉴스, 공시, 매크로, 섹터 흐름을 반영해 재평가했습니다.`;
  const staticNarrative = scoringNarratives[company.ticker];
  if (apiNarrative) {
    return {
      positives: [...(apiNarrative.positives || []), ...(live.positives || [])].filter(Boolean),
      negatives: [...(apiNarrative.negatives || []), ...(live.negatives || [])].filter(Boolean),
      conflict: apiNarrative.conflict || live.conflict || `${company.name} 뉴스와 외부 환경을 분리해 반영했습니다.`,
    };
  }
  if (staticNarrative) {
    return {
      positives: [...staticNarrative.positives, ...(live.positives || [])].filter(Boolean),
      negatives: [...staticNarrative.negatives, ...(live.negatives || [])].filter(Boolean),
      conflict: `${staticNarrative.conflict} 최신 헤드라인이 들어오면 긍정/부정 근거를 분리해 점수 설명을 갱신합니다.`,
    };
  }
  return {
    positives: [...(live.positives?.length ? live.positives : [`${company.name}의 핵심 사업과 섹터 수요를 반영했습니다.`]), fallback],
    negatives: live.negatives?.length ? live.negatives : ["금리, 물가, 섹터 상대강도 변화는 외부 환경 점수의 할인 요인으로 반영됩니다."],
    conflict:
      live.conflict ||
      `${company.name}의 개별 뉴스(실적/가이던스/공시)와 ${company.sector} 관련 섹터·매크로 요인을 분리해 반영했습니다. 긍정 뉴스가 있어도 금리/섹터 환경이 불리하면 composite score 상승폭은 제한됩니다.`,
  };
}

function getLatestRevaluationNote(company) {
  const apiReval = getCachedRevaluation(company.ticker);
  if (apiReval && typeof apiReval.note === "string" && apiReval.note.trim()) return apiReval.note.trim();
  return latestRevaluationNotes[company.ticker] || `${company.sector}의 최신 뉴스와 거시 환경을 반영해 기본 점수를 업데이트했습니다.`;
}

function formatEvidenceHeadline(item) {
  if (!item) return "";
  const title = item.titleKo || item.title || "제목 확인 필요";
  const source = item.source || "News";
  const published = item.published ? `, ${item.published}` : "";
  return `"${title}" (${source}${published})`;
}

function classifyHeadlineTone(title = "") {
  const text = String(title || "").toLowerCase();
  const positive = ["beat", "beats", "raises", "raise", "guidance up", "upgrade", "record", "surge", "wins", "contract", "partnership", "approval", "reaffirm", "buyback"];
  const negative = ["miss", "misses", "cuts", "cut", "guidance down", "downgrade", "lawsuit", "sec", "probe", "fraud", "recall", "layoff", "warns", "weak", "drops", "plunge"];
  if (positive.some((term) => text.includes(term))) return "positive";
  if (negative.some((term) => text.includes(term))) return "negative";
  return "mixed";
}

function liveNewsNarrative(company) {
  const cache = newsEvidenceCache[company.ticker] || {};
  const companyItems = (cache.company || []).slice(0, 3);
  const relatedItems = (cache.related || []).slice(0, 3);
  const positives = [];
  const negatives = [];

  companyItems.forEach((item) => {
    const tone = classifyHeadlineTone(item.titleKo || item.title || "");
    const headline = formatEvidenceHeadline(item);
    if (tone === "positive") positives.push(`회사 뉴스(긍정): ${headline}를 growth/guidance에 우호 요인으로 반영했습니다.`);
    else if (tone === "negative") negatives.push(`회사 뉴스(부정): ${headline}를 guidance/company risk 할인 요인으로 반영했습니다.`);
    else positives.push(`회사 뉴스: ${headline}를 점수 근거로 참고했습니다.`);
  });

  relatedItems.forEach((item) => {
    const tone = classifyHeadlineTone(item.titleKo || item.title || "");
    const headline = formatEvidenceHeadline(item);
    if (tone === "positive") positives.push(`섹터/매크로(긍정): ${headline}를 external environment에 우호적으로 반영했습니다.`);
    else if (tone === "negative") negatives.push(`섹터/매크로(부정): ${headline}를 macro/sector 점수 할인 근거로 반영했습니다.`);
    else negatives.push(`섹터/매크로: ${headline}를 외부 환경 근거로 참고했습니다.`);
  });

  const conflict =
    positives.length && negatives.length
      ? "최신 헤드라인에서 긍정/부정 요인이 동시에 관측되어, 회사 점수와 외부 환경 점수를 분리해 상충 요인을 반영했습니다."
      : "";

  return { positives, negatives, conflict };
}

function refreshDetailRationale(company) {
  if (currentPage !== "detail" || selectedTicker !== company.ticker) return;
  const scores = companyScores(company);
  const composite = calculateComposite(scores, company);
  renderCompositeSummary(company, scores, composite);
  renderFactorSections(company, scores);
  renderMemo(company, scores, composite);
}

function scoreBandText(score) {
  if (score >= 75) return "강함";
  if (score >= 60) return "우호";
  if (score >= 45) return "중립";
  return "부담";
}

function factorNarrative(key, company, scores) {
  const narrative = getNarrative(company);
  const apiReval = getCachedRevaluation(company.ticker);
  const apiEvidence = apiReval && apiReval.evidenceByFactor ? apiReval.evidenceByFactor[key] : null;
  const evidenceHeadline = Array.isArray(apiEvidence) && apiEvidence.length ? apiEvidence[0] : "";
  const positive = narrative.positives[0] || evidenceHeadline || latestRevaluationNotes[company.ticker] || company.profile;
  const negative = narrative.negatives[0] || "금리와 섹터 흐름은 점수의 할인 요인입니다.";
  const explainPositive = (text) => explainNewsReason(text, "positive");
  const explainNegative = (text) => explainNewsReason(text, "negative");
  const macroEvidence = macroEvidenceText(company);
  const longTerm = longTermGrowthAssessment(company, scores);
  const longTermEvidence = longTerm.isSmallMid
    ? `${longTerm.theme.label}: ${longTerm.theme.opportunity} 회사 장기 성장성 ${longTerm.companyGrowth}점, 분야 성장성 ${longTerm.fieldGrowth}점으로 함께 봅니다.`
    : `${company.name}의 장기 평가는 현재 수요, 현금흐름, 경쟁우위, 섹터 성장성을 함께 확인합니다.`;
  const longTermConflict = longTerm.isSmallMid
    ? `${longTerm.conversionRisk} 그래서 중소형 성장주는 단기 적자만으로 배제하지 않되, 자금조달·희석·상용화 리스크를 별도로 할인합니다.`
    : "장기 성장성은 단기 뉴스보다 반복 매출, 현금흐름, 경쟁우위가 실제로 이어지는지를 더 중요하게 봅니다.";
  const map = {
    growth: {
      evidence: [positive, explainPositive(positive), longTermEvidence],
      conflict: `${explainNegative(negative)} ${longTerm.isSmallMid ? longTermConflict : "따라서 성장 뉴스가 있어도 실제 수요와 마진이 함께 확인되는지가 최종 판단의 핵심입니다."}`,
    },
    profitability: {
      evidence: [narrative.positives[1] || positive, explainPositive(narrative.positives[1] || positive)],
      conflict: `${explainNegative(negative)} 매출 성장이 좋아도 비용 증가나 가격 경쟁이 같이 나오면 수익성 판단은 보수적으로 봅니다.`,
    },
    fundamentals: {
      evidence: [positive, explainPositive(positive), longTermEvidence],
      conflict: longTerm.isSmallMid
        ? `${longTermConflict} 장기 시장이 커져도 회사가 점유율, 고객 유지율, 마진 개선을 증명하지 못하면 펀더멘탈 점수는 제한됩니다.`
        : "최종 판단은 일회성 뉴스인지, 반복 매출·현금흐름·경쟁우위처럼 구조적 체력을 높이는 변화인지로 나눠 봅니다.",
    },
    guidance: {
      evidence: [getLatestRevaluationNote(company) || positive, explainPositive(getLatestRevaluationNote(company) || positive), longTermEvidence],
      conflict: `${explainNegative(negative)} 긍정 뉴스와 부정 뉴스가 같이 있을 때는 다음 분기 매출·마진 가시성을 보되, 중소형 성장주는 장기 시장 확대와 수익성 전환 경로가 훼손됐는지도 함께 봅니다.`,
    },
    companyRisk: {
      evidence: [negative, explainNegative(negative)],
      conflict: `${explainPositive(positive)} 다만 긍정 뉴스가 있어도 규제, 밸류에이션 부담, 재무 부담이 크면 리스크 판단은 남겨둡니다.`,
    },
    macroRegime: {
      evidence: [macroEvidence, macroReasonText(company)],
      conflict: "회사 뉴스가 좋아도 물가·금리·경기 방향이 불리하면 밸류에이션이나 수요 기대가 눌릴 수 있어 최종 판단을 보수적으로 둡니다.",
    },
    rateSensitivity: {
      evidence: [`10년물 금리: ${macroState.tenYear.value} · ${macroState.tenYear.trend}`, rateReasonText(company)],
      conflict: company.sensitivity.duration > 0.7 ? "장기 성장주는 좋은 실적 뉴스가 나와도 금리 상승이 미래 현금흐름의 현재가치를 낮춰 밸류에이션을 압박할 수 있습니다." : "금리 상승이 모든 종목에 악재는 아닙니다. 은행·에너지·현금흐름 우량주는 상대적으로 방어적일 수 있습니다.",
    },
    policyImpact: {
      evidence: [policyReasonText(company), explainNegative(narrative.negatives[1] || negative)],
      conflict: "정책 뉴스는 수요를 키우는 지원책과 비용을 높이는 규제가 동시에 나올 수 있어, 어느 쪽이 실적에 더 직접적인지로 최종 판단합니다.",
    },
    sectorMomentum: {
      evidence: [sectorMomentumText(company), explainPositive(positive)],
      conflict: "개별 기업 뉴스가 좋아도 같은 섹터에서 자금이 빠지면 주가 반응이 약해질 수 있습니다. 반대로 섹터 자금 유입은 개별 뉴스의 힘을 키울 수 있습니다.",
    },
    cycleFit: {
      evidence: [cycleReasonText(company), getLatestRevaluationNote(company) || positive, longTermEvidence],
      conflict: longTerm.isSmallMid
        ? `현재 경기 국면과 사업모델이 맞으면 좋은 뉴스가 더 오래 반영될 수 있습니다. 특히 ${longTerm.theme.label} 분야의 구조 성장이 유지되면 단기 변동성보다 장기 채택률을 더 중요하게 봅니다.`
        : "현재 경기 국면과 사업모델이 맞으면 좋은 뉴스가 더 오래 반영될 수 있고, 어긋나면 같은 뉴스라도 지속성을 낮게 봅니다.",
    },
  };
  return map[key];
}

function explainNewsReason(text = "", fallbackTone = "mixed") {
  const raw = String(text || "").trim();
  const lower = raw.toLowerCase();
  if (/record|growth|surge|beat|raise|strong|기록|성장|급증|상향|호조|강세/.test(lower)) {
    return "기사에 매출 성장, 실적 호조, 가이던스 상향처럼 수요와 이익 기대를 높이는 표현이 들어 있어 긍정 근거로 봅니다.";
  }
  if (/valuation|stands out|undervalued|discount|가치|저평가|두드러/.test(lower)) {
    return "기사에 밸류에이션 매력이나 저평가 가능성을 시사하는 표현이 있어 긍정 근거로 봅니다.";
  }
  if (/approval|contract|partnership|order|승인|계약|수주|파트너십/.test(lower)) {
    return "기사에 승인, 계약, 수주, 파트너십처럼 향후 매출 가시성을 높일 수 있는 이벤트가 들어 있습니다.";
  }
  if (/miss|cut|weak|drop|plunge|downgrade|lawsuit|probe|recall|부진|하향|약세|급락|소송|조사|리콜/.test(lower)) {
    return "기사에 실적 부진, 가이던스 하향, 약세, 조사·소송처럼 리스크를 키우는 표현이 들어 있어 부정 근거로 봅니다.";
  }
  if (/inflation|rate|yield|cost|margin pressure|금리|물가|비용|마진 압박|국채/.test(lower)) {
    return "기사에 금리, 물가, 비용, 마진 압박처럼 밸류에이션이나 수익성에 부담이 될 수 있는 요인이 들어 있습니다.";
  }
  if (/despite|but|however|although|불구|하지만|반면/.test(lower)) {
    return "기사 안에 긍정적인 숫자와 주의할 요인이 함께 있어 한쪽 방향으로만 보기 어렵습니다.";
  }
  if (fallbackTone === "positive") return "기사 내용이 수요, 실적, 성장 기대를 훼손하기보다 지지하는 방향이라 긍정 근거로 봅니다.";
  if (fallbackTone === "negative") return "기사 내용이 비용, 수요 둔화, 규제, 밸류에이션 부담을 키울 수 있어 부정 근거로 봅니다.";
  return "기사 내용만으로 방향성이 뚜렷하지 않아 긍정 요인과 주의 요인을 함께 확인해야 합니다.";
}

function macroEvidenceText(company) {
  return `CPI ${macroState.cpi.value}, 10년물 금리 ${macroState.tenYear.value}, 경기/유가 지표 ${macroState.ism.value}`;
}

function macroReasonText(company) {
  if (company.sensitivity.duration > 0.7) return "이 종목은 미래 성장 기대가 밸류에이션에 많이 반영되는 편이라 물가와 장기금리가 높을수록 부담이 커집니다.";
  if (company.sensitivity.cyclical > 0.65) return "이 종목은 경기와 소비 흐름에 민감해 물가·유가가 수요나 마진을 흔들 수 있습니다.";
  return "이 종목은 매크로 변화의 직접 영향은 제한적이지만, 시장 전체 할인율과 섹터 선호 변화에는 영향을 받을 수 있습니다.";
}

function rateReasonText(company) {
  if (company.sensitivity.duration > 0.7) return "금리가 높아지면 먼 미래의 성장 기대를 현재 가치로 할인하는 폭이 커져 고성장주의 멀티플이 압박받을 수 있습니다.";
  if (company.sensitivity.duration < 0) return "금리 상승이 일부 이자수익이나 현금흐름 방어력에는 우호적으로 작용할 수 있습니다.";
  return "금리 변화의 영향은 중간 수준이며, 실적과 현금흐름이 금리 부담을 상쇄하는지가 중요합니다.";
}

function policyReasonText(company) {
  if (company.sensitivity.policy > 0.7) return `${company.sector}는 규제, 보조금, 정부 지출 변화가 실적 기대에 직접 영향을 줄 수 있는 업종입니다.`;
  return `${company.sector}는 정책 변화의 직접 영향보다 수요, 마진, 경쟁 구도가 더 중요한 업종입니다.`;
}

function sectorMomentumText(company) {
  const matched = sectors.find((item) => company.sector.includes(item.name) || item.name.includes(company.sector.split(" ")[0]));
  if (matched) return `${matched.name} 섹터는 ${matched.cycle} 흐름을 보이고 있습니다.`;
  return `${company.sector} 관련 동종 업종의 뉴스와 자금 흐름을 함께 봅니다.`;
}

function cycleReasonText(company) {
  if (company.sensitivity.cyclical > 0.65) return "이 종목은 경기 확장, 소비 회복, 기업 투자 증가가 실적 기대를 키울 수 있는 경기민감 성격이 강합니다.";
  if (company.sensitivity.cyclical < 0.35) return "이 종목은 경기 변동보다 구조적 수요나 방어적 현금흐름이 더 중요한 편입니다.";
  return "이 종목은 경기 흐름과 구조적 성장 요인이 함께 작용하므로 어느 쪽 신호가 더 강한지 확인해야 합니다.";
}

function buildTimeline(company) {
  const today = new Date().toISOString().slice(0, 10);
  const latestNote = getLatestRevaluationNote(company) || `${company.sector}의 최신 뉴스, 금리, 정책, 섹터 상대강도를 반영해 기본 점수를 다시 산정했습니다.`;
  const base = [
    {
      type: "company",
      title: `${company.ticker} 최신 뉴스 기반 점수 재평가`,
      date: today,
      source: "Latest news / filings / macro dashboard",
      summary: latestNote,
    },
    {
      type: "macro",
      title: "거시·금리·섹터 환경 반영",
      date: today,
      source: "Market news / rates / sector rotation",
      summary: "최근 CPI/금리/유가/섹터 상대강도 변화가 종목 민감도에 유리한지 불리한지 분리해 external environment 점수에 반영했습니다.",
    },
    {
      type: "company",
      title: `${company.ticker} 실적 가이던스 반영`,
      date: today,
      source: "Company guidance",
      summary: `${company.sector} 내 수요 전망, 마진 방어력, 재고 정상화 속도를 반영해 회사 자체 점수를 갱신했습니다.`,
    },
    {
      type: "macro",
      title: "FOMC와 장기금리 변화 반영",
      date: today,
      source: "FRED / Federal Reserve",
      summary: `금리 레벨과 인플레이션 둔화 속도를 ${company.name}의 금리 민감도 프로필에 매핑했습니다.`,
    },
    {
      type: "sector",
      title: `${company.sector} 섹터 상대강도 업데이트`,
      date: today,
      source: "Sector ETF model",
      summary: "섹터 ETF 상대 성과와 경기 민감도를 결합해 섹터 모멘텀 및 사이클 적합도를 재평가했습니다.",
    },
  ];
  return [...(revisions[company.ticker]?.events || []), ...base];
}

function factorLabel(key) {
  return {
    growth: "성장성",
    profitability: "수익성",
    fundamentals: "펀더멘탈",
    guidance: "가이던스",
    companyRisk: "기업 리스크",
    macroRegime: "매크로 레짐",
    rateSensitivity: "금리 민감도",
    policyImpact: "정책 영향",
    sectorMomentum: "섹터 모멘텀",
    cycleFit: "사이클 적합도",
  }[key];
}

function factorDetail(key, company, scores) {
  const value = scores[key];
  const band = value >= 75 ? "높은 점수" : value >= 55 ? "중간 점수" : "낮은 점수";
  const narrative = factorNarrative(key, company, scores);
  const longTerm = longTermGrowthAssessment(company, scores);
  const growthLens = longTerm.isSmallMid
    ? `중소형 성장주 보정: 회사 장기 성장성 ${longTerm.companyGrowth}점, 분야 성장성 ${longTerm.fieldGrowth}점입니다. ${longTerm.conversionRisk}`
    : `장기 성장성 점검: ${company.sector} 내 수요 지속성과 현금흐름 경쟁력을 함께 봅니다.`;
  const details = {
    growth: {
      reason: `${company.name}의 성장성은 ${company.sector} 내 수요 확장, 제품 채택 속도, 최근 가이던스 신뢰도를 반영해 ${value}점으로 평가했습니다.`,
      drivers: [`핵심 사업 설명: ${company.profile}`, `성장 점수는 가이던스 ${scores.guidance}점과 섹터 모멘텀 ${scores.sectorMomentum}점을 함께 참고합니다.`, growthLens],
      risks: ["금리 상승, 수요 둔화, 경쟁 심화가 성장 프리미엄을 낮출 수 있습니다."],
    },
    profitability: {
      reason: `${company.name}의 수익성은 마진 방어력, 반복매출 성격, 비용 통제 여지를 반영해 ${value}점으로 평가했습니다.`,
      drivers: [`펀더멘탈 ${scores.fundamentals}점과 리스크 ${scores.companyRisk}점을 함께 보며 수익의 질을 판단합니다.`, "가격 전가력과 규모의 경제가 높을수록 점수에 우호적입니다."],
      risks: ["원가 상승, 판관비 투자 확대, 가격 경쟁은 수익성 점수를 낮추는 요인입니다."],
    },
    fundamentals: {
      reason: `${company.name}의 펀더멘탈은 사업 안정성, 현금흐름 가시성, 재무 체력, 경쟁 우위를 반영해 ${value}점으로 평가했습니다.`,
      drivers: [`수익성 ${scores.profitability}점과 기업 리스크 ${scores.companyRisk}점을 함께 반영합니다.`, "방어적 현금흐름과 높은 고객 유지율은 점수에 긍정적입니다.", longTerm.isSmallMid ? `${longTerm.theme.label} 분야의 장기 성장성이 높아도, 실제 고객 확대와 수익성 전환 증거가 필요합니다.` : growthLens],
      risks: ["부채 부담, 고객 집중도, 구조적 성장 둔화는 펀더멘탈 할인 요인입니다."],
    },
    guidance: {
      reason: `${company.name}의 가이던스 점수는 경영진 전망, 수요 가시성, 다음 분기 실적 변수의 명확성을 반영해 ${value}점으로 책정했습니다.`,
      drivers: ["최근 뉴스/공시 반영 이벤트가 있으면 수요, 마진, 재고, 주문잔고 신호를 이 점수에 반영합니다.", `성장성 ${scores.growth}점과 수익성 ${scores.profitability}점이 가이던스 신뢰도 판단의 출발점입니다.`, longTerm.isSmallMid ? "중소형 성장주는 다음 분기 숫자뿐 아니라 신규 고객, 제품 채택률, 시장 침투율이 장기 가이던스를 지지하는지도 봅니다." : growthLens],
      risks: ["경영진 톤이 보수적으로 바뀌거나 비용·수요 불확실성이 커지면 점수가 낮아집니다."],
    },
    companyRisk: {
      reason: `${company.name}의 기업 리스크는 규제, 밸류에이션, 재무 부담, 경쟁 강도, 실적 변동성을 반영해 ${value}점으로 평가했습니다. 이 항목은 높을수록 부담입니다.`,
      drivers: [`${band} 구간이며, 종합 점수 계산에서는 100점에서 차감해 반영합니다.`, "초기 성장주, 경기민감주, 정책 민감 업종은 리스크 점수가 높게 나올 수 있습니다.", longTerm.isSmallMid ? "장기 성장성이 좋아도 현금 소진, 희석, 규제, 상용화 지연은 리스크 점수에서 별도로 남겨둡니다." : "대형·성숙 기업은 현금흐름 방어력과 경쟁우위 훼손 여부를 리스크의 중심으로 봅니다."],
      risks: ["리스크 점수가 높으면 좋은 뉴스가 있어도 종합 점수 상승 폭이 제한됩니다."],
    },
    macroRegime: {
      reason: `매크로 레짐 점수는 현재 금리, 물가, 경기 지표가 ${company.name}의 사업모델에 주는 방향성을 반영해 ${value}점으로 책정했습니다.`,
      drivers: [`경기 민감도 ${company.sensitivity.cyclical.toFixed(2)}, 금리 민감도 ${company.sensitivity.duration.toFixed(2)}를 사용합니다.`, "CPI 둔화와 경기 확장 신호가 동시에 확인되면 대부분 성장주에 우호적입니다."],
      risks: ["성장 둔화와 높은 금리가 동시에 나타나면 매크로 레짐 점수가 하락합니다."],
    },
    rateSensitivity: {
      reason: `금리 민감도 점수는 장기금리 변화가 ${company.name}의 밸류에이션과 자금조달 비용에 미치는 영향을 반영해 ${value}점으로 평가했습니다.`,
      drivers: [`듀레이션 민감도는 ${company.sensitivity.duration.toFixed(2)}입니다. 높을수록 금리 상승에 취약합니다.`, "현금흐름이 멀리 있는 고성장주는 금리 상승 시 할인율 부담이 커집니다."],
      risks: ["장기금리 상승, 신용 스프레드 확대, 자본조달 비용 증가는 점수 하락 요인입니다."],
    },
    policyImpact: {
      reason: `정책 영향 점수는 규제, 정부 지출, 보조금, 산업 정책이 ${company.name}에 주는 순효과를 반영해 ${value}점으로 책정했습니다.`,
      drivers: [`정책 민감도는 ${company.sensitivity.policy.toFixed(2)}입니다.`, "정책 명확성, 정부 예산, 규제 완화는 우호적으로 반영됩니다."],
      risks: ["반독점, 개인정보, 의료보험, 수출 규제처럼 업종별 정책 리스크가 커지면 점수가 낮아집니다."],
    },
    sectorMomentum: {
      reason: `섹터 모멘텀 점수는 ${company.sector}와 관련 ETF·동종 업종의 상대 강도를 반영해 ${value}점으로 평가했습니다.`,
      drivers: ["메인 페이지의 섹터 강약 그래프에서 강세 섹터일수록 이 점수에 우호적입니다.", "동종 기업의 실적 서프라이즈와 자금 유입도 반영 대상입니다."],
      risks: ["섹터 로테이션에서 소외되거나 동종 기업 가이던스가 약해지면 점수가 내려갑니다."],
    },
    cycleFit: {
      reason: `사이클 적합도는 현재 경기 국면이 ${company.name}의 매출·마진 구조와 얼마나 맞는지를 반영해 ${value}점으로 책정했습니다.`,
      drivers: [`경기 민감도 ${company.sensitivity.cyclical.toFixed(2)}와 업종 특성을 함께 봅니다.`, "제조업 회복, 소비 회복, 클라우드 지출 회복 등 업종별 사이클 신호를 반영합니다."],
      risks: ["현재 사이클과 사업모델이 어긋나면 뉴스가 좋아도 외부 환경 점수는 제한됩니다."],
    },
  };
  return {
    ...details[key],
    evidence: narrative.evidence,
    conflict: narrative.conflict,
  };
}

function normalizeSearchText(value) {
  return String(value || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\s._·\-&/]+/g, "");
}

function koreanAliasesForCompany(company) {
  const direct = koreanTickerAliases[company.ticker] || [];
  const haystack = `${company.sector || ""} ${company.industry || ""} ${company.profile || ""}`.toLowerCase();
  const sectorAliases = koreanSectorAliases.flatMap((group) =>
    group.terms.some((term) => haystack.includes(term.toLowerCase())) ? group.aliases : [],
  );
  const indexAliases = (company.indexes || []).flatMap((index) => {
    if (index.includes("Nasdaq")) return ["나스닥", "나스닥100", "나스닥 100"];
    if (index.includes("S&P")) return ["에스앤피", "S&P500", "에스앤피500", "대형주"];
    if (index.includes("Russell")) return ["러셀", "러셀2000", "러셀 2000", "소형주"];
    return [];
  });
  return [...new Set([...direct, ...sectorAliases, ...indexAliases])];
}

function companyIdentityText(company) {
  return [company.ticker, company.name, ...koreanAliasesForCompany(company)].join(" ");
}

function companySearchText(company) {
  return [
    company.ticker,
    company.name,
    company.sector,
    company.industry,
    company.profile,
    ...(company.indexes || []),
    ...koreanAliasesForCompany(company),
  ].join(" ");
}

function searchTokens(query) {
  return String(query || "")
    .normalize("NFKC")
    .toLowerCase()
    .split(/[\s._·\-&/]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function matchesCompanySearch(company, query) {
  const rawQuery = String(query || "").trim().toLowerCase();
  if (!rawQuery) return true;
  const normalizedQuery = normalizeSearchText(rawQuery);
  const identity = companyIdentityText(company).toLowerCase();
  const normalizedIdentity = normalizeSearchText(identity);
  const tokens = searchTokens(rawQuery).map(normalizeSearchText).filter(Boolean);
  if (identity.includes(rawQuery) || normalizedIdentity.includes(normalizedQuery)) return true;
  if (tokens.length > 1) {
    return tokens.every((token) => normalizedIdentity.includes(token));
  }
  if (normalizedQuery.length < 3) return false;
  const text = companySearchText(company).toLowerCase();
  return text.includes(rawQuery) || normalizeSearchText(text).includes(normalizedQuery);
}

function searchRelevance(company, query) {
  const rawQuery = String(query || "").trim().toLowerCase();
  if (!rawQuery) return 0;
  const normalizedQuery = normalizeSearchText(rawQuery);
  const ticker = normalizeSearchText(company.ticker);
  const name = normalizeSearchText(company.name);
  const identity = normalizeSearchText(companyIdentityText(company));
  const fullText = normalizeSearchText(companySearchText(company));
  const tokens = searchTokens(rawQuery).map(normalizeSearchText).filter(Boolean);

  if (ticker === normalizedQuery) return 1000;
  if (name === normalizedQuery) return 950;
  if (identity === normalizedQuery) return 930;
  if (name.startsWith(normalizedQuery)) return 900;
  if (identity.includes(normalizedQuery)) return 850;
  if (tokens.length > 1 && tokens.every((token) => identity.includes(token))) return 800;
  if (ticker.startsWith(normalizedQuery)) return 760;
  if (normalizedQuery.length < 3) return 0;
  if (fullText.includes(normalizedQuery)) return 300;
  return 0;
}

function selectCompany(ticker) {
  selectedTicker = ticker;
  currentPage = "detail";
  document.querySelector(".app-shell").classList.add("sidebar-closed");
  document.body.classList.remove("sidebar-open");
  document.querySelector("#sidebarToggle").setAttribute("aria-label", "종목 사이드바 열기");
  render();
}

function companyMatchesFilter(company, filterKey) {
  const filter = homeFilters.find((item) => item.key === filterKey);
  if (!filter || filter.key === "all") return true;
  const haystack = companySearchText(company).toLowerCase();
  return filter.terms.some((term) => haystack.includes(term));
}

function homeSearchMatches(company, query) {
  return matchesCompanySearch(company, query);
}

function renderHomeSearch() {
  const input = document.querySelector("#globalSearch");
  const results = document.querySelector("#globalResults");
  const filters = document.querySelector("#quickFilters");
  if (!input || !results || !filters) return;

  filters.innerHTML = homeFilters
    .map(
      (filter) => `
        <button class="quick-filter ${filter.key === activeHomeFilter ? "active" : ""}" type="button" data-home-filter="${escapeHtml(filter.key)}">
          ${escapeHtml(filter.label)}
        </button>
      `,
    )
    .join("");

  const query = input.value.trim();
  const matches = companies
    .filter((company) => {
      const filterMatches = query ? true : companyMatchesFilter(company, activeHomeFilter);
      return filterMatches && homeSearchMatches(company, query);
    })
    .map((company) => ({ company, score: calculateComposite(companyScores(company), company), relevance: searchRelevance(company, query) }))
    .sort((a, b) => b.relevance - a.relevance || b.score - a.score)
    .slice(0, 9);

  if (!matches.length) {
    results.innerHTML = `<div class="headline-placeholder">검색 결과가 없습니다. 티커, 회사명, 섹터명을 다시 입력해보세요.</div>`;
    return;
  }

  results.innerHTML = matches
    .map(
      ({ company, score }) => `
        <button class="global-result" type="button" data-ticker="${escapeHtml(company.ticker)}">
          <strong>${escapeHtml(company.ticker)} · ${escapeHtml(company.name)}</strong>
          <em>${score}</em>
          <span>${escapeHtml(company.sector)}</span>
          <p>${escapeHtml(company.profile || "섹터, 뉴스, 매크로 민감도를 기준으로 재평가합니다.")}</p>
        </button>
      `,
    )
    .join("");
}

function handleHomeSearchInput() {
  const input = document.querySelector("#globalSearch");
  if (input && input.value.trim()) {
    activeHomeFilter = "all";
  }
  renderHomeSearch();
}

function renderCompanyList() {
  const query = document.querySelector("#companySearch").value;
  const list = document.querySelector("#companyList");
  const filterChips = document.querySelector("#sidebarFilterChips");
  const folderPills = document.querySelector("#sidebarSavedFolders");
  const meta = document.querySelector("#sidebarListMeta");
  list.innerHTML = "";
  const sidebarFilters = [
    { key: "all", label: "전체" },
    { key: "saved", label: "저장" },
    ...homeFilters.filter((filter) => filter.key !== "all"),
  ];
  if (filterChips) {
    filterChips.innerHTML = sidebarFilters
      .map(
        (filter) => `
          <button class="${filter.key === activeSidebarFilter ? "active" : ""}" type="button" data-sidebar-filter="${escapeHtml(filter.key)}">
            ${escapeHtml(filter.label)}
          </button>
        `,
      )
      .join("");
  }
  if (folderPills) {
    folderPills.innerHTML = savedFolders.folders.length
      ? savedFolders.folders
          .slice(0, 5)
          .map(
            (folder) => `
              <button type="button" data-sidebar-folder="${escapeHtml(folder.id)}">
                <strong>${escapeHtml(folder.name)}</strong>
                <span>${folder.tickers.length}</span>
              </button>
            `,
          )
          .join("")
      : `<button type="button" data-sidebar-empty-folder><strong>관심종목</strong><span>0</span></button>`;
  }
  if (!universeLoaded) {
    const loading = document.createElement("div");
    loading.className = "company-item";
    loading.innerHTML = `<strong>종목 universe 로딩 중</strong><span>S&P 500, Russell 2000 추가 중</span>`;
    list.appendChild(loading);
  }

  const savedTickers = new Set(savedFolders.folders.flatMap((folder) => folder.tickers));
  const matches = companies
    .filter((company) => {
      const searchOk = matchesCompanySearch(company, query);
      const filterOk =
        activeSidebarFilter === "saved"
          ? savedTickers.has(company.ticker)
          : companyMatchesFilter(company, activeSidebarFilter);
      return searchOk && filterOk;
    })
    .map((company) => ({ company, score: calculateComposite(companyScores(company), company), relevance: searchRelevance(company, query) }))
    .sort((a, b) => {
      if (query.trim()) return b.relevance - a.relevance || b.score - a.score || a.company.ticker.localeCompare(b.company.ticker);
      const savedDelta = Number(savedTickers.has(b.company.ticker)) - Number(savedTickers.has(a.company.ticker));
      return savedDelta || b.score - a.score || a.company.ticker.localeCompare(b.company.ticker);
    })
    .slice(0, query.trim() ? 80 : 120);
  if (meta) meta.textContent = `${matches.length}개`;
  if (!matches.length) {
    const empty = document.createElement("div");
    empty.className = "company-empty";
    empty.textContent = "검색 결과가 없습니다.";
    list.appendChild(empty);
    return;
  }
  matches.forEach(({ company, score }) => {
      const button = document.createElement("button");
      button.className = `company-item ${company.ticker === selectedTicker ? "active" : ""}`;
      button.type = "button";
      const saved = savedTickers.has(company.ticker);
      button.innerHTML = `
        <span class="company-item-main">
          <strong>${company.ticker} · ${company.name}</strong>
          <span>${company.sector}</span>
        </span>
        <span class="company-item-side">
          <em>${score}</em>
          <i>${saved ? "★" : ""}</i>
        </span>
      `;
      button.addEventListener("click", () => selectCompany(company.ticker));
      list.appendChild(button);
    });
}

function renderFactorDetail(containerId, key, company, scores) {
  const detail = factorDetail(key, company, scores);
  const container = document.querySelector(containerId);
  container.innerHTML = `
    <h3>${factorLabel(key)} · ${scores[key]}점</h3>
    <p>${detail.reason}</p>
    <div class="reason-block positive">
      <strong>뉴스·지표에서 확인한 근거</strong>
      <ul>
        ${detail.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </div>
    <div class="reason-block mixed">
      <strong>최종 판단</strong>
      <p>${escapeHtml(detail.conflict)}</p>
    </div>
    <ul>
      ${detail.drivers.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      ${detail.risks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function renderFactors(containerId, scores, keys, selectedKey, onSelect) {
  const container = document.querySelector(containerId);
  container.innerHTML = "";
  keys.forEach((key) => {
    const value = scores[key];
    const row = document.createElement("button");
    row.type = "button";
    row.className = `factor-row ${key === selectedKey ? "active" : ""}`;
    row.innerHTML = `
      <label>${factorLabel(key)}</label>
      <strong>${value}</strong>
      <div class="mini-meter"><span style="width:${value}%"></span></div>
    `;
    row.addEventListener("click", () => onSelect(key));
    container.appendChild(row);
  });
}

function renderFactorSections(company, scores) {
  renderFactors("#companyScores", scores, companyFactorKeys, selectedCompanyFactor, (key) => {
    selectedCompanyFactor = key;
    renderFactorSections(company, scores);
  });
  renderFactors("#environmentScores", scores, environmentFactorKeys, selectedEnvironmentFactor, (key) => {
    selectedEnvironmentFactor = key;
    renderFactorSections(company, scores);
  });
  renderFactorDetail("#companyFactorDetail", selectedCompanyFactor, company, scores);
  renderFactorDetail("#environmentFactorDetail", selectedEnvironmentFactor, company, scores);
}

function renderTimeline(company) {
  const timeline = document.querySelector("#timeline");
  timeline.innerHTML = "";
  buildTimeline(company).forEach((event) => {
    const item = document.createElement("article");
    item.className = "event";
    item.innerHTML = `
      <header>
        <h3>${event.title}</h3>
        <span class="pill">${event.date}</span>
      </header>
      <p><strong>${event.source}</strong> · ${event.summary}</p>
    `;
    timeline.appendChild(item);
  });
}

function renderMacro(containerId = "#macroGrid") {
  const grid = document.querySelector(containerId);
  if (!grid) return;
  grid.innerHTML = "";
  if (containerId === "#overviewMacroGrid") {
    grid.classList.add("macro-report-grid");
    const reports = Array.isArray(macroReports) ? macroReports : [];
    if (!reports.length) {
      grid.innerHTML = `<div class="headline-placeholder">기존 경제 보고서를 유지 중입니다. 새 리포트가 확인되면 자동으로 교체됩니다.</div>`;
      return;
    }
    grid.innerHTML = reports
      .map(
        (item) => {
          const displayDate = item.releaseDate || item.publishedDate || item.date;
          const periodText = item.period || (item.releaseDate && item.date ? item.date : "");
          return `
          <article class="macro-report-card ${escapeHtml(item.tone)}" tabindex="0">
            <div>
              <span>${escapeHtml(item.name)} · 발표 ${escapeHtml(displayDate)}</span>
              <strong>${escapeHtml(item.value)}</strong>
            </div>
            <em>${escapeHtml(item.verdict)}</em>
            <p>이전 ${escapeHtml(item.previous)} · 예상 ${escapeHtml(item.consensus)}</p>
            <div class="macro-report-tooltip" role="tooltip">
              <strong>${escapeHtml(item.name)} 해석</strong>
              <p>${escapeHtml(item.reason)}</p>
              <small>발표 ${escapeHtml(displayDate)}${periodText ? ` · 대상 ${escapeHtml(periodText)}` : ""} · 실제 ${escapeHtml(item.value)} · 예상 ${escapeHtml(item.consensus)} · 이전 ${escapeHtml(item.previous)}</small>
            </div>
          </article>
        `;
        },
      )
      .join("");
    return;
  }
  grid.classList.remove("macro-report-grid");
  Object.values(macroState).forEach((item) => {
    const card = document.createElement("div");
    card.className = "macro-card";
    card.innerHTML = `
      <span>${item.label} · ${item.trend}</span>
      <strong>${item.value}</strong>
      <p>${item.interpretation}</p>
    `;
    grid.appendChild(card);
  });
}

function hasUsableMacroReports(items) {
  if (!Array.isArray(items) || items.length < 5) return false;
  const usable = items.filter((item) => item && item.name && item.value && item.value !== "N/A" && item.value !== "확인 중");
  if (usable.length < 5) return false;
  const names = usable.map((item) => String(item.name).toLowerCase());
  const hasCpi = names.some((name) => name === "cpi");
  const hasCoreCpi = names.some((name) => name.includes("core cpi"));
  const hasPpi = names.some((name) => name.includes("ppi"));
  const hasPce = names.some((name) => name.includes("pce"));
  const hasLabor = names.some((name) => name.includes("payroll") || name.includes("unemployment"));
  const hasFed = names.some((name) => name.includes("fed") || name.includes("fomc"));
  return hasCpi && hasCoreCpi && hasPpi && hasPce && hasLabor && hasFed;
}

function hasUsableMarketNews(items) {
  return (
    Array.isArray(items) &&
    items.some(
      (item) =>
        item &&
        (item.titleKo || item.title) &&
        item.published !== "기존 뉴스" &&
        item.source !== "호재야호재",
    )
  );
}

function renderMarketBrief() {
  const grid = document.querySelector("#marketBrief");
  if (!grid) return;
  grid.innerHTML = marketBriefCards
    .map(
      (item) => `
        <article class="brief-card ${escapeHtml(item.tone)}">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
          <p>${escapeHtml(item.text)}</p>
        </article>
      `,
    )
    .join("");
}

function renderCompositeSummary(company, scores, composite) {
  const narrative = getNarrative(company);
  const breakdown = scoringBreakdown(company, scores);
  const longTerm = longTermGrowthAssessment(company, scores);
  const longTermText = longTerm.isSmallMid
    ? ` 중소형 성장주 관점에서는 ${longTerm.theme.label}의 분야 성장성과 회사 장기 성장성(${longTerm.companyGrowth}점)을 함께 보되, ${longTerm.conversionRisk}`
    : "";
  document.querySelector("#compositeSummary").innerHTML = `
    <strong>${scorePillText(composite)} · 단기 ${breakdown.newsGuidance}점 · 장기 ${breakdown.companyQuality}점</strong>
    <span>${escapeHtml(`회사 품질 ${breakdown.companyQuality}점, 뉴스·가이던스 ${breakdown.newsGuidance}점, 매크로·금리 ${breakdown.macroRates}점, 섹터·자금흐름 ${breakdown.sectorFlow}점, 밸류에이션 부담 ${breakdown.valuation}점으로 나눠 봅니다. ${narrative.conflict}${longTermText}`)}</span>
  `;
}

function impactTone(value) {
  if (value > 0) return "positive";
  if (value < 0) return "negative";
  return "mixed";
}

function signedLabel(value) {
  if (value > 0) return "우호";
  if (value < 0) return "부담";
  return "중립";
}

function renderCompanyMacroImpact(company, scores) {
  const grid = document.querySelector("#macroGrid");
  grid.innerHTML = "";
  const durationImpact = company.sensitivity.duration > 0.75 ? -2 : company.sensitivity.duration < 0 ? 1 : -1;
  const inflationImpact = company.sensitivity.cyclical > 0.65 ? -1 : company.sensitivity.cyclical < 0.3 ? 1 : 0;
  const cycleImpact = company.sensitivity.cyclical > 0.65 ? 1 : company.sensitivity.cyclical < 0.3 ? -1 : 0;
  const policyImpact = scores.policyImpact >= 60 ? 1 : scores.policyImpact <= 50 ? -1 : 0;
  const cards = [
    {
      label: `${macroState.tenYear.label} · ${macroState.tenYear.trend}`,
      value: signedLabel(durationImpact),
      tone: impactTone(durationImpact),
      text:
        durationImpact < 0
          ? `${company.name}은 장기 성장 기대가 점수에 많이 반영되는 구조라 금리 상승 시 할인율 부담이 커지고 밸류에이션 압박을 받을 수 있습니다.`
          : `${company.name}은 금리 상승에 대한 직접 밸류에이션 부담이 상대적으로 낮아, 현금흐름 방어력이나 이자수익 요인이 더 중요합니다.`,
    },
    {
      label: `${macroState.cpi.label} · ${macroState.cpi.trend}`,
      value: signedLabel(inflationImpact),
      tone: impactTone(inflationImpact),
      text:
        inflationImpact < 0
          ? `물가가 다시 끈적해지면 비용과 소비 여력이 동시에 부담이 될 수 있어 ${company.sector}의 가이던스 확신도가 낮아집니다.`
          : `물가 둔화는 마진 압박과 금리 부담을 낮춰 ${company.sector}의 수익성 또는 멀티플 회복에 도움을 줄 수 있습니다.`,
    },
    {
      label: `${macroState.ism.label} · ${macroState.ism.trend}`,
      value: signedLabel(cycleImpact),
      tone: impactTone(cycleImpact),
      text:
        cycleImpact > 0
          ? `제조업과 수요 지표가 확장 쪽으로 움직이면 ${company.name}의 매출 성장 기대와 섹터 모멘텀에 우호적으로 작용합니다.`
          : `${company.name}은 경기 확장 신호보다 제품 채택, 규제, 구조적 수요가 더 중요해 경기 지표의 영향은 제한적입니다.`,
    },
    {
      label: "Policy & Regulation",
      value: signedLabel(policyImpact),
      tone: impactTone(policyImpact),
      text:
        policyImpact < 0
          ? `${company.sector}는 정책·규제 변화에 민감합니다. 규제 리스크가 커지면 성장성보다 리스크 프리미엄이 먼저 반영될 수 있습니다.`
          : `현재 정책 환경은 ${company.name}의 사업모델에 중립 이상입니다. 정부 지출, 규제 명확성, 산업 지원책이 추가 촉매가 될 수 있습니다.`,
    },
  ];

  cards.forEach((item) => {
    const card = document.createElement("div");
    card.className = `macro-card company-impact ${item.tone}`;
    card.innerHTML = `
      <span>${item.label}</span>
      <strong>${item.value}</strong>
      <p>${item.text}</p>
    `;
    grid.appendChild(card);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderHeadlineState(container, message) {
  container.innerHTML = `<div class="headline-placeholder">${escapeHtml(message)}</div>`;
}

function newsArticleKey(item, listKey, index) {
  return `${listKey}-${index}-${String(item.url || item.title || "").slice(0, 80)}`;
}

function splitNewsSourceTitle(title = "") {
  return String(title || "").replace(/\s+-\s+[^-]+$/, "").trim();
}

function buildNewsBrief(item) {
  const title = item.titleKo || item.title || "뉴스 제목 확인 필요";
  const originalTitle = splitNewsSourceTitle(item.title || title);
  const snippet = item.snippetKo || item.snippet || "";
  const tone = classifyHeadlineTone(`${item.title || ""} ${item.snippet || ""}`);
  const toneText = tone === "positive" ? "긍정 신호" : tone === "negative" ? "부정 신호" : "중립/혼재";
  const text = `${title} ${snippet}`.toLowerCase();
  const reasonSource = snippet || title;
  const positiveReason = [];
  const negativeReason = [];
  if (/record|growth|surge|beat|raise|strong|기록|성장|급증|상향|호조|강세/.test(text)) {
    positiveReason.push("매출 성장, 실적 호조, 가이던스 상향처럼 기업의 수요나 이익 기대를 높이는 표현이 포함되어 있습니다.");
  }
  if (/valuation|stands out|undervalued|discount|가치|저평가|두드러/.test(text)) {
    positiveReason.push("밸류에이션 매력이나 저평가 가능성을 시사하는 내용이 포함되어 있습니다.");
  }
  if (/approval|contract|partnership|order|승인|계약|수주|파트너십/.test(text)) {
    positiveReason.push("승인, 계약, 수주, 파트너십처럼 향후 매출 가시성을 높일 수 있는 이벤트가 언급되어 있습니다.");
  }
  if (/miss|cut|weak|drop|plunge|downgrade|lawsuit|probe|recall|부진|하향|약세|급락|소송|조사|리콜/.test(text)) {
    negativeReason.push("실적 부진, 가이던스 하향, 주가 급락, 조사·소송처럼 리스크를 키우는 표현이 포함되어 있습니다.");
  }
  if (/inflation|rate|yield|cost|margin pressure|금리|물가|비용|마진 압박|국채/.test(text)) {
    negativeReason.push("금리, 물가, 비용, 마진 압박처럼 밸류에이션이나 수익성에 부담이 될 수 있는 요인이 언급되어 있습니다.");
  }
  if (/despite|but|however|although|불구|하지만|반면/.test(text)) {
    negativeReason.push("긍정적인 숫자와 별개로 상충 요인을 함께 언급해 해석에 주의가 필요합니다.");
  }
  const sectorHints = [];
  if (/fed|rate|yield|cpi|ppi|inflation|금리|물가|국채/.test(text)) sectorHints.push("금리·물가 민감 종목");
  if (/ai|nvidia|semiconductor|chip|software|반도체|소프트웨어/.test(text)) sectorHints.push("기술·AI");
  if (/oil|energy|crude|opec|유가|에너지/.test(text)) sectorHints.push("에너지");
  if (/bank|credit|loan|financial|은행|금융|신용/.test(text)) sectorHints.push("금융");
  if (/health|drug|fda|biotech|헬스|의료|제약|바이오/.test(text)) sectorHints.push("헬스케어");
  const affected = sectorHints.length ? [...new Set(sectorHints)].join(", ") : "시장 전체/관련 종목";
  const summary = snippet
    ? snippet
    : "공개 RSS 제목과 메타 정보를 기준으로 핵심 이슈만 요약했습니다. 원문 전체를 복제하지 않고 투자 영향 중심으로 재구성했습니다.";
  const points = [
    `핵심 이벤트: ${originalTitle || title}`,
    `기사 근거: ${reasonSource}`,
    `관련 영향: ${affected}에 직접 또는 간접 영향을 줄 수 있습니다.`,
  ];
  const reason =
    tone === "positive"
      ? positiveReason[0] || "기사에서 수요, 실적, 밸류에이션 또는 성장 기대를 높일 수 있는 표현이 확인됩니다."
      : tone === "negative"
        ? negativeReason[0] || "기사에서 비용, 수요 둔화, 규제, 실적 부진 또는 밸류에이션 부담을 키울 수 있는 표현이 확인됩니다."
        : [...positiveReason, ...negativeReason][0] || "기사에 긍정 요인과 주의 요인이 함께 있거나 방향성이 뚜렷하지 않습니다.";
  return { title, originalTitle, summary, points, affected, toneText, reason };
}

function openNewsArticle(key) {
  const item = newsArticleCache[key];
  if (!item) return;
  const brief = buildNewsBrief(item);
  const modal = document.querySelector("#newsArticleModal");
  document.querySelector("#newsArticleTitle").textContent = brief.title;
  document.querySelector("#newsArticleMeta").textContent = `${item.source || "News"} · ${item.published || "Latest"}`;
  document.querySelector("#newsArticleImage").innerHTML = item.image
    ? `<img src="${escapeHtml(item.image)}" alt="" referrerpolicy="no-referrer" />`
    : `<div>${escapeHtml(item.source || "News")}</div>`;
  document.querySelector("#newsArticleSummary").textContent = brief.summary;
  document.querySelector("#newsArticlePoints").innerHTML = brief.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("");
  document.querySelector("#newsArticleImpact").innerHTML = `
    <strong>${escapeHtml(brief.toneText)}</strong>
    <p>${escapeHtml(brief.reason)}</p>
  `;
  document.querySelector("#newsArticleSource").href = item.url || "#";
  modal.classList.remove("hidden");
}

function closeNewsArticle() {
  document.querySelector("#newsArticleModal").classList.add("hidden");
}

function renderHeadlines(container, items, listKey) {
  if (!items.length) {
    renderHeadlineState(container, "표시할 헤드라인을 찾지 못했습니다.");
    return;
  }
  const isExpanded = Boolean(expandedNewsLists[listKey]);
  container.classList.toggle("collapsed", !isExpanded && items.length > 3);
  const headlines = items
    .map(
      (item, index) => {
        const key = newsArticleKey(item, listKey, index);
        newsArticleCache[key] = item;
        const image = item.image
          ? `<div class="headline-image"><img src="${escapeHtml(item.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" /></div>`
          : `<div class="headline-image-placeholder">${escapeHtml(item.source || "News")}</div>`;
        return `
        <button class="headline" type="button" data-news-article="${escapeHtml(key)}">
          ${image}
          <div>
            <strong>${escapeHtml(item.titleKo || item.title)}</strong>
            <span>${escapeHtml(item.source)} · ${escapeHtml(item.published || "Latest")}</span>
            ${item.snippetKo || item.snippet ? `<p>${escapeHtml(item.snippetKo || item.snippet)}</p>` : ""}
          </div>
        </button>
      `;
      },
    )
    .join("");
  const toggle =
    items.length > 3
      ? `<button class="news-more-button" type="button" data-news-toggle="${escapeHtml(listKey)}" aria-label="${isExpanded ? "뉴스 접기" : "뉴스 더 보기"}" title="${isExpanded ? "뉴스 접기" : "뉴스 더 보기"}">${isExpanded ? "−" : "⋯"}</button>`
      : "";
  container.innerHTML = `${headlines}${toggle}`;
}

function renderMarketNewsTabs() {
  return `
    <div class="news-tabs" aria-label="시장 뉴스 카테고리">
      ${marketNewsCategories
        .map(
          (category) => `
            <button class="news-tab ${category.key === activeMarketNewsCategory ? "active" : ""}" type="button" data-market-news-category="${escapeHtml(category.key)}">
              ${escapeHtml(category.label)}
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderMarketNewsHeadlines(container, items, listKey) {
  const shell = document.createElement("div");
  renderHeadlines(shell, items, listKey);
  container.classList.toggle("collapsed", shell.classList.contains("collapsed"));
  container.innerHTML = `${renderMarketNewsTabs()}${shell.innerHTML}`;
}

function renderMarketNewsFromCache() {
  const container = document.querySelector("#marketNews");
  if (!container) return;
  const items = marketNewsCache[activeMarketNewsCategory] || marketNewsCache.all || defaultMarketNews;
  if (hasUsableMarketNews(items)) {
    renderMarketNewsHeadlines(container, items, `market-${activeMarketNewsCategory}`);
    return;
  }
  container.innerHTML = `${renderMarketNewsTabs()}<div class="headline-placeholder">최신 시장 뉴스를 불러오는 중입니다.</div>`;
}

function renderIndicatorState(message) {
  document.querySelector("#marketIndicators").innerHTML = `<div class="headline-placeholder">${escapeHtml(message)}</div>`;
}

async function renderMarketIndicators() {
  const container = document.querySelector("#marketIndicators");
  renderIndicatorState("유명 지수와 시장 심리 데이터를 불러오는 중입니다.");
  try {
    const response = await fetch(apiUrl("/api/indices"));
    if (!response.ok) {
      throw new Error(`Indices request failed: ${response.status}`);
    }
    const data = await response.json();
    const cards = (data.items || [])
      .map(
        (item) => `
          <article class="indicator-card ${escapeHtml(item.tone || "mixed")}">
            <span>${escapeHtml(item.name)} · ${escapeHtml(item.source || "Live")}</span>
            <strong>${escapeHtml(item.value)}</strong>
            <em>${escapeHtml(item.change)}</em>
            <p>${escapeHtml(item.note)}</p>
          </article>
        `,
      )
      .join("");
    container.innerHTML = `
      <p class="module-note">${escapeHtml(data.asOf || "Latest")} 기준 업데이트. ${escapeHtml(data.summary || "공포·탐욕지수는 CNN 7요소 구조를 참고한 자체 산식이며, 나머지 지수는 Yahoo Finance 실시간 proxy입니다.")}</p>
      ${cards}
    `;
  } catch (error) {
    renderIndicatorState("시장 지수 API 연결이 필요합니다. server.py로 실행하면 지수 카드가 표시됩니다.");
  }
}

function renderMoneyFlowState(message) {
  document.querySelector("#moneyFlow").innerHTML = `<div class="headline-placeholder">${escapeHtml(message)}</div>`;
}

async function renderMoneyFlow() {
  const container = document.querySelector("#moneyFlow");
  renderMoneyFlowState("오늘 자산군별 자금 이동 흐름을 계산하는 중입니다.");
  try {
    const response = await fetch(apiUrl("/api/flows"));
    if (!response.ok) {
      throw new Error(`Flows request failed: ${response.status}`);
    }
    const data = await response.json();
    const flowBadge = document.querySelector("#flowAsOf");
    if (flowBadge) flowBadge.textContent = data.asOf ? `ETF proxy · ${data.asOf}` : "ETF proxy · Live";
    const outflowItems = data.outflows || [];
    const linkItems = data.links || [];
    const inflowItems = data.inflows || [];
    const flowRows = [0, 1, 2]
      .map(
        (index) => `
          <div class="flow-row">
            ${outflowItems[index] ? `
              <article class="flow-node weak">
                <strong>${escapeHtml(outflowItems[index].name)} · ${escapeHtml(outflowItems[index].symbol)}</strong>
                <span>${escapeHtml(outflowItems[index].group)}</span>
                <em>${escapeHtml(outflowItems[index].changeLabel)}</em>
              </article>
            ` : `<div></div>`}
            ${linkItems[index] ? `
              <article class="flow-link">
                <strong>${escapeHtml(linkItems[index].from)} → ${escapeHtml(linkItems[index].to)}</strong>
                <span>${escapeHtml(linkItems[index].label)}</span>
                <i style="width:${Number(linkItems[index].strength) || 18}%"></i>
              </article>
            ` : `<div></div>`}
            ${inflowItems[index] ? `
              <article class="flow-node strong">
                <strong>${escapeHtml(inflowItems[index].name)} · ${escapeHtml(inflowItems[index].symbol)}</strong>
                <span>${escapeHtml(inflowItems[index].group)}</span>
                <em>${escapeHtml(inflowItems[index].changeLabel)}</em>
              </article>
            ` : `<div></div>`}
          </div>
        `,
      )
      .join("");
    container.innerHTML = `
      <p class="flow-summary">홈페이지 업데이트 관점: 유가·에너지와 방어 현금흐름이 상대적으로 강하고, 고금리에는 장기 성장·소비 민감 영역을 보수적으로 봅니다.</p>
      <p class="flow-summary">${escapeHtml(data.summary || "")}</p>
      <div class="flow-board">
        <div class="flow-board-head"><h3>상대 약세</h3><h3>이동 추정</h3><h3>상대 강세</h3></div>
        ${flowRows}
      </div>
      <p class="flow-summary">${escapeHtml(data.note || "")}</p>
    `;
  } catch (error) {
    renderMoneyFlowState("자금 흐름 API 연결이 필요합니다. server.py로 실행하면 그래프가 표시됩니다.");
  }
}

async function fetchNews(company, type, category = "") {
  const params = new URLSearchParams({ type });
  if (category) {
    params.set("category", category);
  }
  if (company) {
    params.set("ticker", company.ticker);
    params.set("name", company.name);
    params.set("sector", company.sector);
  }
  const response = await fetch(apiUrl(`/api/news?${params.toString()}`));
  if (!response.ok) {
    throw new Error(`News request failed: ${response.status}`);
  }
  return response.json();
}

async function fetchPriceSnapshot(company) {
  const response = await fetch(apiUrl(`/api/price?ticker=${encodeURIComponent(company.ticker)}&range=${encodeURIComponent(selectedPriceRange)}`));
  if (!response.ok) {
    throw new Error(`Price request failed: ${response.status}`);
  }
  return response.json();
}

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatAxisLabel(timestamp, range) {
  const date = new Date(Number(timestamp) * 1000);
  if (Number.isNaN(date.getTime())) return "";
  if (range === "1D") {
    return date.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false });
  }
  if (range === "5D") {
    return `${date.getMonth() + 1}/${date.getDate()} ${date.toLocaleTimeString("ko-KR", { hour: "2-digit", hour12: false })}시`;
  }
  if (range === "1Y") {
    return `${date.getFullYear()}.${date.getMonth() + 1}`;
  }
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function formatTooltipDate(timestamp, range) {
  const date = new Date(Number(timestamp) * 1000);
  if (Number.isNaN(date.getTime())) return "";
  const dateLabel = date.toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" });
  const timeLabel = date.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false });
  return range === "1D" || range === "5D" ? `${dateLabel} ${timeLabel}` : dateLabel;
}

function chartLabel(point, preferredDirection, bounds) {
  const edgePad = 12;
  const rectWidth = 68;
  const rectHeight = 26;
  const isLeftEdge = point.x < bounds.left + 60;
  const isRightEdge = point.x > bounds.width - bounds.right - 60;
  const desiredRectX = isRightEdge ? point.x - rectWidth - 12 : isLeftEdge ? point.x + 12 : point.x + 10;
  const aboveY = point.y - rectHeight - 12;
  const belowY = point.y + 14;
  const wantsAbove = preferredDirection === "above" || belowY > bounds.height - bounds.bottom - 8;
  const rectX = clampNumber(desiredRectX, bounds.left + edgePad, bounds.width - bounds.right - rectWidth - edgePad);
  const rectY = clampNumber(wantsAbove ? aboveY : belowY, bounds.top + edgePad, bounds.height - bounds.bottom - rectHeight - edgePad);
  return {
    textX: rectX + rectWidth / 2,
    textY: rectY + rectHeight / 2,
    rectX,
    rectY,
    rectWidth,
    rectHeight,
  };
}

function renderSparkline(history, range = selectedPriceRange) {
  if (!history.length) {
    return `<div class="price-chart-empty">주가 그래프 데이터를 불러오지 못했습니다.</div>`;
  }
  const width = 720;
  const height = 260;
  const left = 34;
  const right = 34;
  const top = 34;
  const bottom = 42;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const values = history.map((point) => point.close);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const coords = values.map((value, index) => {
    const x = left + 4 + (index / Math.max(values.length - 1, 1)) * (plotWidth - 8);
    const y = top + (1 - (value - min) / span) * plotHeight;
    return { x, y, value, timestamp: history[index].date };
  });
  const points = coords.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
  const area = `${left},${height - bottom} ${points} ${width - right},${height - bottom}`;
  const first = values[0];
  const last = values[values.length - 1];
  const tone = last >= first ? "positive" : "negative";
  const highIndex = values.indexOf(max);
  const lowIndex = values.indexOf(min);
  const high = coords[highIndex];
  const low = coords[lowIndex];
  const labelBounds = { width, height, left, right, top, bottom };
  const highLabel = chartLabel(high, "above", labelBounds);
  const lowLabel = chartLabel(low, "above", labelBounds);
  const hoverPoints = coords
    .map(
      (point) =>
        `<circle class="hover-hit" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="10" data-x="${point.x.toFixed(1)}" data-y="${point.y.toFixed(1)}" data-price="${point.value.toFixed(2)}" data-date="${escapeHtml(formatTooltipDate(point.timestamp, range))}" />`,
    )
    .join("");
  const tickIndexes = [0, Math.floor((coords.length - 1) / 3), Math.floor(((coords.length - 1) * 2) / 3), coords.length - 1].filter(
    (value, index, array) => array.indexOf(value) === index,
  );
  const ticks = tickIndexes
    .map((index) => {
      const point = coords[index];
      return `
        <g class="chart-tick">
          <line x1="${point.x.toFixed(1)}" x2="${point.x.toFixed(1)}" y1="${top}" y2="${height - bottom}" />
          <text x="${point.x.toFixed(1)}" y="${height - 12}">${escapeHtml(formatAxisLabel(point.timestamp, range))}</text>
        </g>
      `;
    })
    .join("");
  const clipId = `priceClip-${range}`;
  return `
    <svg class="price-chart ${tone}" viewBox="0 0 ${width} ${height}" role="img" aria-label="선택 기간 주가 그래프">
      <defs>
        <clipPath id="${clipId}">
          <rect x="${left}" y="${top}" width="${plotWidth}" height="${plotHeight}" rx="2" />
        </clipPath>
      </defs>
      <line class="chart-baseline" x1="${left}" x2="${width - right}" y1="${height - bottom}" y2="${height - bottom}" />
      ${ticks}
      <g clip-path="url(#${clipId})">
        <polygon points="${area}" />
        <polyline points="${points}" />
      </g>
      <g class="price-point-label high">
        <circle cx="${high.x.toFixed(1)}" cy="${high.y.toFixed(1)}" r="4" />
        <rect x="${highLabel.rectX.toFixed(1)}" y="${highLabel.rectY.toFixed(1)}" width="${highLabel.rectWidth}" height="${highLabel.rectHeight}" rx="7" />
        <text x="${highLabel.textX.toFixed(1)}" y="${highLabel.textY.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">$${max.toFixed(2)}</text>
      </g>
      <g class="price-point-label low">
        <circle cx="${low.x.toFixed(1)}" cy="${low.y.toFixed(1)}" r="4" />
        <rect x="${lowLabel.rectX.toFixed(1)}" y="${lowLabel.rectY.toFixed(1)}" width="${lowLabel.rectWidth}" height="${lowLabel.rectHeight}" rx="7" />
        <text x="${lowLabel.textX.toFixed(1)}" y="${lowLabel.textY.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">$${min.toFixed(2)}</text>
      </g>
      <g class="hover-layer">
        <line class="hover-line" x1="0" x2="0" y1="${top}" y2="${height - bottom}" />
        <circle class="hover-dot" cx="0" cy="0" r="5" />
        <g class="hover-tooltip">
          <rect x="0" y="0" width="118" height="44" rx="8" />
          <text class="hover-date" x="10" y="17"></text>
          <text class="hover-price" x="10" y="34"></text>
        </g>
      </g>
      <g class="hover-hits">
        ${hoverPoints}
      </g>
    </svg>
  `;
}

function positionChartTooltip(svg, hit) {
  const x = Number(hit.dataset.x);
  const y = Number(hit.dataset.y);
  const tooltip = svg.querySelector(".hover-tooltip");
  const tooltipWidth = 118;
  const tooltipHeight = 44;
  const viewWidth = 720;
  const viewHeight = 260;
  const tooltipX = clampNumber(x + 12, 34, viewWidth - tooltipWidth - 34);
  const tooltipY = clampNumber(y - tooltipHeight - 12, 34, viewHeight - tooltipHeight - 46);
  svg.classList.add("hovering");
  svg.querySelector(".hover-line").setAttribute("x1", x);
  svg.querySelector(".hover-line").setAttribute("x2", x);
  svg.querySelector(".hover-dot").setAttribute("cx", x);
  svg.querySelector(".hover-dot").setAttribute("cy", y);
  tooltip.setAttribute("transform", `translate(${tooltipX.toFixed(1)} ${tooltipY.toFixed(1)})`);
  tooltip.querySelector(".hover-date").textContent = hit.dataset.date || "";
  tooltip.querySelector(".hover-price").textContent = `$${Number(hit.dataset.price).toFixed(2)}`;
}

function setupPriceChartHover() {
  const svg = document.querySelector("#priceSnapshot .price-chart");
  if (!svg) return;
  const hits = [...svg.querySelectorAll(".hover-hit")];
  function nearestHit(event) {
    const rect = svg.getBoundingClientRect();
    const viewX = ((event.clientX - rect.left) / rect.width) * 720;
    return hits.reduce((nearest, hit) => {
      const distance = Math.abs(Number(hit.dataset.x) - viewX);
      return !nearest || distance < nearest.distance ? { hit, distance } : nearest;
    }, null)?.hit;
  }
  hits.forEach((hit) => {
    hit.addEventListener("pointerenter", () => positionChartTooltip(svg, hit));
    hit.addEventListener("pointermove", () => positionChartTooltip(svg, hit));
  });
  svg.addEventListener("pointermove", (event) => {
    const hit = nearestHit(event);
    if (hit) positionChartTooltip(svg, hit);
  });
  svg.addEventListener("pointerleave", () => {
    svg.classList.remove("hovering");
  });
}

function renderPriceSnapshotState(message) {
  const container = document.querySelector("#priceSnapshot");
  if (container) {
    container.innerHTML = `<div class="headline-placeholder">${escapeHtml(message)}</div>`;
  }
}

async function renderPriceSnapshot(company) {
  const tickerAtRequest = company.ticker;
  renderPriceSnapshotState(`${company.ticker} 현재 주가와 목표주가를 불러오는 중입니다.`);
  try {
    const data = await fetchPriceSnapshot(company);
    if (selectedTicker !== tickerAtRequest) return;
    const change = data.change;
    const changePercent = data.changePercent;
    const changeLabel =
      change === null || change === undefined || changePercent === null || changePercent === undefined
        ? "변동률 확인 필요"
        : `${change >= 0 ? "+" : ""}${Number(change).toFixed(2)} (${change >= 0 ? "+" : ""}${Number(changePercent).toFixed(2)}%)`;
    const tone = Number(change || 0) >= 0 ? "positive" : "negative";
    const rangeControls = priceRangeOptions
      .map(
        ([value, label]) => `
          <button class="range-button ${selectedPriceRange === value ? "active" : ""}" type="button" data-price-range="${value}" aria-pressed="${selectedPriceRange === value}">
            ${label}
          </button>
        `,
      )
      .join("");
    const targets = (data.targets || [])
      .map(
        (item) => `
          <article class="target-row">
            <span>${escapeHtml(item.bank)}</span>
            <strong>$${Number(item.target).toFixed(0)}</strong>
          </article>
        `,
      )
      .join("");
    document.querySelector("#priceSnapshot").innerHTML = `
      <section class="price-main">
        <div class="price-header">
          <div>
            <span>${escapeHtml(company.ticker)} · ${escapeHtml(data.currency || "USD")} · ${escapeHtml(data.rangeLabel || selectedPriceRange)}</span>
            <strong>${data.price ? `$${Number(data.price).toFixed(2)}` : "N/A"}</strong>
          </div>
          <em class="${tone}">${escapeHtml(changeLabel)}</em>
        </div>
        <div class="range-control" aria-label="주가 차트 기간 선택">
          ${rangeControls}
        </div>
        ${renderSparkline(data.history || [], data.range || selectedPriceRange)}
      </section>
      <section class="target-list">
        <div class="target-heading">
          <strong>은행별 목표주가</strong>
          <span>${escapeHtml(data.targetSource || "최근 공개 리포트")}${data.targetsAsOf ? ` · ${escapeHtml(data.targetsAsOf)} 기준` : ""}</span>
        </div>
        ${data.targetsRecommendation ? `<p class="module-note">컨센서스: ${escapeHtml(String(data.targetsRecommendation))}</p>` : ""}
        ${data.targetsAnalystCount ? `<p class="module-note">애널리스트 수: ${escapeHtml(String(data.targetsAnalystCount))}</p>` : ""}
        ${data.targetsNote ? `<p class="module-note">${escapeHtml(data.targetsNote)}</p>` : ""}
        ${targets || `<div class="headline-placeholder">은행별 목표주가 데이터 준비중</div>`}
      </section>
    `;
    setupPriceChartHover();
  } catch (error) {
    if (selectedTicker !== tickerAtRequest) return;
    renderPriceSnapshotState("현재 주가 API 연결이 필요합니다. server.py로 실행하면 그래프와 목표주가가 표시됩니다.");
  }
}

async function renderMarketNews() {
  const container = document.querySelector("#marketNews");
  const category = activeMarketNewsCategory;
  renderMarketNewsFromCache();
  try {
    const news = await fetchNews(null, "market", category);
    const items = news.items || [];
    if (hasUsableMarketNews(items)) {
      marketNewsCache[category] = items;
      writeStoredJson(MARKET_NEWS_STORAGE_KEY, marketNewsCache);
    }
    if (activeMarketNewsCategory === category) renderMarketNewsFromCache();
  } catch (error) {
    renderMarketNewsFromCache();
  }
  warmMarketNewsCategories();
}

async function warmMarketNewsCategories() {
  if (marketNewsWarmStarted) return;
  marketNewsWarmStarted = true;
  const categories = marketNewsCategories.map((category) => category.key).filter((key) => key !== activeMarketNewsCategory);
  await Promise.allSettled(
    categories.map(async (category) => {
      const news = await fetchNews(null, "market", category);
      const items = news.items || [];
      if (hasUsableMarketNews(items)) {
        marketNewsCache[category] = items;
      }
    }),
  );
  writeStoredJson(MARKET_NEWS_STORAGE_KEY, marketNewsCache);
}

async function renderLatestNews(company) {
  const tickerAtRequest = company.ticker;
  const companyContainer = document.querySelector("#companyNews");
  const relatedContainer = document.querySelector("#relatedNews");
  renderHeadlineState(companyContainer, `${company.ticker} 뉴스 헤드라인을 불러오는 중입니다.`);
  renderHeadlineState(relatedContainer, `${company.sector} 관련 뉴스 헤드라인을 불러오는 중입니다.`);

  try {
    const [companyNews, relatedNews] = await Promise.all([
      fetchNews(company, "company"),
      fetchNews(company, "related"),
    ]);
    if (selectedTicker !== tickerAtRequest) return;
    newsEvidenceCache[company.ticker] = {
      company: companyNews.items || [],
      related: relatedNews.items || [],
      updatedAt: new Date().toISOString(),
    };
    renderHeadlines(companyContainer, companyNews.items || [], `${company.ticker}-company`);
    renderHeadlines(relatedContainer, relatedNews.items || [], `${company.ticker}-related`);
    refreshDetailRationale(company);
  } catch (error) {
    if (selectedTicker !== tickerAtRequest) return;
    renderHeadlineState(companyContainer, "뉴스 서버 연결이 필요합니다. server.py로 실행하면 헤드라인이 표시됩니다.");
    renderHeadlineState(relatedContainer, "관련 뉴스도 같은 로컬 뉴스 서버를 통해 불러옵니다.");
  }
}

function renderSectorChart() {
  const chart = document.querySelector("#sectorChart");
  if (!chart) return;
  const sorted = [...sectors].sort((a, b) => (b.relative || 0) - (a.relative || 0));
  const enriched = sorted.map((sector, index) => {
    const relative = Number(sector.relative) || 55;
    const cycleText = sector.cycle || "";
    const match = cycleText.match(/([+-]?\d+(?:\.\d+)?)pp/);
    const relativeReturn = match ? Number(match[1]) : (relative - 55) / 2.2;
    const rateTilt = sector.rate === "Very High" ? -8 : sector.rate === "High" ? -4 : sector.rate === "Low" ? 5 : 0;
    const momentum = clampNumber(Math.round(relative + relativeReturn * 1.6 + rateTilt - index * 1.4), 12, 88);
    const state =
      relative >= 60 && momentum >= 55
        ? "leading"
        : relative >= 60 && momentum < 55
          ? "weakening"
          : relative < 60 && momentum >= 55
            ? "improving"
            : "lagging";
    const stateLabel = {
      leading: "주도",
      weakening: "둔화",
      improving: "개선",
      lagging: "약세",
    }[state];
    return { ...sector, relative, relativeReturn, momentum, state, stateLabel };
  });
  const stateGroups = {
    leading: enriched.filter((item) => item.state === "leading").slice(0, 3),
    weakening: enriched.filter((item) => item.state === "weakening").slice(0, 3),
    improving: enriched.filter((item) => item.state === "improving").slice(0, 3),
    lagging: enriched.filter((item) => item.state === "lagging").slice(0, 3),
  };
  const renderGroup = (key, title, helper) => `
    <div class="rotation-zone ${key}">
      <div class="zone-heading">
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(helper)}</span>
      </div>
      ${stateGroups[key].length
        ? stateGroups[key]
            .map(
              (item) => `
                <span class="rotation-chip" title="${escapeHtml(item.name)} · ${escapeHtml(item.cycle)} · 점수 ${item.relative}">
                  ${escapeHtml(item.etf)}
                </span>
              `,
            )
            .join("")
        : `<em>해당 없음</em>`}
    </div>
  `;
  const rows = enriched
    .map(
      (item) => `
        <tr>
          <td><strong>${escapeHtml(item.etf)}</strong><span>${escapeHtml(item.name)}</span></td>
          <td>${item.relativeReturn >= 0 ? "+" : ""}${item.relativeReturn.toFixed(1)}pp</td>
          <td>${item.momentum}</td>
          <td><span class="rotation-badge ${escapeHtml(item.state)}">${escapeHtml(item.stateLabel)}</span></td>
        </tr>
      `,
    )
    .join("");
  chart.innerHTML = `
    <p class="flow-summary">${escapeHtml(sectorSummary)}</p>
    <section class="rotation-board" aria-label="섹터 로테이션 4분면">
      ${renderGroup("improving", "개선", "약세에서 회복")}
      ${renderGroup("leading", "주도", "상대강도와 모멘텀 우위")}
      ${renderGroup("lagging", "약세", "상대강도와 모멘텀 부진")}
      ${renderGroup("weakening", "둔화", "강하지만 속도 둔화")}
    </section>
    <section class="sector-rank">
      <div class="sector-rank-head">
        <strong>섹터 순위</strong>
        <span>3개월 SPY 대비 · 모멘텀 proxy</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>섹터</th>
            <th>상대수익</th>
            <th>모멘텀</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
  `;
}

async function loadDashboard() {
  try {
    const response = await fetch(apiUrl("/api/dashboard"));
    if (!response.ok) return;
    const data = await response.json();
    const asOf = data && typeof data.asOf === "string" ? data.asOf : "";
    if (data && data.macroState) macroState = data.macroState;
    if (data && Array.isArray(data.macroReports) && hasUsableMacroReports(data.macroReports)) {
      macroReports = data.macroReports;
      writeStoredJson(MACRO_REPORT_STORAGE_KEY, macroReports);
    }
    if (data && Array.isArray(data.marketBriefCards)) marketBriefCards = data.marketBriefCards;
    if (data && data.sectors && Array.isArray(data.sectors.items)) sectors = data.sectors.items;
    if (data && data.sectors && typeof data.sectors.summary === "string") sectorSummary = data.sectors.summary;

    const briefBadge = document.querySelector("#marketBriefAsOf");
    if (briefBadge) briefBadge.textContent = asOf ? asOf : "Live";
    const stackNote = document.querySelector("#dataStackNote");
    if (stackNote && asOf) {
      stackNote.textContent = `${asOf} 기준: Google News, Yahoo Finance, FRED/BLS, 기업 실적·공시, ETF proxy를 결합해 재평가합니다.`;
    }

    renderMacro();
    renderMacro("#overviewMacroGrid");
    renderMarketBrief();
    renderSectorChart();
  } catch (error) {
    // Keep static fallback.
  }
}

function companyEventImpact(company) {
  if (company.scores.companyRisk >= 68 || company.scores.profitability < 45) {
    return {
      impact: { growth: 1, profitability: -2, fundamentals: -1, guidance: 0, companyRisk: 3 },
      summary: "성장 내러티브는 유지됐지만 수익성 전환 시점과 자금조달 비용이 핵심 리스크로 재부각됐습니다.",
    };
  }
  if (company.sensitivity.cyclical >= 0.75) {
    return {
      impact: { growth: 1, profitability: 0, fundamentals: 0, guidance: -1, companyRisk: 2 },
      summary: "수요 회복 신호는 있으나 신용 사이클과 소비 둔화 가능성이 가이던스 확신도를 낮췄습니다.",
    };
  }
  if (company.scores.profitability >= 70 && company.scores.fundamentals >= 70) {
    return {
      impact: { growth: 2, profitability: 1, fundamentals: 1, guidance: 2, companyRisk: -1 },
      summary: "매출 가시성과 마진 방어력이 확인되며 회사 자체 점수에 우호적으로 반영됐습니다.",
    };
  }
  return {
    impact: { growth: 1, profitability: 0, fundamentals: 1, guidance: 1, companyRisk: 0 },
    summary: eventTemplates.company.summary,
  };
}

function renderMemo(company, scores, composite) {
  const memo = document.querySelector("#memo");
  const narrative = getNarrative(company);
  const apiReval = getCachedRevaluation(company.ticker);
  const latestNote = getLatestRevaluationNote(company);
  const breakdown = scoringBreakdown(company, scores);
  const riskTone = scores.companyRisk >= 55 ? "리스크가 높은 편이라 점수 상승에도 확신도는 제한됩니다." : "리스크가 통제 가능한 수준이라 펀더멘탈 점수의 설명력이 높습니다.";
  const rateTone = scores.rateSensitivity < 50 ? "현재 금리 레벨은 밸류에이션에 부담입니다." : "현재 금리 환경은 비즈니스 모델에 중립 이상으로 작용합니다.";
  const policyTone = scores.policyImpact < 55 ? "정책 변수는 단기 불확실성으로 남아 있습니다." : "정책 환경은 상대적으로 우호적이거나 관리 가능한 수준입니다.";
  const sectorTone = scores.sectorMomentum >= 65 ? `${company.sector}의 상대 강도는 종합 점수를 지지합니다.` : `${company.sector}의 상대 강도는 아직 강한 확인 신호가 아닙니다.`;
  const longTerm = longTermGrowthAssessment(company, scores);
  const longTermMemo = longTerm.isSmallMid
    ? `${company.name}은 중소형 성장주 관점에서 ${longTerm.theme.label}의 구조 성장성을 함께 봅니다. 회사 장기 성장성 ${longTerm.companyGrowth}점, 분야 성장성 ${longTerm.fieldGrowth}점이며, ${longTerm.conversionRisk}`
    : `${company.name}은 장기 관점에서 시장 성장률, 경쟁우위, 반복매출·현금흐름 지속성을 함께 봅니다. 현재는 ${company.sector}의 수요 지속성과 수익성 방어력이 핵심입니다.`;
  const shortTermMemo = `단기 신호는 ${scorePillText(breakdown.newsGuidance)}입니다. 최근 뉴스·공시, 가이던스 톤, 실적 기대, 금리·CPI·FOMC, 섹터 자금 이동을 함께 봅니다. ${latestNote}`;
  const macroMemo = `매크로·금리 ${breakdown.macroRates}점입니다. CPI ${macroState.cpi.value}, 10년물 금리 ${macroState.tenYear.value}, 경기/유가 ${macroState.ism.value}를 ${company.name}의 금리 민감도 ${company.sensitivity.duration.toFixed(2)}와 경기 민감도 ${company.sensitivity.cyclical.toFixed(2)}에 연결해 봅니다. ${rateTone}`;
  const sectorMemo = `섹터·자금흐름 ${breakdown.sectorFlow}점입니다. ${sectorMomentumText(company)} ${sectorTone}`;
  const valuationMemo = `밸류에이션 부담은 ${breakdown.valuation}점입니다. 고성장 기대가 이미 가격에 많이 들어간 종목은 좋은 뉴스가 나와도 금리와 멀티플 부담 때문에 종합 점수 상승폭이 제한됩니다.`;
  const evidenceMemo = [...(narrative.positives || []), ...(narrative.negatives || [])]
    .slice(0, 4)
    .map((item) => `- ${item}`)
    .join("<br />");
  const finalMemo = `${company.name}의 현재 종합 평가는 ${scorePillText(composite)}입니다. ${composite >= 65 ? "우호적인 근거가 더 많지만, 가격·금리·실적 확인 과제는 분리해서 봅니다." : composite >= 50 ? "긍정과 부정 근거가 섞여 있어 추가 실적·가이던스 확인이 필요합니다." : "부담 요인이 우세하므로 수요 회복, 마진 개선, 리스크 완화가 확인되어야 합니다."}`;
  const filings = Array.isArray(apiReval?.filings) ? apiReval.filings.slice(0, 5) : [];
  const filingsHtml = filings.length
    ? `<ul class="memo-list">${filings
        .map(
          (item) =>
            `<li><a href="${escapeHtml(item.url || "#")}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.form || "Filing")}</a> <span>${escapeHtml(item.title || "")}</span></li>`,
        )
        .join("")}</ul>`
    : "<p>최근 공시(SEC EDGAR)를 불러오는 중이거나, 티커 매핑이 필요합니다.</p>";
  const cards = [
    ["핵심 판단", `종합 ${composite}점은 ${scoreSignalLabel(composite)} 구간입니다. 회사 품질 ${breakdown.companyQuality}점, 뉴스·가이던스 ${breakdown.newsGuidance}점, 매크로·금리 ${breakdown.macroRates}점, 섹터·자금흐름 ${breakdown.sectorFlow}점, 밸류에이션 부담 ${breakdown.valuation}점을 종합했습니다.`],
    ["단기 관점", shortTermMemo],
    ["장기 관점", longTermMemo],
    ["뉴스·공시 근거", evidenceMemo || "아직 강한 신규 뉴스 근거가 없어서 기존 유효 뉴스와 공시를 유지합니다."],
    ["거시경제 영향", macroMemo],
    ["섹터 흐름", sectorMemo],
    ["상충 요인", `${narrative.conflict} ${valuationMemo} ${riskTone}`],
    ["공시/가이던스 근거", filingsHtml],
    ["정책 요인", `정책 영향 점수는 ${scores.policyImpact}입니다. ${policyTone}`],
    ["최종 판단", finalMemo],
  ];

  memo.innerHTML = cards
    .map(([title, body]) => `<article class="memo-card"><h3>${title}</h3>${body.startsWith("<") ? body : `<p>${body}</p>`}</article>`)
    .join("");
}

function applyCompanyEvent() {
  const company = getCompany();
  const revision = ensureRevision(company.ticker);
  if (revision.applied.companyGuidance) {
    render();
    return;
  }
  const scenario = companyEventImpact(company);
  const next = { ...company.scores };
  Object.entries(scenario.impact).forEach(([key, delta]) => {
    next[key] = clamp(company.scores[key] + delta);
  });
  const event = {
    ...eventTemplates.company,
    summary: scenario.summary,
    date: new Date().toISOString().slice(0, 10),
    title: `${company.ticker} ${eventTemplates.company.title}`,
  };
  mergeScores(company, next, companyFactorKeys);
  revision.applied.companyGuidance = true;
  revision.events = [event, ...revision.events];
  render();
}

function applyMacroEvent() {
  const company = getCompany();
  const revision = ensureRevision(company.ticker);
  if (revision.applied.macroRates) {
    render();
    return;
  }
  const sector = sectors.find((item) => company.sector.includes(item.name) || item.name.includes(company.sector.split(" ")[0]));
  const rateShock = company.sensitivity.duration > 0.75 ? -4 : company.sensitivity.duration < 0 ? 3 : -1;
  const cycleBoost = company.sensitivity.cyclical > 0.65 ? 3 : 1;
  const policyMove = company.sensitivity.policy > 0.7 ? -2 : 1;
  const next = {
    ...company.scores,
    macroRegime: clamp(company.scores.macroRegime + cycleBoost),
    rateSensitivity: clamp(company.scores.rateSensitivity + rateShock),
    policyImpact: clamp(company.scores.policyImpact + policyMove),
    sectorMomentum: clamp(company.scores.sectorMomentum + ((sector?.relative || 55) > 65 ? 2 : -1)),
    cycleFit: clamp(company.scores.cycleFit + cycleBoost + rateShock / 2),
  };
  const event = {
    ...eventTemplates.macro,
    date: new Date().toISOString().slice(0, 10),
    title: `${company.ticker} ${eventTemplates.macro.title}`,
  };
  mergeScores(company, next, environmentFactorKeys);
  revision.applied.macroRates = true;
  revision.events = [event, ...revision.events];
  render();
}

function applyRevaluation() {
  const company = getCompany();
  const revision = ensureRevision(company.ticker);
  const shouldApplyCompany = !revision.applied.companyGuidance;
  const shouldApplyMacro = !revision.applied.macroRates;
  const apiReval = getCachedRevaluation(company.ticker);
  const apiImpact = apiReval && apiReval.scoreImpact && apiReval.scoreImpact.scores ? apiReval.scoreImpact : null;
  const impactScores = apiImpact ? apiImpact.scores : null;

  if (shouldApplyCompany) {
    const base = { ...company.scores };
    const next = { ...company.scores };
    if (impactScores) {
      companyFactorKeys.forEach((key) => {
        const delta = Number(impactScores[key] || 0);
        next[key] = clamp(base[key] + delta);
      });
      const summary =
        (apiImpact.reasons && apiImpact.reasons[0]) ||
        `${company.name} 최신 헤드라인/가이던스 근거로 company factors 점수를 조정했습니다.`;
      mergeScores(company, next, companyFactorKeys);
      revision.applied.companyGuidance = true;
      revision.events = [
        {
          ...eventTemplates.company,
          summary,
          date: new Date().toISOString().slice(0, 10),
          title: `${company.ticker} ${eventTemplates.company.title}`,
        },
        ...revision.events,
      ];
    } else {
      const scenario = companyEventImpact(company);
      Object.entries(scenario.impact).forEach(([key, delta]) => {
        next[key] = clamp(base[key] + delta);
      });
      mergeScores(company, next, companyFactorKeys);
      revision.applied.companyGuidance = true;
      revision.events = [
        {
          ...eventTemplates.company,
          summary: scenario.summary,
          date: new Date().toISOString().slice(0, 10),
          title: `${company.ticker} ${eventTemplates.company.title}`,
        },
        ...revision.events,
      ];
    }
  }

  if (shouldApplyMacro) {
    const base = { ...company.scores };
    if (impactScores) {
      const next = { ...company.scores };
      environmentFactorKeys.forEach((key) => {
        const delta = Number(impactScores[key] || 0);
        next[key] = clamp(base[key] + delta);
      });
      mergeScores(company, next, environmentFactorKeys);
      revision.applied.macroRates = true;
      revision.events = [
        {
          ...eventTemplates.macro,
          date: new Date().toISOString().slice(0, 10),
          title: `${company.ticker} ${eventTemplates.macro.title}`,
          summary:
            (apiImpact.reasons && apiImpact.reasons[1]) ||
            "매크로·금리·섹터 상대강도(대시보드) 기반으로 external environment 점수를 조정했습니다.",
        },
        ...revision.events,
      ];
    } else {
      const sector = sectors.find((item) => company.sector.includes(item.name) || item.name.includes(company.sector.split(" ")[0]));
      const rateShock = company.sensitivity.duration > 0.75 ? -4 : company.sensitivity.duration < 0 ? 3 : -1;
      const cycleBoost = company.sensitivity.cyclical > 0.65 ? 3 : 1;
      const policyMove = company.sensitivity.policy > 0.7 ? -2 : 1;
      const next = {
        ...company.scores,
        macroRegime: clamp(company.scores.macroRegime + cycleBoost),
        rateSensitivity: clamp(company.scores.rateSensitivity + rateShock),
        policyImpact: clamp(company.scores.policyImpact + policyMove),
        sectorMomentum: clamp(company.scores.sectorMomentum + ((sector?.relative || 55) > 65 ? 2 : -1)),
        cycleFit: clamp(company.scores.cycleFit + cycleBoost + rateShock / 2),
      };
      mergeScores(company, next, environmentFactorKeys);
      revision.applied.macroRates = true;
      revision.events = [
        {
          ...eventTemplates.macro,
          date: new Date().toISOString().slice(0, 10),
          title: `${company.ticker} ${eventTemplates.macro.title}`,
        },
        ...revision.events,
      ];
    }
  }

  render();
}

function openSaveModal(company = getCompany()) {
  const modal = document.querySelector("#saveModal");
  const select = document.querySelector("#saveFolderSelect");
  const input = document.querySelector("#saveFolderName");
  const hint = document.querySelector("#saveModalHint");
  document.querySelector("#saveModalCompany").textContent = `${company.ticker} · ${company.name} (${company.sector})`;
  if (!savedFolders.folders.length) {
    createSavedFolder("관심종목");
  }
  select.innerHTML = savedFolders.folders
    .map((folder) => `<option value="${escapeHtml(folder.id)}">${escapeHtml(folder.name)} · ${folder.tickers.length}개</option>`)
    .join("");
  const alreadySavedFolder = savedFolders.folders.find((folder) => folder.tickers.includes(company.ticker));
  select.value = alreadySavedFolder?.id || activeSavedFolderId || savedFolders.folders[0]?.id || "";
  input.value = "";
  hint.textContent = alreadySavedFolder
    ? `이미 '${alreadySavedFolder.name}' 폴더에 저장되어 있습니다. 다른 폴더에도 추가할 수 있습니다.`
    : "기존 폴더를 선택하거나 새 폴더명을 입력하면 새 폴더에 저장됩니다.";
  modal.classList.remove("hidden");
  input.focus();
}

function closeSaveModal() {
  document.querySelector("#saveModal").classList.add("hidden");
}

function submitSaveModal() {
  const company = getCompany();
  const input = document.querySelector("#saveFolderName");
  const select = document.querySelector("#saveFolderSelect");
  const newFolderName = input.value.trim();
  const folder = newFolderName ? createSavedFolder(newFolderName) : getSavedFolder(select.value);
  if (!folder) return;
  saveTickerToFolder(company.ticker, folder.id);
  closeSaveModal();
  render();
}

function renderSaveButton(company) {
  const button = document.querySelector("#saveTickerButton");
  if (!button) return;
  const saved = isTickerSaved(company.ticker);
  button.innerHTML = saved ? `<span aria-hidden="true">★</span> 저장됨` : `<span aria-hidden="true">☆</span> 저장`;
  button.classList.toggle("saved", saved);
}

function renderMyPage() {
  const folderList = document.querySelector("#savedFolderList");
  const companyList = document.querySelector("#savedCompanyList");
  const overview = document.querySelector("#savedOverview");
  const title = document.querySelector("#savedFolderTitle");
  const count = document.querySelector("#savedFolderCount");
  if (!folderList || !companyList) return;
  if (!savedFolders.folders.length) {
    if (overview) {
      overview.innerHTML = `
        <article class="saved-hero-card empty">
          <span>MY WATCHLIST</span>
          <strong>아직 저장한 종목이 없습니다</strong>
          <p>관심 종목을 저장하면 등락, 점수, 미니 그래프를 한 번에 볼 수 있습니다.</p>
        </article>
      `;
    }
    folderList.innerHTML = `<div class="headline-placeholder">아직 폴더가 없습니다. 폴더를 만들고 관심 종목을 저장해보세요.</div>`;
    companyList.innerHTML = `<div class="empty-saved">저장된 종목이 없습니다.</div>`;
    title.textContent = "저장 종목";
    count.textContent = "0개";
    return;
  }
  if (!getSavedFolder(activeSavedFolderId)) activeSavedFolderId = savedFolders.folders[0].id;
  const activeFolder = getSavedFolder(activeSavedFolderId);
  const activeCompanies = activeFolder.tickers.map((ticker) => getCompany(ticker)).filter(Boolean);
  const activeScores = activeCompanies.map((company) => ({ company, scores: companyScores(company) }));
  const averageScore = activeScores.length
    ? Math.round(activeScores.reduce((sum, item) => sum + calculateComposite(item.scores, item.company), 0) / activeScores.length)
    : 0;
  const positiveCount = activeScores.filter((item) => savedPerformance(item.company, item.scores).tone === "positive").length;
  const strongest = activeScores
    .map((item) => ({ ...item, composite: calculateComposite(item.scores, item.company) }))
    .sort((a, b) => b.composite - a.composite)[0];
  if (overview) {
    overview.innerHTML = `
      <article class="saved-hero-card">
        <span>MY WATCHLIST</span>
        <strong>${escapeHtml(activeFolder.name)}</strong>
        <p>${activeFolder.tickers.length}개 종목을 추적 중입니다. 가격 흐름, 등락, 리서치 점수를 한 화면에서 확인합니다.</p>
      </article>
      <article class="saved-stat-card">
        <span>평균 점수</span>
        <strong>${averageScore || "N/A"}</strong>
        <em>${averageScore ? scoreSignalLabel(averageScore) : "저장 필요"}</em>
      </article>
      <article class="saved-stat-card">
        <span>상승 우위</span>
        <strong>${positiveCount}/${activeFolder.tickers.length || 0}</strong>
        <em>1일 등락 기준</em>
      </article>
      <article class="saved-stat-card">
        <span>최고 점수</span>
        <strong>${strongest ? strongest.company.ticker : "N/A"}</strong>
        <em>${strongest ? `${strongest.composite}점` : "종목 없음"}</em>
      </article>
    `;
  }
  folderList.innerHTML = savedFolders.folders
    .map(
      (folder) => `
        <article class="saved-folder ${folder.id === activeFolder.id ? "active" : ""}">
          <button type="button" data-saved-folder="${escapeHtml(folder.id)}">
            <strong>${escapeHtml(folder.name)}</strong>
            <span>${folder.tickers.length}개 종목</span>
          </button>
          <button class="folder-delete" type="button" data-delete-folder="${escapeHtml(folder.id)}" aria-label="${escapeHtml(folder.name)} 폴더 삭제">×</button>
        </article>
      `,
    )
    .join("");
  title.textContent = activeFolder.name;
  count.textContent = `${activeFolder.tickers.length}개`;
  if (!activeFolder.tickers.length) {
    companyList.innerHTML = `<div class="empty-saved">이 폴더에는 아직 저장된 종목이 없습니다.</div>`;
    return;
  }
  companyList.innerHTML = activeCompanies
    .map((company) => {
      const scores = companyScores(company);
      const composite = calculateComposite(scores, company);
      const performance = savedPerformance(company, scores);
      const breakdown = scoringBreakdown(company, scores);
      return `
        <article class="saved-company-card">
          <button class="saved-company-main" type="button" data-saved-ticker="${escapeHtml(company.ticker)}">
            <div class="saved-company-info">
              <div class="saved-company-title-row">
                <strong>${escapeHtml(company.ticker)}</strong>
                <span>${escapeHtml(company.name)}</span>
              </div>
              <p>${escapeHtml(company.sector)}</p>
              <div class="saved-company-tags">
                <span>단기 ${breakdown.newsGuidance}</span>
                <span>장기 ${breakdown.companyQuality}</span>
                <span>${scoreSignalLabel(composite)}</span>
              </div>
            </div>
            <div class="saved-market-cell">
              ${renderMiniSparkline(performance.values, performance.tone)}
              <small>${escapeHtml(performance.label)}</small>
            </div>
            <div class="saved-price-cell">
              <strong>${escapeHtml(performance.price)}</strong>
              <span class="${performance.tone}">${escapeHtml(performance.change)}</span>
            </div>
            <em>${composite}</em>
          </button>
          <button class="remove-saved" type="button" data-remove-saved="${escapeHtml(company.ticker)}" data-folder-id="${escapeHtml(activeFolder.id)}">제거</button>
        </article>
      `;
    })
    .join("");
  hydrateSavedQuotes(activeFolder);
}

function render() {
  const isOverview = currentPage === "overview";
  const isMyPage = currentPage === "myPage";
  document.querySelector("#overviewPage").classList.toggle("hidden", !isOverview);
  document.querySelector("#detailPage").classList.toggle("hidden", isOverview || isMyPage);
  document.querySelector("#myPage").classList.toggle("hidden", !isMyPage);
  renderCompanyList();

  if (isOverview) {
    renderHomeSearch();
    renderMarketBrief();
    renderMacro("#overviewMacroGrid");
    renderSectorChart();
    renderMarketIndicators();
    renderMoneyFlow();
    renderMarketNews();
    return;
  }

  if (isMyPage) {
    renderMyPage();
    return;
  }

  const company = getCompany();
  ensureRevaluation(company);
  const scores = companyScores(company);
  const composite = calculateComposite(scores, company);
  const baseComposite = calculateComposite(applyGrowthEvaluationFramework(company, company.scores), company);
  const delta = composite - baseComposite;
  const revision = revisions[company.ticker];
  const revaluationButton = document.querySelector("#applyRevaluation");

  document.querySelector("#companyTitle").textContent = `${company.ticker} · ${company.name}`;
  document.querySelector("#companySubtitle").textContent = `${company.sector} · ${company.profile}`;
  document.querySelector("#compositeScore").textContent = composite;
  document.querySelector("#scoreDelta").textContent = `${delta >= 0 ? "+" : ""}${delta}`;
  document.querySelector("#scoreDelta").style.color = delta >= 0 ? "var(--green)" : "var(--red)";
  renderCompositeSummary(company, scores, composite);
  document.querySelector("#compositeMeter").style.width = `${composite}%`;
  const apiReval = getCachedRevaluation(company.ticker);
  const updatedAt = (apiReval && apiReval.asOf) || new Date().toISOString().slice(0, 10);
  document.querySelector("#lastUpdated").textContent = `Updated ${updatedAt}`;
  const revaluationDone = Boolean(revision?.applied?.companyGuidance && revision?.applied?.macroRates);
  revaluationButton.disabled = revaluationDone;
  document.querySelector("#timelinePopover").classList.remove("open");
  document.querySelector("#timelineToggle").setAttribute("aria-expanded", "false");
  revaluationButton.innerHTML = revaluationDone ? `<span aria-hidden="true">✓</span> 재평가 반영됨` : `<span aria-hidden="true">●</span> 재평가 반영`;
  renderSaveButton(company);

  renderFactorSections(company, scores);
  renderTimeline(company);
  renderPriceSnapshot(company);
  renderCompanyMacroImpact(company, scores);
  renderLatestNews(company);
  renderMemo(company, scores, composite);
}

["input", "keyup", "change", "search", "compositionend"].forEach((eventName) => {
  document.querySelector("#companySearch").addEventListener(eventName, renderCompanyList);
  document.querySelector("#globalSearch").addEventListener(eventName, handleHomeSearchInput);
});
document.querySelector("#globalSearch").addEventListener("focus", renderHomeSearch);
document.querySelector("#sidebarToggle").addEventListener("click", () => {
  const shell = document.querySelector(".app-shell");
  const isClosed = shell.classList.toggle("sidebar-closed");
  document.body.classList.toggle("sidebar-open", !isClosed);
  document.querySelector("#sidebarToggle").setAttribute("aria-label", isClosed ? "종목 사이드바 열기" : "종목 사이드바 닫기");
});
document.querySelector("#brandHome").addEventListener("click", () => {
  currentPage = "overview";
  document.querySelector(".app-shell").classList.add("sidebar-closed");
  document.body.classList.remove("sidebar-open");
  render();
});
document.querySelector("#sidebarHomeNav").addEventListener("click", () => {
  currentPage = "overview";
  document.querySelector(".app-shell").classList.add("sidebar-closed");
  document.body.classList.remove("sidebar-open");
  render();
});
document.querySelector("#myPageNav").addEventListener("click", () => {
  currentPage = "myPage";
  document.querySelector(".app-shell").classList.add("sidebar-closed");
  document.body.classList.remove("sidebar-open");
  render();
});
document.querySelector("#centerLogo").addEventListener("click", () => {
  currentPage = "overview";
  render();
});
document.querySelector("#saveTickerButton").addEventListener("click", () => openSaveModal(getCompany()));
document.querySelector("#saveModalClose").addEventListener("click", closeSaveModal);
document.querySelector("#saveModalCancel").addEventListener("click", closeSaveModal);
document.querySelector("#saveModalSubmit").addEventListener("click", submitSaveModal);
document.querySelector("#saveFolderName").addEventListener("keydown", (event) => {
  if (event.key === "Enter") submitSaveModal();
});
document.querySelector("#newsArticleClose").addEventListener("click", closeNewsArticle);
document.querySelector("#newsArticleCancel").addEventListener("click", closeNewsArticle);
document.querySelector("#myPageNewFolderButton").addEventListener("click", () => {
  currentPage = "myPage";
  render();
  document.querySelector("#myPageFolderName").focus();
});
document.querySelector("#myPageInlineFolderButton").addEventListener("click", () => {
  const input = document.querySelector("#myPageFolderName");
  if (input.value.trim()) {
    createSavedFolder(input.value);
    input.value = "";
    renderMyPage();
  }
});
document.querySelector("#myPageFolderName").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.querySelector("#myPageInlineFolderButton").click();
  }
});
document.querySelector("#sidebarNewFolder").addEventListener("click", () => {
  currentPage = "myPage";
  document.querySelector(".app-shell").classList.add("sidebar-closed");
  document.body.classList.remove("sidebar-open");
  render();
  document.querySelector("#myPageFolderName").focus();
});
document.querySelector("#timelineToggle").addEventListener("click", (event) => {
  event.stopPropagation();
  const popover = document.querySelector("#timelinePopover");
  const isOpen = popover.classList.toggle("open");
  document.querySelector("#timelineToggle").setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (event) => {
  const modal = document.querySelector("#saveModal");
  if (event.target === modal) {
    closeSaveModal();
    return;
  }
  const newsModal = document.querySelector("#newsArticleModal");
  if (event.target === newsModal) {
    closeNewsArticle();
    return;
  }

  const homeFilter = event.target.closest("[data-home-filter]");
  if (homeFilter) {
    event.preventDefault();
    activeHomeFilter = homeFilter.dataset.homeFilter || "all";
    renderHomeSearch();
    return;
  }

  const sidebarFilter = event.target.closest("[data-sidebar-filter]");
  if (sidebarFilter) {
    event.preventDefault();
    activeSidebarFilter = sidebarFilter.dataset.sidebarFilter || "all";
    renderCompanyList();
    return;
  }

  const sidebarFolder = event.target.closest("[data-sidebar-folder]");
  if (sidebarFolder) {
    event.preventDefault();
    activeSavedFolderId = sidebarFolder.dataset.sidebarFolder;
    currentPage = "myPage";
    document.querySelector(".app-shell").classList.add("sidebar-closed");
    document.body.classList.remove("sidebar-open");
    render();
    return;
  }

  const sidebarEmptyFolder = event.target.closest("[data-sidebar-empty-folder]");
  if (sidebarEmptyFolder) {
    event.preventDefault();
    currentPage = "myPage";
    document.querySelector(".app-shell").classList.add("sidebar-closed");
    document.body.classList.remove("sidebar-open");
    render();
    return;
  }

  const homeResult = event.target.closest("[data-ticker]");
  if (homeResult) {
    event.preventDefault();
    selectCompany(homeResult.dataset.ticker);
    return;
  }

  const newsArticle = event.target.closest("[data-news-article]");
  if (newsArticle) {
    event.preventDefault();
    openNewsArticle(newsArticle.dataset.newsArticle);
    return;
  }

  const savedFolder = event.target.closest("[data-saved-folder]");
  if (savedFolder) {
    event.preventDefault();
    activeSavedFolderId = savedFolder.dataset.savedFolder;
    renderMyPage();
    return;
  }

  const deleteFolder = event.target.closest("[data-delete-folder]");
  if (deleteFolder) {
    event.preventDefault();
    event.stopPropagation();
    deleteSavedFolder(deleteFolder.dataset.deleteFolder);
    renderMyPage();
    return;
  }

  const savedTicker = event.target.closest("[data-saved-ticker]");
  if (savedTicker) {
    event.preventDefault();
    selectCompany(savedTicker.dataset.savedTicker);
    return;
  }

  const removeSaved = event.target.closest("[data-remove-saved]");
  if (removeSaved) {
    event.preventDefault();
    event.stopPropagation();
    removeTickerFromFolder(removeSaved.dataset.removeSaved, removeSaved.dataset.folderId);
    renderMyPage();
    return;
  }

  const toggle = event.target.closest("[data-news-toggle]");
  if (toggle) {
    event.preventDefault();
    event.stopPropagation();
    const key = toggle.dataset.newsToggle;
    expandedNewsLists[key] = !expandedNewsLists[key];
    render();
    return;
  }

  const marketNewsCategory = event.target.closest("[data-market-news-category]");
  if (marketNewsCategory) {
    event.preventDefault();
    event.stopPropagation();
    activeMarketNewsCategory = marketNewsCategory.dataset.marketNewsCategory || "all";
    expandedNewsLists[`market-${activeMarketNewsCategory}`] = false;
    renderMarketNews();
    return;
  }

  const priceRange = event.target.closest("[data-price-range]");
  if (priceRange) {
    event.preventDefault();
    event.stopPropagation();
    selectedPriceRange = priceRange.dataset.priceRange;
    renderPriceSnapshot(getCompany());
    return;
  }

  const wrap = document.querySelector(".popover-wrap");
  if (!wrap.contains(event.target)) {
    document.querySelector("#timelinePopover").classList.remove("open");
    document.querySelector("#timelineToggle").setAttribute("aria-expanded", "false");
  }
});
document.querySelector("#applyRevaluation").addEventListener("click", applyRevaluation);

render();
loadUniverse();
loadDashboard();
setInterval(loadDashboard, 1000 * 60 * 15);
