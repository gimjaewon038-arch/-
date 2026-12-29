from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, quote_plus, urlparse
from urllib.request import Request, urlopen
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FutureTimeoutError
import csv
import html
import json
import os
import re
import time
from datetime import datetime, timezone
from io import StringIO
import xml.etree.ElementTree as ET


TRANSLATION_CACHE = {}
IMAGE_CACHE = {}
UNIVERSE_CACHE = None
DASHBOARD_CACHE = {"expiresAt": 0.0, "payload": None}
FRED_CACHE = {}
SEC_CACHE = {}
YAHOO_CACHE = {}

MARKET_NEWS_QUERIES = {
    "all": '("stock market" OR "Wall Street" OR "S&P 500" OR Nasdaq) (Fed OR CPI OR earnings OR yields OR oil) when:3d',
    "economy": '("US economy" OR CPI OR PPI OR jobs OR unemployment OR "Federal Reserve" OR "Treasury yields") markets when:7d',
    "finance": '("bank stocks" OR "financial stocks" OR JPMorgan OR Goldman OR "regional banks" OR credit) rates earnings when:7d',
    "technology": '(AI OR Nvidia OR semiconductors OR Nasdaq OR "tech stocks" OR software) earnings guidance when:7d',
    "energy": '(oil OR crude OR OPEC OR energy stocks OR XLE OR natural gas) markets when:7d',
    "healthcare": '("healthcare stocks" OR pharma OR biotech OR "managed care" OR FDA) earnings policy when:7d',
}


def fallback_market_news(category="all"):
    category = (category or "all").strip().lower()
    base = {
        "all": [
            ("물가·금리 부담 속 AI 실적 기대와 방어 섹터 흐름을 함께 점검", "경제·기술·방어주 요약", "CPI/Core CPI/PPI가 여전히 금리 경로를 제약하는 가운데, AI 실적 기대와 섹터 로테이션이 종목별 점수 차이를 만들고 있습니다."),
            ("장기금리와 유가 변동이 성장주·에너지·금융주 평가를 갈라놓음", "시장 요약", "금리 상승은 고PER 성장주에는 할인 요인, 은행과 에너지에는 부분 방어 요인으로 작용해 external environment를 종목별로 다르게 반영합니다."),
            ("새 뉴스가 지연될 때도 기존 유효 시장 신호를 유지", "데이터 보존", "외부 뉴스 호출이 실패하면 빈칸으로 덮어쓰지 않고 직전 유효 뉴스와 경제 지표를 유지합니다."),
        ],
        "economy": [
            ("CPI·PPI 재가속이 금리 인하 기대를 제한", "경제", "물가 지표가 다시 높아지면 장기 성장주의 할인율 부담이 커지고, 경기민감 소비 업종의 마진 기대도 낮아질 수 있습니다."),
            ("고용은 완만하지만 Fed는 물가 확인이 더 필요", "경제", "고용이 급격히 훼손되지 않은 상태에서 물가 압력이 남아 있어 정책 완화 시점은 데이터 의존 흐름을 유지합니다."),
            ("PCE와 Core PCE는 Fed 선호 물가 부담을 계속 시사", "경제", "소비 지출과 기조 물가가 높은 조합은 성장주보다 현금흐름 방어력이 있는 기업에 상대적으로 유리합니다."),
        ],
        "finance": [
            ("높은 금리는 은행 NIM에 우호적이나 신용 리스크는 할인 요인", "금융", "금리 레벨은 금융주 수익성에 도움을 줄 수 있지만, 경기 둔화와 대출 부실 가능성은 companyRisk를 높입니다."),
            ("브로커리지와 핀테크는 거래 활동·예금비용·신용 사이클을 함께 봐야 함", "금융", "SOFI, HOOD 같은 성장형 금융주는 고객 확대와 수익성 전환 경로가 중요하지만 금리와 신용 리스크는 계속 할인합니다."),
            ("지역은행은 예금 비용과 상업용 부동산 노출을 점검", "금융", "단순 주가 반등보다 예금 안정성, 순이자마진, 부실채권 흐름이 더 강한 근거입니다."),
        ],
        "technology": [
            ("AI 인프라 수요는 기술주 핵심 긍정 근거로 유지", "기술·AI", "NVDA, 반도체, 클라우드 인프라 관련주는 데이터센터 투자와 실적 가이던스가 점수의 강한 근거입니다."),
            ("고PER 소프트웨어는 금리 부담과 실적 가시성을 함께 반영", "기술·AI", "매출 성장과 반복매출은 우호적이지만, 금리 상승 구간에서는 밸류에이션 압력이 composite score 상승폭을 제한합니다."),
            ("사이버보안·클라우드는 구조적 수요와 비용 통제를 함께 확인", "기술·AI", "NET, CIBR 관련 기업은 고객 확대와 마진 개선 여부가 장기 성장성 판단의 핵심입니다."),
        ],
        "energy": [
            ("유가와 정제마진은 에너지 섹터 상대강도의 핵심 변수", "에너지", "유가 상승은 에너지 현금흐름에는 우호적이지만, 소비재·운송·산업재 비용에는 부담으로 연결됩니다."),
            ("에너지주는 정책 리스크와 자본환원 신뢰도를 함께 평가", "에너지", "단기 유가보다 배당·자사주·투자 discipline이 장기 펀더멘탈 점수에 더 직접적입니다."),
            ("인플레 헤지 성격은 유지되지만 경기 둔화 시 수요 리스크 존재", "에너지", "원유 수요 둔화와 정책 압박은 sector momentum의 상단을 제한할 수 있습니다."),
        ],
        "healthcare": [
            ("헬스케어는 방어 성격이 있으나 정책·승인 리스크가 종목별 차이를 만듦", "헬스케어", "HIMS, OSCR, TMDX 같은 성장형 헬스케어는 고객 확대와 수익성 전환 경로를 함께 봅니다."),
            ("바이오·메드테크는 승인, 보험 적용, 시술량 회복이 강한 근거", "헬스케어", "단순 기대감보다 임상·승인·보험 적용·매출 전환이 점수에 더 강하게 반영됩니다."),
            ("관리의료주는 의료비 추세와 규제 방향을 계속 점검", "헬스케어", "정책 뉴스와 의료비 상승은 profitability와 companyRisk에 동시에 영향을 줄 수 있습니다."),
        ],
    }
    picked = base.get(category, base["all"])
    return [
        {
            "title": title,
            "titleKo": title,
            "source": source,
            "published": today_iso(),
            "publishedAt": today_iso(),
            "url": "#",
            "image": "",
            "snippet": snippet,
            "snippetKo": snippet,
        }
        for title, source, snippet in picked
    ]


def get_indices_summary():
    with ThreadPoolExecutor(max_workers=12) as executor:
        quotes = list(executor.map(fetch_yahoo_quote, MARKET_SYMBOLS))
    fear_greed = fetch_fear_greed()
    return {"asOf": today_iso(), "summary": build_market_summary(quotes, fear_greed)}


def build_google_news_search(news_type, ticker="", name="", sector="", category="all"):
    news_type = (news_type or "company").strip().lower()
    category = (category or "all").strip().lower()
    ticker = (ticker or "").strip()
    name = (name or "").strip()
    sector = (sector or "").strip()
    if news_type == "market":
        return MARKET_NEWS_QUERIES.get(category, MARKET_NEWS_QUERIES["all"])
    if news_type == "related":
        if not sector:
            sector = "sector"
        return f'"{sector}" stocks OR "{sector}" earnings OR "{sector}" guidance macro rates policy when:30d'
    if not name:
        name = ticker
    return f'"{ticker}" "{name}" stock earnings guidance OR SEC filing when:30d'


def fetch_google_news_items(news_type, ticker="", name="", sector="", category="all", limit=6):
    search = build_google_news_search(news_type, ticker=ticker, name=name, sector=sector, category=category)
    url = (
        "https://news.google.com/rss/search?"
        f"q={quote_plus(search)}&hl=en-US&gl=US&ceid=US:en"
    )
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=8) as response:
        xml_body = response.read()
    root = ET.fromstring(xml_body)
    raw_items = []
    for item in root.findall("./channel/item")[: max(1, int(limit))]:
        title = item.findtext("title", default="").strip()
        link = item.findtext("link", default="").strip()
        published = item.findtext("pubDate", default="").strip()
        description = clean_news_snippet(item.findtext("description", default=""))
        source_node = item.find("source")
        source = source_node.text.strip() if source_node is not None and source_node.text else "Google News"
        if title:
            raw_items.append(
                {
                    "title": title,
                    "source": source,
                    "published": published,
                    "url": link,
                    "snippet": description,
                }
            )
    with ThreadPoolExecutor(max_workers=6) as executor:
        return list(executor.map(enrich_item, raw_items))


POSITIVE_NEWS_KEYWORDS = [
    "beats",
    "beat",
    "raises",
    "raised",
    "raise",
    "upgrade",
    "upgraded",
    "record",
    "surge",
    "strong",
    "growth",
    "profit",
    "wins",
    "contract",
    "approval",
    "launch",
    "secures",
    "partnership",
    "acquires",
    "acquisition",
    "상향",
    "호조",
    "급증",
    "승인",
    "수주",
    "계약",
    "기록",
    "사상",
]

NEGATIVE_NEWS_KEYWORDS = [
    "miss",
    "misses",
    "cuts",
    "cut",
    "downgrade",
    "downgraded",
    "lawsuit",
    "probe",
    "investigation",
    "recall",
    "delay",
    "warn",
    "weak",
    "drop",
    "slump",
    "falls",
    "halt",
    "charge",
    "fine",
    "layoff",
    "guidance cut",
    "하향",
    "부진",
    "경고",
    "조사",
    "소송",
    "리콜",
    "지연",
    "감원",
]


def classify_headline(headline):
    text = (headline or "").lower()
    pos = any(keyword in text for keyword in POSITIVE_NEWS_KEYWORDS)
    neg = any(keyword in text for keyword in NEGATIVE_NEWS_KEYWORDS)
    if pos and not neg:
        return "positive"
    if neg and not pos:
        return "negative"
    if pos and neg:
        return "mixed"
    return "neutral"


FACTOR_KEYWORDS = {
    "growth": ["revenue", "sales", "demand", "orders", "subscriber", "ship", "deliver", "growth", "bookings", "users", "MAU", "DAU", "매출", "수요", "주문", "가입", "사용자"],
    "profitability": ["margin", "profit", "operating", "gross margin", "EBITDA", "cash flow", "FCF", "EPS", "마진", "이익", "현금흐름"],
    "fundamentals": ["earnings", "results", "quarter", "Q1", "Q2", "Q3", "Q4", "balance sheet", "guidance", "실적", "분기", "재무"],
    "guidance": ["guidance", "outlook", "forecast", "raises", "cuts", "reaffirms", "전망", "가이던스", "상향", "하향", "재확인"],
    "companyRisk": ["lawsuit", "SEC", "probe", "investigation", "recall", "data breach", "hack", "regulator", "antitrust", "소송", "조사", "리콜", "규제", "해킹", "유출"],
    "macroRegime": ["CPI", "PPI", "jobs", "unemployment", "Fed", "rates", "yield", "inflation", "recession", "oil", "CPI", "PPI", "고용", "실업", "금리", "물가", "유가"],
    "rateSensitivity": ["rates", "yield", "Treasury", "Fed", "duration", "discount rate", "금리", "국채", "수익률"],
    "policyImpact": ["policy", "tariff", "ban", "sanction", "subsidy", "regulation", "export", "policy", "정책", "관세", "수출", "규제", "보조금", "제재"],
    "sectorMomentum": ["sector", "rotation", "ETF", "relative strength", "peers", "industry", "섹터", "로테이션", "상대강도", "업종"],
    "cycleFit": ["cycle", "late-cycle", "early-cycle", "risk-on", "risk-off", "경기", "사이클", "침체", "회복"],
}


