<p align="center">
  <img src="assets/valuecell.png" style="width: 100%; height: auto;">
</p>

<div align="center" style="line-height: 2;">
    <a href="https://www.python.org/downloads" target="_blank">
        <img src="https://img.shields.io/badge/python-3.12+-blue.svg"
            alt="Python version"></a>
    <a href="LICENSE" target="_blank">
        <img src="https://img.shields.io/badge/license-Apache2.0-red.svg"
            alt="License: Apache2.0"></a>  
    <br>
    <a href="https://discord.com/invite/84Kex3GGAh" target="_blank">
        <img src="https://img.shields.io/discord/1399603591471435907?logo=discord&labelColor=%20%235462eb&logoColor=%20%23f5f5f5&color=%20%235462eb"
            alt="chat on Discord"></a>
    <a href="https://twitter.com/intent/follow?screen_name=valuecell" target="_blank">
        <img src="https://img.shields.io/twitter/follow/valuecell?logo=X&color=%20%23f5f5f5"
            alt="follow on X(Twitter)"></a>
    <a href="https://www.linkedin.com/company/valuecell/" target="_blank">
        <img src="https://custom-icon-badges.demolab.com/badge/LinkedIn-0A66C2?logo=linkedin-white&logoColor=fff"
            alt="follow on LinkedIn"></a>
    <a href="https://www.facebook.com/people/ValueCell/61581410516790/" target="_blank">
        <img src="https://custom-icon-badges.demolab.com/badge/Facebook-1877F2?logo=facebook-white&logoColor=fff"
            alt="follow on Facebook"></a>
</div>


# ValueCell
ValueCell은 금융 애플리케이션을 위한 커뮤니티 주도형 멀티 에이전트 플랫폼입니다. 우리의 임무는 세계 최대의 탈중앙화 금융 에이전트 커뮤니티를 구축하는 것입니다.

주식 선정, 리서치, 추적, 심지어 거래까지 도와주는 최고의 투자 에이전트 팀을 제공합니다.

Discord 커뮤니티에 가입하여 피드백과 문제를 공유하고 더 많은 개발자를 초대하여 기여해 주세요 🔥🔥🔥

>참고: ValueCell 팀원은 커뮤니티 참가자에게 먼저 연락하지 않습니다. 이 프로젝트는 기술 교류만을 위한 것입니다. 투자에는 위험이 따릅니다. ⚠️

# 스크린샷

<p align="center">
  <img src="assets/product/homepage.png" style="width: 100%; height: auto;">
</p>

<p align="center">
  <img src="assets/product/superagent.png" style="width: 100%; height: auto;">
</p>

<p align="center">
  <img src="assets/product/AutoTradingAgent.png" style="width: 100%; height: auto;">
</p>

<p align="center">
  <img src="assets/product/Model_Configuration.png" style="width: 100%; height: auto;">
</p>

<p align="center">
  <img src="assets/product/agent_market.png" style="width: 100%; height: auto;">
</p>


# 주요 기능

<p align="center">
  <img src="assets/architecture.png" style="width: 100%; height: auto;">
</p>


## 멀티 에이전트 시스템
- **DeepResearch 에이전트**: 기본 문서를 자동으로 검색 및 분석하여 정확한 데이터 통찰력과 해석 가능한 요약을 생성합니다.
- **전략 에이전트**: 다중 암호화폐 자산 및 다중 전략 스마트 트레이딩을 지원하며 전략을 자동으로 실행합니다.
- **뉴스 검색 에이전트**: 주요 정보를 실시간으로 추적하기 위해 개인화된 예약 뉴스 전달을 지원합니다.
- **기타**: 더 많은 에이전트가 계획 중입니다...

## 유연한 통합
- **다중 LLM 제공자**: OpenRouter, SiliconFlow, Azure, OpenAI 호환, Google, OpenAI 및 DeepSeek 지원
- **인기 시장 데이터**: 미국 시장, 암호화폐 시장, 홍콩 시장, 중국 시장 등 커버
- **멀티 에이전트 프레임워크 호환**: 연구 및 개발 통합을 위해 Langchain, A2A 프로토콜의 Agno 지원
- **거래소 연결**: 내장된 안전 장치를 갖춘 OKX 및 Binance로의 실시간 라우팅

# 빠른 시작

ValueCell은 포괄적인 웹 인터페이스를 갖춘 Python 기반 애플리케이션입니다. 이 가이드를 따라 애플리케이션을 효율적으로 설정하고 실행하세요.

## 전제 조건

최적의 성능과 간소화된 개발을 위해 다음 도구를 설치하는 것을 권장합니다.