def extract_factor_evidence(items, max_items=2):
    buckets = {key: [] for key in FACTOR_KEYWORDS.keys()}
    seen = set()
    for item in items or []:
        title = item.get("title", "") if isinstance(item, dict) else ""
        if not title:
            continue
        if title in seen:
            continue
        seen.add(title)
        lower = title.lower()
        tone = classify_headline(title)
        prefix = {"positive": "긍정", "negative": "부정", "mixed": "혼재"}.get(tone, "중립")
        labeled = f"{prefix}: {title}"
        for factor, keywords in FACTOR_KEYWORDS.items():
            if len(buckets[factor]) >= max_items:
                continue
            if any(keyword.lower() in lower for keyword in keywords):
                buckets[factor].append(labeled)
    return buckets


def pick_top_titles(items, sentiment, limit=2):
    picked = []
    for item in items or []:
        title = item.get("title", "") if isinstance(item, dict) else ""
        if not title:
            continue
        if sentiment == classify_headline(title):
            picked.append(title)
        if len(picked) >= limit:
            break
    return picked


def parse_percent(value):
    if value is None:
        return None
    text = str(value).strip()
    if not text or text.upper() == "N/A":
        return None
    match = re.search(r"(-?\d+(?:\.\d+)?)", text)
    if not match:
        return None
    try:
        return float(match.group(1))
    except Exception:
        return None


def best_sector_match(company_sector, sector_strength):
    if not company_sector or not isinstance(sector_strength, dict):
        return None
    items = sector_strength.get("items") or []
    if not isinstance(items, list):
        return None
    sector_text = (company_sector or "").lower()
    sector_words = {w for w in re.split(r"[^a-z0-9]+", sector_text) if w}
    best = None
    best_score = -1
    for item in items:
        name = (item.get("name") or "").lower()
        if not name:
            continue
        name_words = {w for w in re.split(r"[^a-z0-9]+", name) if w}
        overlap = len(sector_words.intersection(name_words))
        contains = 2 if (name in sector_text or sector_text in name) else 0
        score = overlap * 3 + contains
        if score > best_score:
            best_score = score
            best = item
    return best


def compute_revaluation_impact(ticker, name, sector, company_news, related_news, macro_state, sector_strength):
    # Default: no change unless we have usable signals.
    impact = {
        "scores": {  # deltas (+/-)
            "growth": 0,
            "profitability": 0,
            "fundamentals": 0,
            "guidance": 0,
            "companyRisk": 0,
            "macroRegime": 0,
            "rateSensitivity": 0,
            "policyImpact": 0,
            "sectorMomentum": 0,
            "cycleFit": 0,
        },
        "reasons": [],
        "dataStatus": {"news": "ok", "macro": "ok", "sector": "ok"},
    }

    titles = []
    for item in (company_news or [])[:10]:
        if isinstance(item, dict) and item.get("title"):
            titles.append(item["title"])
    for item in (related_news or [])[:8]:
        if isinstance(item, dict) and item.get("title"):
            titles.append(item["title"])

    if not titles:
        impact["dataStatus"]["news"] = "unavailable"
        impact["reasons"].append("뉴스 소스 접근 제한으로 회사/섹터 헤드라인 기반 점수 조정은 보류했습니다.")
    else:
        pos = sum(1 for t in titles if classify_headline(t) == "positive")
        neg = sum(1 for t in titles if classify_headline(t) == "negative")
        if pos > neg:
            impact["scores"]["growth"] += 2
            impact["scores"]["guidance"] += 2
            impact["scores"]["profitability"] += 1
            impact["scores"]["companyRisk"] -= 1
            impact["reasons"].append(f"최근 헤드라인에서 긍정({pos})이 부정({neg})보다 많아 성장/가이던스 점수를 우호적으로 조정했습니다.")
        elif neg > pos:
            impact["scores"]["growth"] -= 2
            impact["scores"]["guidance"] -= 2
            impact["scores"]["profitability"] -= 1
            impact["scores"]["companyRisk"] += 2
            impact["reasons"].append(f"최근 헤드라인에서 부정({neg})이 긍정({pos})보다 많아 성장/가이던스 점수를 보수적으로 조정했습니다.")
        elif pos and neg:
            impact["scores"]["guidance"] -= 1
            impact["scores"]["companyRisk"] += 1
            impact["reasons"].append("긍정/부정 헤드라인이 혼재해 상충 리스크를 반영(가이던스/리스크 중심)했습니다.")

    ten = None
    cpi = None
    if isinstance(macro_state, dict):
        ten = parse_percent((macro_state.get("tenYear") or {}).get("value"))
        cpi = parse_percent((macro_state.get("cpi") or {}).get("value"))
    if ten is None and cpi is None:
        impact["dataStatus"]["macro"] = "unavailable"
        impact["reasons"].append("매크로(FRED) 값이 비어 있어 금리/물가 기반 외부환경 조정은 중립 처리했습니다.")
    else:
        if ten is not None:
            # High long-rates generally tighten financial conditions.
            if ten >= 4.75:
                impact["scores"]["macroRegime"] -= 2
                impact["scores"]["rateSensitivity"] -= 2
                impact["reasons"].append(f"10년물 {ten:.2f}% 수준은 장기 성장 프리미엄에 부담으로 외부환경 점수를 보수적으로 조정했습니다.")
            elif ten <= 3.75:
                impact["scores"]["macroRegime"] += 2
                impact["scores"]["rateSensitivity"] += 2
                impact["reasons"].append(f"10년물 {ten:.2f}% 수준은 할인율 부담 완화 신호로 외부환경 점수를 우호적으로 조정했습니다.")
        if cpi is not None and cpi >= 3.5:
            impact["scores"]["macroRegime"] -= 1
            impact["reasons"].append(f"CPI YoY {cpi:.2f}%는 디스인플레 속도 둔화 가능성을 시사해 외부환경을 소폭 할인했습니다.")

    matched = best_sector_match(sector, sector_strength)
    if not matched or matched.get("relative") is None:
        impact["dataStatus"]["sector"] = "unavailable"
    else:
        rel = matched.get("relative") or 55
        if rel >= 68:
            impact["scores"]["sectorMomentum"] += 2
            impact["scores"]["cycleFit"] += 1
            impact["reasons"].append(f"섹터 상대강도({matched.get('name')}) {rel}점이 강세 구간이라 섹터 모멘텀을 우호적으로 조정했습니다.")
        elif rel <= 45:
            impact["scores"]["sectorMomentum"] -= 2
            impact["scores"]["cycleFit"] -= 1
            impact["reasons"].append(f"섹터 상대강도({matched.get('name')}) {rel}점이 약세 구간이라 섹터 모멘텀을 보수적으로 조정했습니다.")

    # Guardrails: keep deltas bounded.
    for key, delta in list(impact["scores"].items()):
        impact["scores"][key] = max(-6, min(6, int(delta)))

    # Provide a concise, UI-friendly summary.
    if not impact["reasons"]:
        impact["reasons"].append("최신 데이터 접근 상황을 고려해 점수는 중립 유지했습니다.")
    deltas = [f"{k} {v:+d}" for k, v in impact["scores"].items() if int(v)]
    if deltas:
        impact["reasons"].append("점수 델타(재평가 반영): " + ", ".join(deltas))
    return impact


def build_revaluation_narrative(ticker, name, sector, company_news, related_news, macro_state, sector_strength, indices_summary):
    all_news = list(company_news or []) + list(related_news or [])
    positives = pick_top_titles(company_news, "positive", limit=2)
    negatives = pick_top_titles(company_news, "negative", limit=2)
    if not positives:
        positives = pick_top_titles(related_news, "positive", limit=2)
    if not negatives:
        negatives = pick_top_titles(related_news, "negative", limit=2)

    evidence = extract_factor_evidence(all_news, max_items=2)
    macro_hint = []
    if isinstance(macro_state, dict):
        cpi = (macro_state.get("cpi") or {}).get("value")
        ten = (macro_state.get("tenYear") or {}).get("value")
        if cpi or ten:
            macro_hint.append(f"매크로: CPI {cpi or 'N/A'} · 10Y {ten or 'N/A'}")
    sector_hint = ""
    if isinstance(sector_strength, dict):
        sector_hint = sector_strength.get("summary") or ""

    positive_text = positives[0] if positives else f"{name} 관련 최근 뉴스와 수요 흐름을 반영했습니다."
    negative_text = negatives[0] if negatives else "상충 뉴스가 부족하거나, 금리/정책/섹터 환경이 주요 변동 요인입니다."
    conflict = "긍정 요인과 부정 요인을 분리해 company factors와 external environment에 각각 반영했습니다."
    if positives and negatives:
        conflict = "실적/가이던스 등 긍정 신호가 있어도 금리·정책·섹터 환경이 불리하면 composite score 상승폭을 제한했습니다."

    note_lines = []
    note_lines.append(f"{today_iso()} 기준 {ticker} 재평가 메모:")
    if positives:
        note_lines.append(f"- 긍정: {positives[0]}")
    if negatives:
        note_lines.append(f"- 부정: {negatives[0]}")
    if macro_hint:
        note_lines.append(f"- {macro_hint[0]}")
    if sector_hint:
        note_lines.append(f"- 섹터: {sector_hint}")
    if indices_summary:
        note_lines.append(f"- 시장: {indices_summary}")

    impact = compute_revaluation_impact(ticker, name, sector, company_news, related_news, macro_state, sector_strength)

    return {
        "note": "\n".join(note_lines),
        "narrative": {"positives": [positive_text, *positives[1:]], "negatives": [negative_text, *negatives[1:]], "conflict": conflict},
        "evidenceByFactor": evidence,
        "scoreImpact": impact,
    }


# Only these static files are public. Paths are compared undecoded, so encoded or
# traversal variants, dotfiles, and server sources never reach the filesystem.
PUBLIC_PATHS = {"/", "/index.html", "/app.js", "/styles.css"}


class ResearchDeskHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        # Shared by GET and HEAD in SimpleHTTPRequestHandler.
        if self.path.split("?", 1)[0].split("#", 1)[0] not in PUBLIC_PATHS:
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None

    def end_headers(self):
        parsed = urlparse(self.path)
        if parsed.path in {"/", "/index.html"} or parsed.path.endswith((".html", ".js", ".css")) or parsed.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        if parsed.path.startswith("/api/"):
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_HEAD(self):
        parsed = urlparse(self.path)
        if parsed.path in {"/api/news", "/api/indices", "/api/flows", "/api/universe", "/api/price", "/api/dashboard", "/api/revaluation"}:
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            return
        super().do_HEAD()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/news":
            self.handle_news(parsed.query)
            return
        if parsed.path == "/api/revaluation":
            self.handle_revaluation(parsed.query)
            return
        if parsed.path == "/api/indices":
            self.handle_indices()
            return
        if parsed.path == "/api/flows":
            self.handle_flows()
            return
        if parsed.path == "/api/universe":
            self.handle_universe()
            return
        if parsed.path == "/api/price":
            self.handle_price(parsed.query)
            return
        if parsed.path == "/api/dashboard":
            self.handle_dashboard()
            return
        super().do_GET()

    def handle_news(self, query):
        params = parse_qs(query)
        ticker = params.get("ticker", [""])[0].strip()
        name = params.get("name", [""])[0].strip()
        sector = params.get("sector", [""])[0].strip()
        news_type = params.get("type", ["company"])[0].strip()
        category = params.get("category", ["all"])[0].strip().lower()
        limit = 8 if news_type == "market" else 6

        try:
            items = fetch_google_news_items(news_type, ticker=ticker, name=name, sector=sector, category=category, limit=limit)
            if news_type == "market" and not items:
                items = fallback_market_news(category)
            self.write_json({"items": items, "category": category})
        except Exception as error:
            if news_type == "market":
                self.write_json({"items": fallback_market_news(category), "category": category, "fallback": True, "error": str(error)})
                return
            self.write_json({"items": [], "error": str(error)}, status=502)

    def handle_revaluation(self, query):
        params = parse_qs(query)
        ticker = normalize_ticker(params.get("ticker", [""])[0])
        name = params.get("name", [""])[0].strip()
        sector = params.get("sector", [""])[0].strip()
        if not ticker:
            self.write_json({"error": "ticker is required"}, status=400)
            return

        dashboard = get_dashboard_payload()
        macro_state = dashboard.get("macroState") if isinstance(dashboard, dict) else {}
        sector_strength = (dashboard.get("sectors") or {}) if isinstance(dashboard, dict) else {}
        indices_summary = build_market_summary([], {})  # fallback text
        try:
            indices_payload = cached("indices:summary", 60 * 5, lambda: get_indices_summary())
            indices_summary = indices_payload.get("summary") or indices_summary
        except Exception:
            pass

        try:
            company_news = fetch_google_news_items("company", ticker=ticker, name=name or ticker, sector=sector, limit=10)
        except Exception:
            company_news = []
        try:
            related_news = fetch_google_news_items("related", ticker=ticker, name=name or ticker, sector=sector, limit=8)
        except Exception:
            related_news = []

        narrative = build_revaluation_narrative(ticker, name or ticker, sector, company_news, related_news, macro_state, sector_strength, indices_summary)
        filings = fetch_sec_filings(ticker, limit=6)
        self.write_json(
            {
                "asOf": today_iso(),
                "ticker": ticker,
                "name": name,
                "sector": sector,
                **narrative,
                "filings": filings,
                "sources": {"companyNews": company_news[:6], "relatedNews": related_news[:6]},
            }
        )

    def write_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_indices(self):
        with ThreadPoolExecutor(max_workers=12) as executor:
            quotes = list(executor.map(fetch_yahoo_quote, MARKET_SYMBOLS))
        fear_greed = fetch_fear_greed()
        as_of = today_iso()
        summary = build_market_summary(quotes, fear_greed)
        self.write_json(
            {
                "asOf": as_of,
                "summary": summary,
                "items": [fear_greed, *[quote for quote in quotes if quote]],
            }
        )

    def handle_flows(self):
        with ThreadPoolExecutor(max_workers=12) as executor:
            assets = [asset for asset in executor.map(fetch_flow_asset, FLOW_SYMBOLS) if asset]
        weakest = sorted(assets, key=lambda item: item["changePercent"])[:3]
        strongest = sorted(assets, key=lambda item: item["changePercent"], reverse=True)[:3]
        links = build_flow_links(weakest, strongest)
        self.write_json(
            {
                "asOf": today_iso(),
                "summary": build_flow_summary(weakest, strongest),
                "outflows": weakest,
                "inflows": strongest,
                "links": links,
                "note": "ETF 가격 등락률 기반 추정입니다. 실제 펀드 유입·유출액과 다를 수 있습니다.",
            }
        )

    def handle_universe(self):
        global UNIVERSE_CACHE
        if UNIVERSE_CACHE is None or len(UNIVERSE_CACHE) < 1000:
            nasdaq = fetch_nasdaq_listed_universe()
            sp500 = fetch_sp500_universe()
            russell = fetch_russell2000_universe()
            merged = {}
            for item in [*nasdaq, *sp500, *russell]:
                ticker = item["ticker"]
                if ticker not in merged:
                    merged[ticker] = item
                else:
                    indexes = set(merged[ticker]["indexes"])
                    indexes.update(item["indexes"])
                    merged[ticker]["indexes"] = sorted(indexes)
                    if item.get("sector") and merged[ticker].get("sector") in ("", "Unknown", "Nasdaq Listed"):
                        merged[ticker]["sector"] = item["sector"]
                    if not merged[ticker].get("industry") and item.get("industry"):
                        merged[ticker]["industry"] = item["industry"]
            next_cache = sorted(merged.values(), key=lambda item: item["ticker"])
            if UNIVERSE_CACHE is None or len(next_cache) >= len(UNIVERSE_CACHE) or len(next_cache) >= 1000:
                UNIVERSE_CACHE = next_cache
        self.write_json({"items": UNIVERSE_CACHE, "count": len(UNIVERSE_CACHE)})

    def handle_price(self, query):
        params = parse_qs(query)
        ticker = normalize_ticker(params.get("ticker", [""])[0])
        range_key = params.get("range", ["3M"])[0].strip().upper()
        if not ticker:
            self.write_json({"error": "ticker is required"}, status=400)
            return
        self.write_json(fetch_price_snapshot(ticker, range_key))

    def handle_dashboard(self):
        payload = get_dashboard_payload()
        self.write_json(payload)


MARKET_SYMBOLS = [
    {"symbol": "^GSPC", "name": "S&P 500", "note": "미국 대형주 전반의 위험선호 기준, 종합 점수의 시장 베타 기준"},
    {"symbol": "^IXIC", "name": "Nasdaq Composite", "note": "AI·반도체·소프트웨어 투자심리, 성장주 리스크 선호 확인"},
    {"symbol": "^DJI", "name": "Dow Jones", "note": "우량 대형 가치주와 현금흐름 방어주의 상대 흐름"},
    {"symbol": "^RUT", "name": "Russell 2000", "note": "소형주·내수·신용 민감도, 금리 부담 확인"},
    {"symbol": "^VIX", "name": "VIX", "note": "옵션시장 변동성, 높을수록 공포와 헤지 수요 확대"},
    {"symbol": "^TNX", "name": "10Y Treasury Yield", "note": "장기금리와 성장주 할인율 압력, 은행 NIM 방어 요인"},
    {"symbol": "QQQ", "name": "QQQ", "note": "Nasdaq-100 ETF, AI 대형 성장주의 실시간 proxy"},
    {"symbol": "IWM", "name": "IWM", "note": "Russell 2000 ETF, 소형 성장주와 신용 사이클 proxy"},
    {"symbol": "GLD", "name": "Gold / GLD", "note": "금 가격 proxy, 인플레·실질금리·안전자산 수요 확인"},
    {"symbol": "USO", "name": "Oil / USO", "note": "원유 가격 proxy, 에너지 강세와 물가 압력 확인"},
    {"symbol": "XLE", "name": "Energy / XLE", "note": "에너지 섹터 ETF, 유가 충격 수혜와 섹터 로테이션 확인"},
    {"symbol": "ARKK", "name": "High Growth / ARKK", "note": "장기 성장주 basket, 금리 상승 취약도 확인"},
]

FLOW_SYMBOLS = [
    {"symbol": "GLD", "name": "금", "group": "안전자산"},
    {"symbol": "TLT", "name": "장기채", "group": "채권"},
    {"symbol": "IEF", "name": "중기채", "group": "채권"},
    {"symbol": "SPY", "name": "미국 대형주", "group": "주식"},
    {"symbol": "QQQ", "name": "나스닥 성장주", "group": "주식"},
    {"symbol": "IWM", "name": "소형주", "group": "주식"},
    {"symbol": "XLK", "name": "기술", "group": "섹터"},
    {"symbol": "XLF", "name": "금융", "group": "섹터"},
    {"symbol": "XLE", "name": "에너지", "group": "섹터"},
    {"symbol": "XLV", "name": "헬스케어", "group": "섹터"},
    {"symbol": "XLY", "name": "임의소비재", "group": "섹터"},
    {"symbol": "XLP", "name": "필수소비재", "group": "섹터"},
    {"symbol": "XLU", "name": "유틸리티", "group": "섹터"},
]

SP500_URL = "https://en.wikipedia.org/wiki/List_of_S%26P_500_companies"
IWM_HOLDINGS_URL = "https://www.ishares.com/us/products/239710/ishares-russell-2000-etf/1467271812596.ajax?fileType=csv&fileName=IWM_holdings&dataType=fund"
NASDAQ_LISTED_URL = "https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqlisted.txt"

BANK_PRICE_TARGETS = {
    "AAPL": [
        {"bank": "UBS", "target": 296},
        {"bank": "TD Cowen", "target": 335},
        {"bank": "Wedbush", "target": 350},
        {"bank": "Barclays", "target": 253},
    ],
    "NVDA": [
        {"bank": "Citi", "target": 300},
        {"bank": "Susquehanna", "target": 275},
        {"bank": "Rosenblatt", "target": 325},
        {"bank": "Cantor Fitzgerald", "target": 300},
        {"bank": "Raymond James", "target": 323},
    ],
    "TSLA": [
        {"bank": "UBS", "target": 364},
        {"bank": "Canaccord Genuity", "target": 450},
    ],
    "JPM": [
        {"bank": "Evercore ISI", "target": 340},
        {"bank": "Truist", "target": 332},
    ],
    "XOM": [
        {"bank": "RBC Capital", "target": 180},
        {"bank": "UBS", "target": 174},
    ],
    "HIMS": [
        {"bank": "JPMorgan", "target": 35},
        {"bank": "BofA Securities", "target": 30},
    ],
    "OSCR": [
        {"bank": "Jefferies", "target": 16},
        {"bank": "UBS", "target": 17},
        {"bank": "Barclays", "target": 18},
    ],
    "PLTR": [
        {"bank": "Citigroup", "target": 225},
        {"bank": "Morgan Stanley", "target": 205},
        {"bank": "BofA Securities", "target": 255},
        {"bank": "Truist", "target": 223},
    ],
    "CRWD": [
        {"bank": "Wells Fargo", "target": 525},
        {"bank": "Mizuho", "target": 520},
        {"bank": "RBC Capital", "target": 550},
    ],
    "APP": [
        {"bank": "Macquarie", "target": 730},
        {"bank": "UBS", "target": 750},
        {"bank": "Needham", "target": 700},
    ],
}


def today_iso():
    return datetime.now(timezone.utc).date().isoformat()


def cached(key, ttl_seconds, loader):
    now = time.time()
    entry = FRED_CACHE.get(key)
    if entry and entry.get("expiresAt", 0) > now:
        return entry.get("value")
    value = loader()
    FRED_CACHE[key] = {"expiresAt": now + ttl_seconds, "value": value}
    return value


def cached_generic(cache, key, ttl_seconds, loader):
    now = time.time()
    entry = cache.get(key)
    if entry and entry.get("expiresAt", 0) > now:
        return entry.get("value")
    value = loader()
    cache[key] = {"expiresAt": now + ttl_seconds, "value": value}
    return value


def fetch_fred_csv(series_id, timeout=8):
    try:
        url = f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={quote_plus(series_id)}"
        body = fetch_text(url, timeout=timeout)
        rows = []
        for line in body.splitlines()[1:]:
            parts = line.split(",")
            if len(parts) < 2:
                continue
            date = parts[0].strip()
            value = parts[1].strip()
            if value == "." or value == "":
                continue
            try:
                rows.append((date, float(value)))
            except Exception:
                continue
        return rows
    except Exception:
        return []


def latest_fred_point(series_id):
    rows = cached(f"fred:{series_id}", 60 * 60, lambda: fetch_fred_csv(series_id))
    if not rows:
        return None
    return rows[-1]


def fred_change(series_id, lookback=1):
    rows = cached(f"fred:{series_id}", 60 * 60, lambda: fetch_fred_csv(series_id))
    if not rows or len(rows) <= lookback:
        return None
    last_date, last_value = rows[-1]
    prev_date, prev_value = rows[-1 - lookback]
    return {"last": (last_date, last_value), "prev": (prev_date, prev_value)}


def yoy_from_index_series(series_id):
    rows = cached(f"fred:{series_id}", 60 * 60, lambda: fetch_fred_csv(series_id))
    if not rows or len(rows) < 13:
        return None
    last_date, last_value = rows[-1]
    prev_date, prev_value = rows[-13]
    if prev_value == 0:
        return None
    return {"date": last_date, "value": (last_value / prev_value - 1) * 100, "previous": (rows[-14][1] / rows[-26][1] - 1) * 100 if len(rows) >= 26 else None}


def build_macro_state():
    fed = latest_fred_point("FEDFUNDS")
    ten = latest_fred_point("DGS10")
    wti = latest_fred_point("DCOILWTICO")
    cpi_yoy = yoy_from_index_series("CPIAUCSL")
    core_yoy = yoy_from_index_series("CPILFESL")

    def fmt_pct(value):
        return "N/A" if value is None else f"{value:.2f}%"

    def fmt_level(value, unit=""):
        return "N/A" if value is None else f"{value:.2f}{unit}"

    macro = {
        "fedFunds": {
            "label": "Fed Funds (FRED)",
            "value": fmt_level(fed[1], "%") if fed else "N/A",
            "trend": "최신값",
            "interpretation": "정책금리가 높게 유지되면 장기 성장주 할인율 부담이 커지고, 금융/현금흐름 방어주에는 상대적으로 우호적일 수 있습니다.",
            "asOf": fed[0] if fed else None,
            "source": "FRED",
        },
        "tenYear": {
            "label": "10Y Treasury (FRED)",
            "value": fmt_level(ten[1], "%") if ten else "N/A",
            "trend": "최신값",
            "interpretation": "장기금리 상승은 고PER 성장주·소형 성장주의 멀티플 부담으로 반영되는 경향이 있습니다.",
            "asOf": ten[0] if ten else None,
            "source": "FRED",
        },
        "cpi": {
            "label": "CPI YoY (FRED)",
            "value": fmt_pct(cpi_yoy["value"]) if cpi_yoy else "N/A",
            "trend": "최신값",
            "interpretation": "물가가 예상보다 끈적하면 금리 인하 기대가 늦춰져 성장주에는 부담, 인플레 헤지/에너지에는 일부 우호적으로 작용할 수 있습니다.",
            "asOf": cpi_yoy["date"] if cpi_yoy else None,
            "source": "FRED",
        },
        # UI 호환을 위해 기존 키(ism)를 유지합니다.
        "ism": {
            "label": "Cycle/Oil (FRED)",
            "value": f"WTI {fmt_level(wti[1], '')}" if wti else "N/A",
            "trend": "최신값",
            "interpretation": "유가·경기 민감 변수는 에너지/원자재에는 우호적일 수 있지만 소비재·운송·마진 민감 업종에는 부담이 될 수 있습니다.",
            "asOf": wti[0] if wti else None,
            "source": "FRED",
        },
    }
    return macro


def build_macro_reports():
    def fallback_macro_reports():
        return [
            {
                "name": "CPI",
                "date": "2026-04",
                "releaseDate": "2026-05-12",
                "value": "3.8%",
                "previous": "3.3%",
                "consensus": "N/A",
                "tone": "negative",
                "verdict": "시장에 부담",
                "reason": "BLS의 2026년 4월 CPI 발표에서 headline CPI가 전년 대비 3.8%로 재가속했습니다. 에너지와 주거비가 월간 상승에 기여해 금리 인하 기대와 장기 성장주 밸류에이션에는 부담입니다.",
                "source": "BLS",
            },
            {
                "name": "Core CPI",
                "date": "2026-04",
                "releaseDate": "2026-05-12",
                "value": "2.8%",
                "previous": "2.6%",
                "consensus": "N/A",
                "tone": "negative",
                "verdict": "근원물가 재상승",
                "reason": "식품·에너지를 제외한 Core CPI도 전년 대비 2.8%로 전월 2.6%보다 높아졌습니다. 서비스와 일부 재화 가격 압력이 남아 있어 고PER 성장주와 소형 성장주의 할인율 부담을 높입니다.",
                "source": "BLS",
            },
            {
                "name": "PPI",
                "date": "2026-04",
                "releaseDate": "2026-05-13",
                "value": "6.0%",
                "previous": "4.0%",
                "consensus": "N/A",
                "tone": "negative",
                "verdict": "원가 압력 급등",
                "reason": "BLS의 2026년 4월 PPI 발표에서 final demand 가격이 전년 대비 6.0% 상승했습니다. 에너지와 운송·도매 관련 비용 압력이 커져 가격 전가력이 약한 업종의 마진에는 부담입니다.",
                "source": "BLS",
            },
            {
                "name": "PCE",
                "date": "2026-03",
                "releaseDate": "2026-04-30",
                "value": "3.5%",
                "previous": "2.8%",
                "consensus": "N/A",
                "tone": "negative",
                "verdict": "소비물가 부담",
                "reason": "BEA의 2026년 3월 개인소득·지출 발표에서 PCE 가격지수가 전년 대비 3.5%로 높아졌습니다. 소비 지출이 늘어나는 가운데 물가 압력이 남아 Fed의 완화 기대를 제한합니다.",
                "source": "BEA",
            },
            {
                "name": "Core PCE",
                "date": "2026-03",
                "releaseDate": "2026-04-30",
                "value": "3.2%",
                "previous": "3.0%",
                "consensus": "N/A",
                "tone": "negative",
                "verdict": "Fed 선호 물가 부담",
                "reason": "BEA 기준 Core PCE는 전년 대비 3.2%로, Fed가 보는 기조적 물가 압력이 아직 목표보다 높다는 신호입니다. 금리 민감 성장주에는 외부 환경 할인 요인입니다.",
                "source": "BEA",
            },
            {
                "name": "Nonfarm Payrolls",
                "date": "2026-04",
                "releaseDate": "2026-05-08",
                "value": "+115K",
                "previous": "little net change",
                "consensus": "N/A",
                "tone": "mixed",
                "verdict": "고용 완만한 증가",
                "reason": "BLS의 2026년 4월 고용보고서에서 비농업 고용은 11만5000명 증가했습니다. 고용은 침체 우려를 낮추지만, 강한 수요와 물가가 동시에 남으면 금리 인하 기대를 제약할 수 있습니다.",
                "source": "BLS",
            },
            {
                "name": "Unemployment Rate",
                "date": "2026-04",
                "releaseDate": "2026-05-08",
                "value": "4.3%",
                "previous": "4.3%",
                "consensus": "N/A",
                "tone": "mixed",
                "verdict": "고용 안정",
                "reason": "실업률은 4.3%로 전월과 같았습니다. 급격한 경기 훼손 신호는 아니지만, 물가가 높은 상태에서는 Fed가 빠르게 완화하기 어려운 조합입니다.",
                "source": "BLS",
            },
            {
                "name": "Fed Funds",
                "date": "2026-04",
                "releaseDate": "2026-04-30",
                "value": "3.50-3.75%",
                "previous": "3.50-3.75%",
                "consensus": "동결",
                "tone": "mixed",
                "verdict": "동결 장기화",
                "reason": "Fed는 2026년 4월 말 회의 이후 정책금리 목표 범위를 3.50~3.75%로 유지했습니다. 물가 재상승 구간에서는 장기 성장주 할인율 부담이 남고, 은행·현금흐름 방어주는 상대적으로 방어적입니다.",
                "source": "Federal Reserve",
            },
        ]

    def usable_report(item):
        return bool(item and item.get("name") and item.get("value") not in (None, "", "N/A", "확인 중"))

    def report_key(name):
        lower = (name or "").lower()
        if lower == "cpi":
            return "cpi"
        if "core cpi" in lower:
            return "core_cpi"
        if "ppi" in lower:
            return "ppi"
        if lower == "pce" or "pce (index" in lower:
            return "pce"
        if "core pce" in lower:
            return "core_pce"
        if "payroll" in lower:
            return "payrolls"
        if "unemployment" in lower:
            return "unemployment"
        if "fed" in lower or "fomc" in lower:
            return "fed"
        return lower

    reports = []

    def estimated_release_date(name, observation_date):
        if not observation_date:
            return None
        if name in {"CPI", "Core CPI"}:
            return estimate_next_month_release(observation_date, 12)
        if name in {"PCE (Index YoY)", "Core PCE (Index YoY)"}:
            return estimate_next_month_release(observation_date, 27)
        if name.startswith("PPI"):
            return estimate_next_month_release(observation_date, 13)
        if name in {"Unemployment Rate", "Nonfarm Payrolls (MoM)"}:
            return estimate_next_month_weekday(observation_date, 4, 0)
        if name == "Fed Funds":
            return observation_date
        return observation_date

    def report_from_yoy(name, series_id, negative_bias=True):
        yoy = yoy_from_index_series(series_id)
        if not yoy:
            return None
        previous = yoy.get("previous")
        delta = None if previous is None else yoy["value"] - previous
        tone = "mixed"
        verdict = "중립"
        if delta is not None:
            if negative_bias and delta > 0.05:
                tone = "negative"
                verdict = "물가 부담"
            elif negative_bias and delta < -0.05:
                tone = "positive"
                verdict = "디스인플레"
            elif (not negative_bias) and delta > 0.05:
                tone = "positive"
                verdict = "경기 강세"
        reason = f"FRED 시계열({series_id})의 최근 12개월 변화율을 계산했습니다. 직전 관측치 대비 {'상승' if delta and delta>0 else '하락' if delta and delta<0 else '변화 제한'} 흐름을 반영합니다."
        return {
            "name": name,
            "date": yoy["date"],
            "releaseDate": estimated_release_date(name, yoy["date"]),
            "value": f"{yoy['value']:.2f}%",
            "previous": f"{previous:.2f}%" if previous is not None else "N/A",
            "consensus": "N/A",
            "tone": tone,
            "verdict": verdict,
            "reason": reason,
            "source": "FRED",
        }

    cpi = report_from_yoy("CPI", "CPIAUCSL", negative_bias=True)
    core = report_from_yoy("Core CPI", "CPILFESL", negative_bias=True)
    pce = report_from_yoy("PCE (Index YoY)", "PCEPI", negative_bias=True)
    core_pce = report_from_yoy("Core PCE (Index YoY)", "PCEPILFE", negative_bias=True)
    ppi = report_from_yoy("PPI (Index YoY)", "PPIACO", negative_bias=True)

    def report_level(name, series_id, unit="", negative_when_up=False):
        change = fred_change(series_id, 1)
        if not change:
            return None
        last_date, last_value = change["last"]
        prev_date, prev_value = change["prev"]
        delta = last_value - prev_value
        tone = "mixed"
        verdict = "중립"
        if abs(delta) > 0.01:
            if negative_when_up and delta > 0:
                tone = "negative"
                verdict = "부담 확대"
            elif negative_when_up and delta < 0:
                tone = "positive"
                verdict = "완화"
            elif (not negative_when_up) and delta > 0:
                tone = "positive"
                verdict = "강세"
            elif (not negative_when_up) and delta < 0:
                tone = "negative"
                verdict = "약화"
        reason = f"FRED 시계열({series_id})의 최근 관측치를 직전 관측치와 비교했습니다."
        return {
            "name": name,
            "date": last_date,
            "releaseDate": estimated_release_date(name, last_date),
            "value": f"{last_value:.2f}{unit}" if unit else f"{last_value:.2f}",
            "previous": f"{prev_value:.2f}{unit}" if unit else f"{prev_value:.2f}",
            "consensus": "N/A",
            "tone": tone,
            "verdict": verdict,
            "reason": reason,
            "source": "FRED",
        }

    jobs = report_level("Unemployment Rate", "UNRATE", "%", negative_when_up=True)
    fed = report_level("Fed Funds", "FEDFUNDS", "%", negative_when_up=True)
    payrolls = report_level("Nonfarm Payrolls (MoM)", "PAYEMS", "K", negative_when_up=False)
    if payrolls:
        try:
            last_level = float(str(payrolls.get("value", "")).replace("K", ""))
            prev_level = float(str(payrolls.get("previous", "")).replace("K", ""))
            delta = last_level - prev_level
            payrolls["value"] = f"{delta:+.0f}K"
            payrolls["previous"] = "N/A"
            payrolls["tone"] = "positive" if delta >= 0 else "negative"
            payrolls["verdict"] = "고용 변화"
            payrolls["reason"] = "FRED(PAYEMS) 월간 고용자수 레벨 변화를 차분해 전월 대비 증감을 계산했습니다."
        except Exception:
            pass

    fomc = fetch_fomc_next_meeting()

    for item in [cpi, core, pce, core_pce, ppi, payrolls, jobs, fed]:
        if item:
            reports.append(item)
    if fomc:
        reports.append(fomc)

    fallback_by_key = {report_key(item.get("name")): item for item in fallback_macro_reports()}
    merged = {}
    for item in reports:
        if usable_report(item):
            merged[report_key(item.get("name"))] = item
    for key, item in fallback_by_key.items():
        if key not in merged:
            merged[key] = item

    ordered_keys = ["cpi", "core_cpi", "ppi", "pce", "core_pce", "payrolls", "unemployment", "fed"]
    return [merged[key] for key in ordered_keys if key in merged]