**[uv](https://docs.astral.sh/uv/getting-started/installation/)** - Rust로 구축된 초고속 Python 패키지 및 프로젝트 관리자  
**[bun](https://github.com/oven-sh/bun#install)** - 런타임, 번들러, 테스트 러너 및 패키지 관리자가 포함된 고성능 JavaScript/TypeScript 툴킷

## 설치

1. **저장소 복제**

   ```bash
   git clone https://github.com/ValueCell-ai/valuecell.git
   cd valuecell
   ```

2. **환경 변수 구성**

   ```bash
   cp .env.example .env
   ```
   
   API 키와 기본 설정으로 `.env` 파일을 편집하세요. 이 구성 파일은 모든 에이전트에서 공유됩니다. 자세한 내용은 [구성 가이드](docs/CONFIGURATION_GUIDE.md)를 참조하세요.

## 구성

더 자세한 구성 정보는 [CONFIGURATION_GUIDE](./docs/CONFIGURATION_GUIDE.md)에서 찾을 수 있습니다.

### 모델 제공자
`.env` 파일을 편집하여 선호하는 모델 제공자를 구성하세요.

- **간편 설정**: 모델 제공자의 API 키만 구성하면 됩니다.

- **고급 구성**: 연구형 에이전트의 경우 더 많은 환경 변수를 구성해야 합니다. 자세한 내용은 `.env.example` 파일을 참조하세요.

- **공식 권장 사항**: OpenRouter + 임베딩 모델을 제공하는 공급자를 구성하세요. 이유: 이를 통해 제공자 간에 모델을 빠르게 전환하고 RAG+Memory AI 기능을 제공할 수 있습니다.
  

요구 사항과 선호도에 따라 선호하는 모델과 제공자를 선택하세요.

## 애플리케이션 실행

전체 애플리케이션(프론트엔드, 백엔드 및 에이전트)을 실행합니다.

### Linux / Macos
```bash
bash start.sh
```

### Windows (PowerShell)
```powershell
.\start.ps1
```

## 인터페이스 액세스

- **웹 UI**: 브라우저에서 [http://localhost:1420](http://localhost:1420)으로 이동하세요.
- **로그**: 백엔드 서비스 및 개별 에이전트의 자세한 런타임 정보는 `logs/{timestamp}/*.log`에서 애플리케이션 로그를 모니터링하세요.


## 다음 단계

애플리케이션이 실행되면 웹 인터페이스를 탐색하여 ValueCell의 기능과 능력을 상호 작용할 수 있습니다.

## 라이브 트레이딩

- AI 모델 구성: 웹 인터페이스를 통해 AI 모델 API 키를 추가하세요.
- 거래소 구성: Binance/HyperLiquid/OKX/Coinbase... API 자격 증명을 설정하세요.
- 전략 생성: AI 모델과 거래소를 결합하여 사용자 정의 전략을 만드세요.
- 모니터링 및 제어: 트레이더를 시작/중지하고 실시간으로 성과를 모니터링하세요.

### 지원되는 거래소

| 거래소 | 참고 | 상태 |
| --- | --- | --- |
| **Binance** | 미국 사이트가 아닌 국제 사이트 [binance.com](binance.com)만 지원합니다. USDT-M 선물(USDT 증거금 계약)을 사용합니다. 선물 계정에 충분한 USDT 잔액이 있는지 확인하세요. 거래 쌍 형식: `BTC/USDT` | ✅ 테스트됨 |
| **Hyperliquid** | 증거금 통화로 USDC만 지원합니다. 메인 지갑 주소 + API 지갑 개인 키 인증을 사용합니다([API 탭](https://app.hyperliquid.xyz/API)을 사용하여 신청). 시장가 주문은 자동으로 IoC 지정가 주문으로 변환됩니다. 거래 쌍 형식은 수동으로 `SYMBOL/USDC`로 조정해야 합니다(예: `WIF/USDC`). | ✅ 테스트됨 |
| **OKX** | 인증을 위해 API 키, 비밀 키 및 암호가 필요합니다. USDT 증거금 계약을 지원합니다. 거래 쌍 형식: `BTC/USDT` | ✅ 테스트됨 |
| Coinbase | USDT 증거금 계약을 지원합니다. Coinbase International은 아직 지원되지 않습니다. | 🟡 부분 테스트됨 |
| Gate.io | USDT 증거금 계약을 지원합니다. API 키와 비밀 키가 필요합니다. | 🟡 부분 테스트됨 |
| MEXC | USDT 증거금 계약을 지원합니다. API 키와 비밀 키가 필요합니다. | 🟡 부분 테스트됨 |
| Blockchain | USDT 증거금 계약을 지원합니다. API 키, 비밀 키가 필요합니다. | 🟡 부분 테스트됨 |

**범례**:
- ✅ **테스트됨**: 프로덕션 환경에서 완전히 테스트 및 검증됨
- 🟡 **부분 테스트됨**: 코드 구현은 완료되었지만 완전히 테스트되지 않았으며 디버깅이 필요할 수 있음
- **권장**: 완전히 테스트된 거래소(Binance, Hyperliquid, OKX) 사용을 우선시하세요.

### 주의
- 현재 레버리지 거래만 지원하므로 Perps 계정에 충분한 잔액이 있는지 확인해야 합니다.
- 자금 손실을 방지하기 위해 API 비밀 키를 안전하게 보관해야 합니다. 앱은 비밀 키를 기기에 로컬로 저장하며 인터넷을 통해 제3자에게 전송하지 않습니다.
- 계정 안전을 위해 API 키를 정기적으로 재설정해야 합니다.

---
**참고**: 애플리케이션을 실행하기 전에 모든 전제 조건이 설치되어 있고 환경 변수가 올바르게 구성되어 있는지 확인하세요. 마지막 업데이트 이후 오랜 시간이 지났다면 프로젝트 디렉토리의 데이터베이스 파일(`lancedb/`, `valuecell.db`, `.knowledgebase/`)을 삭제하고 새로 시작할 수 있습니다.

# 개발자

모든 개발자를 Discord 토론 그룹에 초대합니다. 여기서는 커뮤니티 로드맵과 다가오는 기여자 혜택 계획을 정기적으로 공유합니다.

개발 프로세스 및 표준에 대한 자세한 내용은 아래에 제공됩니다: [CONTRIBUTING.md](.github/CONTRIBUTING.md)

# 로드맵

## 🤖 향상된 에이전트 기능
### 트레이딩 기능
- **암호화폐**: OKX, Binance 및 Hyperliquid 거래소를 지원하며 더 많은 거래소 통합이 계획되어 있습니다...
- **증권**: 점진적으로 AI 증권 거래 지원

### 시장 확장
- **유럽 시장**: FTSE, DAX, CAC 40 및 기타 유럽 거래소 지원 추가
- **아시아 시장**: Nikkei 및 신흥 아시아 시장으로 커버리지 확대
- **원자재 시장**: 석유, 금, 은, 농산물 분석
- **외환 시장**: 주요 통화 쌍 및 교차 통화 분석

### 자산 다각화
- **고정 수입**: 국채, 회사채 및 수익률 분석 에이전트
- **파생 상품**: 옵션, 선물 및 복잡한 금융 상품
- **대체 투자**: 사모 펀드, 헤지 펀드 및 벤처 캐피탈 분석

### 고급 알림 및 푸시 유형
- **실시간 알림**: 가격 변동, 거래량 급증 및 기술적 돌파
- **예약 보고서**: 일일/주간/월간 포트폴리오 요약
- **이벤트 기반 알림**: 실적 발표, 배당금 발표, 규제 변경
- **사용자 정의 트리거**: 사용자 정의 조건 및 임계값
- **다중 채널 전달**: Discord 및 웹훅 통합

## ⚙️ 제품 구성 및 개인화
### 멀티 플랫폼 제품
- **데스크톱 지원**: 점진적으로 데스크톱 및 클라이언트 기능 지원
- **데이터베이스 핫 업데이트**: 점진적으로 호환성 업그레이드 지원

### 국제화 (i18n)
- **다국어 지원**: 영어, 중국어(간체/번체), 일본어, 한국어, 스페인어, 프랑스어
- **현지화된 시장 데이터**: 지역별 금융 용어 및 형식
- **문화적 적응**: 시간대, 날짜 형식 및 통화 선호도
- **에이전트 성격 현지화**: 문화적으로 적절한 의사 소통 스타일

### 토큰 및 인증 관리
- **API 키 관리**: 타사 API 키의 안전한 저장 및 교체
- **OAuth 통합**: 주요 금융 데이터 제공자 지원

### 사용자 선호도 및 사용자 정의
- **투자 프로필**: 위험 감수성, 투자 기간 및 전략 선호도
- **UI/UX 사용자 정의**: 다크/라이트 모드, 대시보드 레이아웃 및 위젯 선호도
- **에이전트 행동**: 의사 소통 빈도, 분석 깊이 및 보고 스타일
- **포트폴리오 관리**: 사용자 정의 벤치마크, 성과 지표 및 할당 목표

### 메모리 및 학습 시스템
- **대화 기록**: 세션 전반에 걸친 지속적인 채팅 기록
- **사용자 학습**: 사용자 행동에 기반한 적응형 추천
- **시장 메모리**: 과거 맥락 및 패턴 인식
- **선호도 진화**: 시간이 지남에 따른 추천의 동적 조정

## 🔧 ValueCell SDK 개발
### 핵심 SDK 기능
- **Python SDK**: 에이전트 통합 및 사용자 정의를 위한 포괄적인 라이브러리
- **WebSocket 지원**: 실시간 데이터 스트리밍 및 양방향 통신

### 에이전트 통합 프레임워크
- **플러그인 아키텍처**: 타사 에이전트 및 도구의 쉬운 통합
- **에이전트 레지스트리**: 커뮤니티 기여 에이전트를 위한 마켓플레이스

### 개발자 도구 및 문서
- **대화형 API 탐색기**: 라이브 테스트가 가능한 Swagger/OpenAPI 문서
- **코드 예제**: 여러 프로그래밍 언어로 된 샘플 구현
- **테스트 프레임워크**: 단위 테스트, 통합 테스트 및 모의 데이터 제공자


# Star History

<div align="center">
<a href="https://www.star-history.com/#ValueCell-ai/valuecell&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=ValueCell-ai/valuecell&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=ValueCell-ai/valuecell&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=ValueCell-ai/valuecell&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">