def fetch_fomc_next_meeting():
    def loader():
        try:
            body = fetch_text("https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm", timeout=8)
            matches = re.findall(r"([A-Z][a-z]+)\\s+(\\d{1,2})\\s*[-–]\\s*(\\d{1,2})", body)
            if not matches:
                return None
            month, start_day, end_day = matches[0]
            return {"month": month, "start": start_day, "end": end_day}
        except Exception:
            return None

    picked = cached_generic(SEC_CACHE, "fomc:calendar", 60 * 60 * 6, loader)
    if not picked:
        return None
    month = picked.get("month")
    start_day = picked.get("start")
    end_day = picked.get("end")
    if not month or not start_day:
        return None
    date_label = f"{month} {start_day}-{end_day}" if end_day else f"{month} {start_day}"
    return {
        "name": "FOMC (Next Meeting)",
        "date": today_iso(),
        "releaseDate": date_label,
        "value": "캘린더",
        "previous": "N/A",
        "consensus": "N/A",
        "tone": "mixed",
        "verdict": "일정 체크",
        "reason": "Federal Reserve FOMC 캘린더에서 다음 회의 일정을 파싱했습니다. 이벤트 전후로 금리·달러·섹터 로테이션 변동성이 커질 수 있습니다.",
        "source": "Federal Reserve",
    }


def build_sector_strength():
    # Relative strength proxy: 3mo ETF return vs SPY return
    sector_etfs = [
        {"etf": "XLK", "name": "Technology", "rate": "High"},
        {"etf": "XLF", "name": "Financials", "rate": "Mixed"},
        {"etf": "XLE", "name": "Energy", "rate": "Low"},
        {"etf": "XLY", "name": "Consumer Discretionary", "rate": "High"},
        {"etf": "XLP", "name": "Consumer Staples", "rate": "Low"},
        {"etf": "XLV", "name": "Healthcare", "rate": "Low"},
        {"etf": "XLI", "name": "Industrials", "rate": "Medium"},
        {"etf": "XLU", "name": "Utilities", "rate": "Low"},
        {"etf": "ARKK", "name": "High Growth", "rate": "Very High"},
        {"etf": "ARKG", "name": "Digital Health", "rate": "High"},
        {"etf": "FINX", "name": "Fintech", "rate": "High"},
        {"etf": "ITA", "name": "Space & Defense", "rate": "Medium"},
        {"etf": "CIBR", "name": "Cybersecurity", "rate": "Medium"},
        {"etf": "CLOU", "name": "Cloud Infrastructure", "rate": "High"},
        {"etf": "BOTZ", "name": "AI Software", "rate": "High"},
        {"etf": "SOCL", "name": "Internet Media", "rate": "High"},
        {"etf": "BLOK", "name": "AdTech", "rate": "Very High"},
        {"etf": "QTUM", "name": "Quantum Computing", "rate": "Very High"},
    ]

    def pct_return(series):
        closes = series.get("close") or []
        if len(closes) < 2:
            return None
        start = closes[0]
        end = closes[-1]
        if start in (None, 0):
            return None
        return (end / start - 1) * 100

    symbols = ["SPY", *[item["etf"] for item in sector_etfs]]
    with ThreadPoolExecutor(max_workers=10) as executor:
        data = dict(zip(symbols, executor.map(lambda s: fetch_yahoo_series(s, "3mo"), symbols)))

    spy_ret = pct_return(data.get("SPY") or {}) or 0.0
    scored = []
    for item in sector_etfs:
        ret = pct_return(data.get(item["etf"]) or {})
        if ret is None:
            relative = 55
            cycle = "데이터 확인 필요"
        else:
            # Map relative return vs SPY into 0-100 score band.
            diff = ret - spy_ret
            relative = max(18, min(92, round(55 + diff * 2.2)))
            cycle = f"3개월 상대수익 {diff:+.1f}pp (vs SPY)"
        scored.append({**item, "relative": relative, "cycle": cycle})

    strongest = sorted(scored, key=lambda x: x["relative"], reverse=True)[:2]
    weakest = sorted(scored, key=lambda x: x["relative"])[:2]
    summary = f"{today_iso()} 기준 섹터 상대강도: {', '.join([s['name'] for s in strongest])} 강세, {', '.join([s['name'] for s in weakest])} 약세(3개월 SPY 대비)."
    return {"summary": summary, "items": scored}


def build_market_brief(macro_state, sector_strength, indices_summary):
    macro = macro_state.get("cpi", {})
    rates = macro_state.get("tenYear", {})
    oil = macro_state.get("ism", {})
    return [
        {
            "label": "시장 레짐",
            "value": "금리·물가 체크",
            "tone": "mixed",
            "text": f"CPI YoY {macro.get('value','N/A')} · 10Y {rates.get('value','N/A')} · {oil.get('value','N/A')} 를 기준으로 성장주 할인율과 섹터 로테이션을 함께 점검합니다.",
        },
        {
            "label": "섹터 순환",
            "value": "상대강도 기반",
            "tone": "mixed",
            "text": sector_strength.get("summary", "섹터 상대강도 데이터를 계산 중입니다."),
        },
        {
            "label": "시장 요약",
            "value": "지수·리스크",
            "tone": "mixed",
            "text": indices_summary or "지수 카드의 등락률과 공포·탐욕지수를 함께 해석합니다.",
        },
        {
            "label": "점수 반영",
            "value": "뉴스+매크로",
            "tone": "mixed",
            "text": "상세 페이지에서 회사 뉴스(실적/가이던스/공시)와 외부 환경(금리/정책/섹터)을 분리해 긍정·부정 요인을 점수에 반영합니다.",
        },
    ]


def fallback_macro_state():
    return {
        "fedFunds": {
            "label": "Fed Funds",
            "value": "3.50-3.75%",
            "trend": "직전 유효값",
            "interpretation": "정책금리가 높게 유지되면 장기 성장주 할인율 부담이 커지고, 금융/현금흐름 방어주에는 상대적으로 우호적일 수 있습니다.",
            "asOf": "2026-04-30",
            "source": "Federal Reserve",
        },
        "tenYear": {
            "label": "10Y Treasury",
            "value": "데이터 확인 중",
            "trend": "직전 유효값 유지",
            "interpretation": "장기금리는 고PER 성장주와 소형 성장주의 밸류에이션 민감도를 판단하는 핵심 변수입니다.",
            "asOf": today_iso(),
            "source": "Yahoo Finance/FRED fallback",
        },
        "cpi": {
            "label": "CPI YoY",
            "value": "3.8%",
            "trend": "직전 유효값",
            "interpretation": "물가가 예상보다 끈적하면 금리 인하 기대가 늦춰져 성장주에는 부담, 인플레 헤지/에너지에는 일부 우호적으로 작용할 수 있습니다.",
            "asOf": "2026-05-12",
            "source": "BLS",
        },
        "ism": {
            "label": "Cycle/Oil",
            "value": "유가·경기 확인",
            "trend": "직전 유효값 유지",
            "interpretation": "유가·경기 민감 변수는 에너지/원자재에는 우호적일 수 있지만 소비재·운송·마진 민감 업종에는 부담이 될 수 있습니다.",
            "asOf": today_iso(),
            "source": "Market fallback",
        },
    }


def fallback_dashboard_macro_reports():
    return [
        {
            "name": "CPI",
            "date": "2026-04",
            "releaseDate": "2026-05-12",
            "value": "3.8%",
            "previous": "3.3%",
            "consensus": "N/A",
            "tone": "negative",
            "verdict": "시장에 부담",
            "reason": "직전 유효 CPI 발표값을 유지합니다. 물가 재가속은 금리 인하 기대와 장기 성장주 밸류에이션에 부담입니다.",
            "source": "BLS fallback",
        },
        {
            "name": "Core CPI",
            "date": "2026-04",
            "releaseDate": "2026-05-12",
            "value": "2.8%",
            "previous": "2.6%",
            "consensus": "N/A",
            "tone": "negative",
            "verdict": "근원물가 재상승",
            "reason": "직전 유효 Core CPI 발표값을 유지합니다. 서비스 물가 압력은 고PER 성장주의 할인율 부담을 높입니다.",
            "source": "BLS fallback",
        },
        {
            "name": "PPI",
            "date": "2026-04",
            "releaseDate": "2026-05-13",
            "value": "6.0%",
            "previous": "4.0%",
            "consensus": "N/A",
            "tone": "negative",
            "verdict": "원가 압력 급등",
            "reason": "직전 유효 PPI 발표값을 유지합니다. 생산자물가 상승은 가격 전가력이 약한 업종의 마진에 부담입니다.",
            "source": "BLS fallback",
        },
        {
            "name": "PCE",
            "date": "2026-03",
            "releaseDate": "2026-04-30",
            "value": "3.5%",
            "previous": "2.8%",
            "consensus": "N/A",
            "tone": "negative",
            "verdict": "소비물가 부담",
            "reason": "직전 유효 PCE 발표값을 유지합니다. Fed 선호 물가 압력이 남아 정책 완화 기대를 제한합니다.",
            "source": "BEA fallback",
        },
        {
            "name": "Core PCE",
            "date": "2026-03",
            "releaseDate": "2026-04-30",
            "value": "3.2%",
            "previous": "3.0%",
            "consensus": "N/A",
            "tone": "negative",
            "verdict": "Fed 선호 물가 부담",
            "reason": "직전 유효 Core PCE 발표값을 유지합니다. 기조 물가가 목표보다 높아 성장주 외부환경에는 할인 요인입니다.",
            "source": "BEA fallback",
        },
        {
            "name": "Nonfarm Payrolls",
            "date": "2026-04",
            "releaseDate": "2026-05-08",
            "value": "+115K",
            "previous": "N/A",
            "consensus": "N/A",
            "tone": "mixed",
            "verdict": "고용 완만한 증가",
            "reason": "직전 유효 고용 발표값을 유지합니다. 고용은 침체 우려를 낮추지만 물가가 높으면 금리 인하 기대는 제한됩니다.",
            "source": "BLS fallback",
        },
        {
            "name": "Unemployment Rate",
            "date": "2026-04",
            "releaseDate": "2026-05-08",
            "value": "4.3%",
            "previous": "4.3%",
            "consensus": "N/A",
            "tone": "mixed",
            "verdict": "고용 안정",
            "reason": "직전 유효 실업률을 유지합니다. 급격한 경기 훼손은 아니지만 Fed가 빠르게 완화하기 어려운 조합입니다.",
            "source": "BLS fallback",
        },
        {
            "name": "Fed Funds",
            "date": "2026-04",
            "releaseDate": "2026-04-30",
            "value": "3.50-3.75%",
            "previous": "3.50-3.75%",
            "consensus": "동결",
            "tone": "mixed",
            "verdict": "동결 장기화",
            "reason": "직전 유효 정책금리 범위를 유지합니다. 높은 정책금리는 성장주 할인율 부담과 금융주 NIM 방어 요인을 동시에 만듭니다.",
            "source": "Federal Reserve fallback",
        },
    ]


def fallback_sector_strength():
    items = [
        {"etf": "XLK", "name": "Technology", "rate": "High", "relative": 68, "cycle": "AI·반도체 실적 기대 우위"},
        {"etf": "XLE", "name": "Energy", "rate": "Low", "relative": 65, "cycle": "유가 민감 업종 방어"},
        {"etf": "XLF", "name": "Financials", "rate": "Mixed", "relative": 58, "cycle": "금리 레벨은 우호, 신용 리스크는 점검"},
        {"etf": "XLV", "name": "Healthcare", "rate": "Low", "relative": 54, "cycle": "방어 성격 유지"},
        {"etf": "XLY", "name": "Consumer Discretionary", "rate": "High", "relative": 44, "cycle": "금리·소비 둔화 민감"},
        {"etf": "ARKK", "name": "High Growth", "rate": "Very High", "relative": 42, "cycle": "고PER 성장주 할인율 부담"},
    ]
    return {
        "summary": f"{today_iso()} 기준 외부 ETF 응답 지연으로 직전 유효 섹터 판단을 유지합니다. Technology, Energy 상대 강세와 High Growth, Consumer Discretionary 부담을 함께 봅니다.",
        "items": items,
    }


def fallback_indices_summary():
    return "외부 시세 응답 지연으로 직전 유효 시장 요약을 유지합니다. 공포·탐욕, 장기금리, VIX, QQQ, IWM, Oil 흐름을 함께 점검합니다."


def with_timeout(label, timeout_seconds, loader, fallback):
    executor = ThreadPoolExecutor(max_workers=1)
    future = executor.submit(loader)
    try:
        return future.result(timeout=timeout_seconds)
    except FutureTimeoutError:
        return fallback() if callable(fallback) else fallback
    except Exception:
        return fallback() if callable(fallback) else fallback
    finally:
        executor.shutdown(wait=False, cancel_futures=True)


def get_dashboard_payload():
    now = time.time()
    cached_payload = DASHBOARD_CACHE.get("payload")
    if cached_payload and DASHBOARD_CACHE.get("expiresAt", 0) > now:
        return cached_payload

    def load_indices_summary():
        with ThreadPoolExecutor(max_workers=12) as executor:
            quotes = list(executor.map(fetch_yahoo_quote, MARKET_SYMBOLS))
        fear_greed = fetch_fear_greed()
        return build_market_summary(quotes, fear_greed)

    stale = cached_payload or {}
    indices_summary = with_timeout("indices_summary", 14, load_indices_summary, lambda: stale.get("marketSummary") or fallback_indices_summary())
    macro_state = with_timeout("macro_state", 12, build_macro_state, lambda: stale.get("macroState") or fallback_macro_state())
    macro_reports = with_timeout("macro_reports", 18, build_macro_reports, lambda: stale.get("macroReports") or fallback_dashboard_macro_reports())
    if not macro_reports or len(macro_reports) < 5:
        macro_reports = fallback_dashboard_macro_reports()
    sector_strength = with_timeout("sector_strength", 18, build_sector_strength, lambda: stale.get("sectors") or fallback_sector_strength())
    brief_cards = build_market_brief(macro_state, sector_strength, indices_summary)

    payload = {
        "asOf": today_iso(),
        "macroState": macro_state,
        "macroReports": macro_reports,
        "marketSummary": indices_summary,
        "marketBriefCards": brief_cards,
        "sectors": {"summary": sector_strength.get("summary"), "items": sector_strength.get("items", [])},
    }

    DASHBOARD_CACHE["payload"] = payload
    DASHBOARD_CACHE["expiresAt"] = now + 60 * 10
    return payload


def build_market_summary(quotes, fear_greed):
    def find_value(name):
        for item in quotes:
            if item and item.get("name") == name:
                return item.get("change") or ""
        return ""

    vix = find_value("VIX")
    tnx = find_value("10Y Treasury Yield")
    qqq = find_value("QQQ")
    iwm = find_value("IWM")
    oil = find_value("Oil / USO")
    fg = fear_greed.get("value") if isinstance(fear_greed, dict) else None
    return f"공포·탐욕 {fg or 'N/A'} · 10Y {tnx} · VIX {vix} · QQQ {qqq} · IWM {iwm} · Oil {oil} 흐름을 함께 확인합니다."


def fetch_sp500_universe():
    try:
        body = fetch_text(SP500_URL, timeout=8)
        rows = re.findall(r"<tr>(.*?)</tr>", body, flags=re.DOTALL | re.IGNORECASE)
        items = []
        for row in rows:
            cells = re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", row, flags=re.DOTALL | re.IGNORECASE)
            if len(cells) < 4:
                continue
            values = [clean_html(cell) for cell in cells]
            ticker = normalize_ticker(values[0])
            if not ticker or ticker == "SYMBOL":
                continue
            items.append(
                {
                    "ticker": ticker,
                    "name": values[1],
                    "sector": values[2],
                    "industry": values[3],
                    "indexes": ["S&P 500"],
                }
            )
        return items
    except Exception:
        return []


def fetch_russell2000_universe():
    try:
        body = fetch_text(IWM_HOLDINGS_URL, timeout=10)
        lines = body.splitlines()
        header_index = next(index for index, line in enumerate(lines) if line.startswith("Ticker,"))
        reader = csv.DictReader(StringIO("\n".join(lines[header_index:])))
        items = []
        for row in reader:
            ticker = normalize_ticker(row.get("Ticker", ""))
            name = clean_csv_value(row.get("Name", ""))
            sector = clean_csv_value(row.get("Sector", ""))
            asset_class = clean_csv_value(row.get("Asset Class", ""))
            exchange = clean_csv_value(row.get("Exchange", ""))
            if not ticker or asset_class != "Equity" or exchange == "-":
                continue
            items.append(
                {
                    "ticker": ticker,
                    "name": titleize_name(name),
                    "sector": sector,
                    "industry": "",
                    "indexes": ["Russell 2000"],
                }
            )
        return items
    except Exception:
        return []


def fetch_nasdaq_listed_universe():
    try:
        body = fetch_text(NASDAQ_LISTED_URL, timeout=10)
        items = []
        for line in body.splitlines():
            if not line or line.startswith("Symbol|") or line.startswith("File Creation Time"):
                continue
            parts = line.split("|")
            if len(parts) < 8:
                continue
            symbol, security_name, market_category, test_issue, financial_status, round_lot, etf, next_shares = parts[:8]
            ticker = normalize_ticker(symbol)
            name = clean_nasdaq_security_name(security_name)
            if not ticker or not name:
                continue
            if test_issue.upper() == "Y" or etf.upper() == "Y" or next_shares.upper() == "Y":
                continue
            if is_non_common_nasdaq_security(security_name):
                continue
            items.append(
                {
                    "ticker": ticker,
                    "name": name,
                    "sector": infer_nasdaq_sector(name),
                    "industry": "",
                    "indexes": ["Nasdaq Listed"],
                    "exchange": "Nasdaq",
                    "marketCategory": market_category,
                    "financialStatus": financial_status,
                    "roundLotSize": clean_csv_value(round_lot),
                }
            )
        return items
    except Exception:
        return []


def clean_nasdaq_security_name(value):
    name = clean_csv_value(value)
    name = re.sub(r"\s*-\s*(Common Stock|Ordinary Shares|Class [A-Z] Common Stock|Class [A-Z] Ordinary Shares|American Depositary Shares|ADS|ADR).*", "", name, flags=re.IGNORECASE)
    name = re.sub(r"\s*\(.*?\)\s*$", "", name).strip()
    return titleize_name(name.upper()) if name.isupper() else name


def is_non_common_nasdaq_security(value):
    name = clean_csv_value(value).lower()
    blocked = [
        " warrant",
        " right",
        " unit",
        " preferred",
        " preference",
        " notes due",
        " senior note",
        " debenture",
        " bond",
        "contingent value right",
    ]
    return any(token in name for token in blocked)


def infer_nasdaq_sector(name):
    value = clean_csv_value(name).lower()
    rules = [
        (("therapeutics", "pharma", "bio", "medical", "health", "oncology", "genetic", "clinic"), "Health Care"),
        (("semiconductor", "chip", "micro", "silicon"), "Information Technology"),
        (("software", "cloud", "data", "cyber", "digital", "technology", "systems", "ai"), "Information Technology"),
        (("bank", "bancorp", "financial", "capital", "insurance", "trust"), "Financials"),
        (("energy", "oil", "gas", "solar", "power", "renewable"), "Energy"),
        (("restaurant", "retail", "brands", "apparel", "travel", "hotel", "auto"), "Consumer Discretionary"),
        (("food", "beverage", "grocery", "consumer"), "Consumer Staples"),
        (("industrial", "aerospace", "manufacturing", "machinery", "logistics"), "Industrials"),
        (("media", "communications", "telecom", "entertainment", "streaming"), "Communication Services"),
        (("reit", "realty", "property", "properties"), "Real Estate"),
        (("materials", "mining", "metals", "chemical"), "Materials"),
        (("utility", "water", "electric"), "Utilities"),
    ]
    for needles, sector in rules:
        if any(needle in value for needle in needles):
            return sector
    return "Nasdaq Listed"


def clean_html(value):
    value = re.sub(r"<sup.*?</sup>", "", value, flags=re.DOTALL | re.IGNORECASE)
    value = re.sub(r"<[^>]+>", "", value)
    return html.unescape(value).strip()


def clean_csv_value(value):
    return str(value or "").replace("\ufeff", "").replace("\xa0", " ").strip()


def normalize_ticker(value):
    ticker = clean_csv_value(value).replace(".", "-").replace(" ", "").upper()
    if not re.match(r"^[A-Z0-9][A-Z0-9-]{0,9}$", ticker):
        return ""
    return ticker


def titleize_name(value):
    words = clean_csv_value(value).split()
    small_words = {"A", "AN", "AND", "CLASS", "OF", "THE", "INC", "CORP", "LTD", "PLC", "CO"}
    return " ".join(word if word in small_words else word.capitalize() for word in words)


def fetch_yahoo_quote(item):
    try:
        quote = fetch_yahoo_raw(item["symbol"])
        price = quote["price"] if quote else None
        change_percent = quote["changePercent"] if quote else None
        previous = None if quote is None or change_percent == -100 else price / (1 + change_percent / 100)
        change = None if quote is None or previous is None else price - previous
        change_percent = None if change is None else (change / previous) * 100
        return {
            "name": item["name"],
            "value": format_market_value(item["symbol"], price),
            "change": format_change(change, change_percent),
            "tone": market_tone(item["symbol"], change),
            "note": item["note"],
            "source": "Yahoo Finance",
        }
    except Exception:
        return {
            "name": item["name"],
            "value": "N/A",
            "change": "데이터 확인 필요",
            "tone": "mixed",
            "note": item["note"],
            "source": "Yahoo Finance",
        }


def fetch_flow_asset(item):
    quote = fetch_yahoo_raw(item["symbol"])
    if not quote:
        return None
    return {
        "symbol": item["symbol"],
        "name": item["name"],
        "group": item["group"],
        "price": quote["price"],
        "changePercent": quote["changePercent"],
        "changeLabel": f"{quote['changePercent']:+.2f}%",
    }


def fetch_yahoo_raw(symbol):
    try:
        url = f"https://query1.finance.yahoo.com/v8/finance/chart/{quote_plus(symbol)}?range=5d&interval=1d"
        body = fetch_text(url, timeout=5)
        data = json.loads(body)
        result = data["chart"]["result"][0]
        meta = result["meta"]
        previous = meta.get("chartPreviousClose") or meta.get("previousClose")
        price = meta.get("regularMarketPrice")
        if previous in (None, 0) or price is None:
            return None
        return {"price": float(price), "changePercent": ((float(price) - float(previous)) / float(previous)) * 100}
    except Exception:
        return None


def fetch_yahoo_series(symbol, period="1y"):
    try:
        url = f"https://query1.finance.yahoo.com/v8/finance/chart/{quote_plus(symbol)}?range={period}&interval=1d"
        body = fetch_text(url, timeout=6)
        data = json.loads(body)
        result = data["chart"]["result"][0]
        quote = result["indicators"]["quote"][0]
        closes = [float(value) for value in quote.get("close", []) if value is not None]
        volumes = [float(value) for value in quote.get("volume", []) if value is not None]
        return {"close": closes, "volume": volumes}
    except Exception:
        return {"close": [], "volume": []}


PRICE_RANGES = {
    "1D": {"range": "1d", "interval": "5m", "label": "1일"},
    "5D": {"range": "5d", "interval": "15m", "label": "5일"},
    "1M": {"range": "1mo", "interval": "1d", "label": "1개월"},
    "3M": {"range": "3mo", "interval": "1d", "label": "3개월"},
    "6M": {"range": "6mo", "interval": "1d", "label": "6개월"},
    "1Y": {"range": "1y", "interval": "1d", "label": "1년"},
}


def fetch_price_snapshot(ticker, range_key="3M"):
    selected_range = PRICE_RANGES.get(range_key, PRICE_RANGES["3M"])
    try:
        url = (
            f"https://query1.finance.yahoo.com/v8/finance/chart/{quote_plus(ticker)}"
            f"?range={selected_range['range']}&interval={selected_range['interval']}"
        )
        body = fetch_text(url, timeout=6)
        data = json.loads(body)
        result = data["chart"]["result"][0]
        meta = result["meta"]
        quote = result["indicators"]["quote"][0]
        timestamps = result.get("timestamp", [])
        closes = quote.get("close", [])
        history = []
        for timestamp, close in zip(timestamps, closes):
            if close is None:
                continue
            history.append({"date": str(timestamp), "close": round(float(close), 2)})
        price = meta.get("regularMarketPrice")
        previous = meta.get("chartPreviousClose") or meta.get("previousClose")
        change = None if price is None or previous in (None, 0) else float(price) - float(previous)
        change_percent = None if change is None else (change / float(previous)) * 100
        analyst = fetch_yahoo_analyst_targets(ticker)
        targets = analyst.get("targets") if analyst else None
        target_source = analyst.get("source") if analyst else None
        targets_as_of = analyst.get("asOf") if analyst else None
        targets_reco = analyst.get("recommendation") if analyst else None
        targets_analysts = analyst.get("analystCount") if analyst else None
        return {
            "ticker": ticker,
            "range": range_key if range_key in PRICE_RANGES else "3M",
            "rangeLabel": selected_range["label"],
            "price": round(float(price), 2) if price is not None else None,
            "currency": meta.get("currency", "USD"),
            "change": round(change, 2) if change is not None else None,
            "changePercent": round(change_percent, 2) if change_percent is not None else None,
            "history": history[-64:],
            "targets": targets if targets else BANK_PRICE_TARGETS.get(ticker, []),
            "targetsAsOf": targets_as_of,
            "targetsRecommendation": targets_reco,
            "targetsAnalystCount": targets_analysts,
            "targetSource": target_source or "최근 공개 애널리스트 리포트 스냅샷(정적 샘플)",
            "targetsNote": None if targets else "목표주가는 데모용 정적 스냅샷입니다. 최신 리포트 반영을 위해서는 별도 데이터 소스 연동이 필요합니다.",
        }
    except Exception as error:
        analyst = fetch_yahoo_analyst_targets(ticker)
        targets = analyst.get("targets") if analyst else None
        target_source = analyst.get("source") if analyst else None
        targets_as_of = analyst.get("asOf") if analyst else None
        targets_reco = analyst.get("recommendation") if analyst else None
        targets_analysts = analyst.get("analystCount") if analyst else None
        return {
            "ticker": ticker,
            "range": range_key if range_key in PRICE_RANGES else "3M",
            "rangeLabel": selected_range["label"],
            "price": None,
            "currency": "USD",
            "change": None,
            "changePercent": None,
            "history": [],
            "targets": targets if targets else BANK_PRICE_TARGETS.get(ticker, []),
            "targetsAsOf": targets_as_of,
            "targetsRecommendation": targets_reco,
            "targetsAnalystCount": targets_analysts,
            "targetSource": target_source or "최근 공개 애널리스트 리포트 스냅샷(정적 샘플)",
            "targetsNote": None if targets else "목표주가는 데모용 정적 스냅샷입니다. 최신 리포트 반영을 위해서는 별도 데이터 소스 연동이 필요합니다.",
            "error": str(error),
        }


def fetch_yahoo_quote_summary(symbol, modules):
    modules_param = ",".join(modules)

    def loader():
        url = f"https://query2.finance.yahoo.com/v10/finance/quoteSummary/{quote_plus(symbol)}?modules={quote_plus(modules_param)}"
        body = fetch_text(url, timeout=6)
        data = json.loads(body)
        result = (data.get("quoteSummary") or {}).get("result") or []
        return result[0] if result else None

    return cached_generic(YAHOO_CACHE, f"yahoo:summary:{symbol}:{modules_param}", 60 * 30, loader)


def fetch_yahoo_analyst_targets(symbol):
    try:
        summary = fetch_yahoo_quote_summary(symbol, ["financialData"])
        if not summary:
            return None
        financial = summary.get("financialData") or {}

        def raw_number(field):
            node = financial.get(field)
            if isinstance(node, dict):
                return node.get("raw")
            return None

        mean_target = raw_number("targetMeanPrice")
        high_target = raw_number("targetHighPrice")
        low_target = raw_number("targetLowPrice")
        analyst_count = raw_number("numberOfAnalystOpinions")
        recommendation = financial.get("recommendationKey")

        if mean_target is None and high_target is None and low_target is None and analyst_count is None and not recommendation:
            return None

        targets = []
        if mean_target is not None:
            targets.append({"bank": "Yahoo 평균 목표가", "target": round(float(mean_target), 2)})
        if high_target is not None:
            targets.append({"bank": "Yahoo 최고 목표가", "target": round(float(high_target), 2)})
        if low_target is not None:
            targets.append({"bank": "Yahoo 최저 목표가", "target": round(float(low_target), 2)})
        return {
            "asOf": today_iso(),
            "source": "Yahoo Finance (consensus)",
            "targets": targets,
            "recommendation": recommendation or None,
            "analystCount": float(analyst_count) if analyst_count is not None else None,
        }
    except Exception:
        return None


def fetch_sec_filings(ticker, limit=6):
    ticker = normalize_ticker(ticker)
    if not ticker:
        return []

    def loader():
        try:
            url = f"https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK={quote_plus(ticker)}&owner=exclude&count=40&output=atom"
            xml_body = fetch_text(url, timeout=8)
            root = ET.fromstring(xml_body)
            ns = {"atom": "http://www.w3.org/2005/Atom"}
            items = []
            for entry in root.findall("atom:entry", ns)[: max(1, int(limit))]:
                title = entry.findtext("atom:title", default="", namespaces=ns).strip()
                updated = entry.findtext("atom:updated", default="", namespaces=ns).strip()
                link_node = entry.find("atom:link[@rel='alternate']", ns)
                href = link_node.attrib.get("href", "").strip() if link_node is not None else ""
                form_match = re.search(r"\\b(10-K|10-Q|8-K|S-1|20-F|6-K)\\b", title)
                form = form_match.group(1) if form_match else ""
                if not title:
                    continue
                items.append({"title": title, "form": form, "updated": updated, "url": href})
            return items
        except Exception:
            return []

    return cached_generic(SEC_CACHE, f"sec:filings:{ticker}", 60 * 30, loader) or []


def build_flow_links(weakest, strongest):
    links = []
    for index, target in enumerate(strongest):
        source = weakest[index % len(weakest)] if weakest else None
        if not source:
            continue
        strength = abs(target["changePercent"] - source["changePercent"])
        links.append(
            {
                "from": source["name"],
                "to": target["name"],
                "label": f"{source['changeLabel']} → {target['changeLabel']}",
                "strength": max(18, min(100, round(strength * 18))),
            }
        )
    return links


def build_flow_summary(weakest, strongest):
    if not weakest or not strongest:
        return "오늘 자금 흐름을 계산할 데이터가 부족합니다."
    leader = strongest[0]
    laggard = weakest[0]
    return f"오늘은 {laggard['name']}({laggard['changeLabel']})보다 {leader['name']}({leader['changeLabel']}) 쪽 가격 탄력이 강합니다. 단기 자금은 상대 약세 자산에서 상대 강세 자산으로 이동하는 흐름으로 해석합니다."


def fetch_fear_greed():
    series_symbols = ["^GSPC", "^VIX", "^CPC", "SPY", "QQQ", "IWM", "RSP", "TLT", "HYG", "LQD"]
    with ThreadPoolExecutor(max_workers=10) as executor:
        series = dict(zip(series_symbols, executor.map(fetch_yahoo_series, series_symbols)))

    components = [
        score_market_momentum(series.get("^GSPC", {})),
        score_price_strength_proxy(series),
        score_breadth_proxy(series),
        score_put_call(series.get("^CPC", {})),
        score_volatility(series.get("^VIX", {})),
        score_safe_haven(series),
        score_junk_bond(series),
    ]
    valid_scores = [component for component in components if component is not None]

    if not valid_scores:
        valid_scores = fetch_fallback_fear_greed_scores()

    if valid_scores:
        score = round(sum(valid_scores) / len(valid_scores))
        return {
            "name": "공포·탐욕지수",
            "value": f"{score:.0f}",
            "change": translate_fear_greed_score(score),
            "tone": "positive" if score >= 56 else "negative" if score <= 44 else "mixed",
            "note": f"CNN 7요소 기반 자체 산식, {len(valid_scores)}/7개 지표 반영",
            "source": "자체 계산",
        }

    return {
        "name": "공포·탐욕지수",
        "value": "N/A",
        "change": "데이터 확인 필요",
        "tone": "mixed",
        "note": "시장 데이터가 부족해 자체 공포·탐욕 점수를 계산하지 못했습니다.",
        "source": "자체 계산",
    }


def score_market_momentum(sp500):
    closes = sp500.get("close", [])
    if len(closes) < 125:
        return None
    latest = closes[-1]
    moving_average = sum(closes[-125:]) / 125
    return clamp_score(50 + ((latest / moving_average) - 1) * 500)


def score_price_strength_proxy(series):
    returns = [
        period_return(series.get(symbol, {}).get("close", []), 63)
        for symbol in ("SPY", "QQQ", "IWM")
    ]
    returns = [value for value in returns if value is not None]
    if not returns:
        return None
    return clamp_score(50 + (sum(returns) / len(returns)) * 250)


def score_breadth_proxy(series):
    rsp_return = period_return(series.get("RSP", {}).get("close", []), 21)
    spy_return = period_return(series.get("SPY", {}).get("close", []), 21)
    iwm_return = period_return(series.get("IWM", {}).get("close", []), 21)
    if rsp_return is None or spy_return is None:
        return None
    breadth = ((rsp_return - spy_return) + ((iwm_return or 0) - spy_return)) / 2
    return clamp_score(50 + breadth * 500)


def score_put_call(put_call):
    closes = put_call.get("close", [])
    if not closes:
        return None
    return clamp_score(linear_score(closes[-1], 1.25, 0.65))


def score_volatility(vix):
    closes = vix.get("close", [])
    if not closes:
        return None
    return clamp_score(linear_score(closes[-1], 32, 12))


def score_safe_haven(series):
    spy_return = period_return(series.get("SPY", {}).get("close", []), 21)
    tlt_return = period_return(series.get("TLT", {}).get("close", []), 21)
    if spy_return is None or tlt_return is None:
        return None
    return clamp_score(50 + (spy_return - tlt_return) * 250)


def score_junk_bond(series):
    hyg_return = period_return(series.get("HYG", {}).get("close", []), 21)
    lqd_return = period_return(series.get("LQD", {}).get("close", []), 21)
    if hyg_return is None or lqd_return is None:
        return None
    return clamp_score(50 + (hyg_return - lqd_return) * 400)


def fetch_fallback_fear_greed_scores():
    quote_symbols = ["SPY", "QQQ", "IWM", "^VIX", "TLT", "HYG", "LQD"]
    with ThreadPoolExecutor(max_workers=7) as executor:
        quotes = dict(zip(quote_symbols, executor.map(fetch_yahoo_raw, quote_symbols)))

    scores = []
    risk_changes = [
        quotes[symbol]["changePercent"]
        for symbol in ("SPY", "QQQ", "IWM")
        if quotes.get(symbol)
    ]
    if risk_changes:
        scores.append(clamp_score(50 + (sum(risk_changes) / len(risk_changes)) * 5))
    if quotes.get("^VIX"):
        scores.append(score_volatility({"close": [quotes["^VIX"]["price"]]}))
    if quotes.get("SPY") and quotes.get("TLT"):
        spread = quotes["SPY"]["changePercent"] - quotes["TLT"]["changePercent"]
        scores.append(clamp_score(50 + spread * 4))
    if quotes.get("HYG") and quotes.get("LQD"):
        spread = quotes["HYG"]["changePercent"] - quotes["LQD"]["changePercent"]
        scores.append(clamp_score(50 + spread * 6))
    return [score for score in scores if score is not None]


def period_return(closes, days):
    if len(closes) <= days or closes[-days - 1] == 0:
        return None
    return (closes[-1] / closes[-days - 1]) - 1


def linear_score(value, fear_value, greed_value):
    if fear_value == greed_value:
        return 50
    return ((value - fear_value) / (greed_value - fear_value)) * 100


def clamp_score(value):
    return max(0, min(100, float(value)))


def translate_fear_greed_score(score):
    if score >= 76:
        return "극단적 탐욕"
    if score >= 56:
        return "탐욕"
    if score >= 45:
        return "중립"
    if score >= 25:
        return "공포"
    return "극단적 공포"


def format_market_value(symbol, value):
    if value is None:
        return "N/A"
    if symbol == "^TNX":
        return f"{float(value):.2f}%"
    if symbol == "^VIX":
        return f"{float(value):.2f}"
    return f"{float(value):,.2f}"


def format_change(change, change_percent):
    if change is None or change_percent is None:
        return "데이터 확인 필요"
    sign = "+" if change >= 0 else ""
    return f"{sign}{change:.2f} ({sign}{change_percent:.2f}%)"


def market_tone(symbol, change):
    if change is None:
        return "mixed"
    if symbol in ("^VIX", "^TNX"):
        return "negative" if change > 0 else "positive" if change < 0 else "mixed"
    return "positive" if change > 0 else "negative" if change < 0 else "mixed"


def translate_fear_greed(rating):
    normalized = str(rating).lower()
    if "extreme greed" in normalized:
        return "극단적 탐욕"
    if "greed" in normalized:
        return "탐욕"
    if "extreme fear" in normalized:
        return "극단적 공포"
    if "fear" in normalized:
        return "공포"
    return "중립"


def fetch_text(url, timeout=5):
    headers = {"Accept-Language": "en-US,en;q=0.9,ko;q=0.8"}
    parsed = urlparse(url)
    host = (parsed.netloc or "").lower()
    if "sec.gov" in host:
        headers["User-Agent"] = "hojae-ya-hojae/1.0 (contact: admin@hojaeyahojae.local)"
        headers["Accept"] = "application/atom+xml,application/xml,text/html;q=0.9,*/*;q=0.8"
    else:
        headers["User-Agent"] = "Mozilla/5.0"
    request = Request(url, headers=headers)
    with urlopen(request, timeout=timeout) as response:
        return response.read().decode("utf-8", errors="ignore")


def translate_to_korean(text):
    if not text:
        return text
    if text in TRANSLATION_CACHE:
        return TRANSLATION_CACHE[text]
    try:
        url = (
            "https://translate.googleapis.com/translate_a/single"
            f"?client=gtx&sl=auto&tl=ko&dt=t&q={quote_plus(text)}"
        )
        body = fetch_text(url, timeout=3)
        data = json.loads(body)
        translated = "".join(part[0] for part in data[0] if part and part[0]).strip()
        TRANSLATION_CACHE[text] = translated or text
    except Exception:
        TRANSLATION_CACHE[text] = text
    return TRANSLATION_CACHE[text]


def clean_news_snippet(value):
    if not value:
        return ""
    text = re.sub(r"<[^>]+>", " ", value)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:320]


def extract_article_metadata(url):
    if not url:
        return {"image": "", "description": ""}
    if url in IMAGE_CACHE:
        return IMAGE_CACHE[url]
    try:
        body = fetch_text(url, timeout=2)
        image_patterns = [
            r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']',
            r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']',
            r'<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\']([^"\']+)["\']',
            r'<img[^>]+src=["\'](https?://[^"\']+)["\']',
        ]
        description_patterns = [
            r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\']([^"\']+)["\']',
            r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:description["\']',
            r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']',
            r'<meta[^>]+name=["\']twitter:description["\'][^>]+content=["\']([^"\']+)["\']',
        ]
        image = ""
        for pattern in image_patterns:
            match = re.search(pattern, body, flags=re.IGNORECASE)
            if match:
                image = html.unescape(match.group(1))
                break
        if image.startswith("//"):
            image = f"https:{image}"
        description = ""
        for pattern in description_patterns:
            match = re.search(pattern, body, flags=re.IGNORECASE)
            if match:
                description = clean_news_snippet(match.group(1))
                break
        IMAGE_CACHE[url] = {"image": image if image.startswith("http") else "", "description": description}
    except Exception:
        IMAGE_CACHE[url] = {"image": "", "description": ""}
    return IMAGE_CACHE[url]


def enrich_item(item):
    metadata = extract_article_metadata(item["url"])
    snippet = item.get("snippet") or metadata.get("description", "")
    return {
        **item,
        "titleKo": translate_to_korean(item["title"]),
        "snippet": snippet,
        "snippetKo": translate_to_korean(snippet) if snippet else "",
        "image": metadata.get("image", ""),
    }


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    port = int(os.environ.get("PORT", "4173"))
    server = ThreadingHTTPServer(("0.0.0.0", port), ResearchDeskHandler)
    print(f"Research Desk running at http://0.0.0.0:{port}")
    server.serve_forever()
