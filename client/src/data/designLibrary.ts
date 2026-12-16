export type DesignResource = {
  name: string;
  category: "모션·애니메이션" | "UI 컴포넌트" | "영감·도구";
  description: string;
  url: string;
  note: string;
};

export const designResources: DesignResource[] = [
  { name: "AnimateIcons", category: "모션·애니메이션", description: "SVG 아이콘에 인터랙션을 더한 아이콘 라이브러리입니다.", url: "https://animateicons.in/", note: "사용 전 프로젝트 라이선스와 설치 방식을 확인하세요." },
  { name: "Animate UI", category: "모션·애니메이션", description: "Motion 기반의 React 애니메이션 컴포넌트와 예제를 살펴봅니다.", url: "https://animate-ui.com/docs/react", note: "React 환경과 각 컴포넌트의 접근성 옵션을 확인하세요." },
  { name: "Tween UI", category: "모션·애니메이션", description: "GSAP, CSS 기반 UI 컴포넌트와 페이지 모션 예제를 모았습니다.", url: "https://tween-ui.staticmania.com/installation/setup-guide", note: "설치 요구 사항과 사용 조건은 공식 문서에서 확인하세요." },
  { name: "Vengeance UI", category: "모션·애니메이션", description: "스크롤·호버 인터랙션을 적용한 React UI 구성 요소를 제공합니다.", url: "https://www.vengenceui.com/", note: "사용자가 적어준 Vengence UI의 공식 표기는 Vengeance UI입니다." },
  { name: "Uilora", category: "모션·애니메이션", description: "웹과 앱에서 활용할 수 있는 모션 중심 컴포넌트 예시를 확인합니다.", url: "https://www.uilora.com/", note: "유료 여부, 계정 조건과 라이선스는 원문에서 확인하세요." },
  { name: "MotionSites", category: "영감·도구", description: "웹 애니메이션 패턴과 AI 제작용 인터랙션 프롬프트를 살펴봅니다.", url: "https://motionsites.org/motion", note: "레퍼런스는 구조와 움직임을 학습하는 용도로 활용하세요." },
  { name: "UIverse", category: "UI 컴포넌트", description: "커뮤니티가 만든 버튼, 입력창 등 UI 예제를 찾아봅니다.", url: "https://uiverse.io/", note: "각 예제의 작성자와 재사용 조건을 확인하세요." },
  { name: "shadcn/ui", category: "UI 컴포넌트", description: "복사해 프로젝트에서 직접 소유·수정하는 React 컴포넌트 모음입니다.", url: "https://ui.shadcn.com/docs/components", note: "‘Shi-ui’는 독립된 출처를 확인하지 못해 shadcn/ui를 뜻한 것으로 해석했습니다." },
  { name: "Forge UI · CodeWithKara", category: "UI 컴포넌트", description: "Next.js와 Tailwind를 활용한 애니메이션 UI 구성 요소를 둘러봅니다.", url: "https://ui.forge.codewithkara.com/components", note: "Forge UI라는 이름의 다른 프로젝트와 구분해 표시했습니다." },
  { name: "Forge UI · React Admin", category: "UI 컴포넌트", description: "관리자 화면 제작을 위한 별도 React 컴포넌트 라이브러리입니다.", url: "https://forgeui.org/docs", note: "애니메이션 갤러리와 다른 동명의 라이브러리입니다." },
  { name: "21st.dev", category: "UI 컴포넌트", description: "React UI 구성 요소와 페이지 패턴을 검색하고 조합하는 라이브러리입니다.", url: "https://21st.dev/", note: "컴포넌트별 설치·사용 조건을 원문에서 확인하세요." },
];

export const designTerms = [
  { term: "여백 · Spacing", description: "요소 사이의 간격입니다. 일정한 간격 체계를 반복하면 화면이 정돈됩니다.", sample: "gap: 16px", kind: "spacing" },
  { term: "시각적 위계 · Visual hierarchy", description: "크기와 굵기, 색으로 중요한 정보부터 읽히게 하는 순서입니다.", sample: "제목 → 설명 → 행동", kind: "hierarchy" },
  { term: "그리드 · Grid", description: "콘텐츠를 열과 간격에 맞춰 배치하는 정렬 기준입니다.", sample: "12-column layout", kind: "grid" },
  { term: "타이포그래피 · Typography", description: "글꼴, 크기, 굵기, 행간을 정해 읽기 경험을 만드는 방식입니다.", sample: "24 / 32 · 700", kind: "type" },
  { term: "대비 · Contrast", description: "글자와 배경의 밝기·색 차이로 구분과 가독성을 높입니다.", sample: "본문 / 배경", kind: "contrast" },
  { term: "여백 공간 · Whitespace", description: "콘텐츠를 둘러싼 빈 공간으로 정보 덩어리를 구분합니다.", sample: "숨 쉴 공간", kind: "whitespace" },
  { term: "반응형 디자인 · Responsive", description: "화면 너비와 입력 방식에 따라 레이아웃이 자연스럽게 바뀝니다.", sample: "Desktop → Mobile", kind: "responsive" },
  { term: "브레이크포인트 · Breakpoint", description: "레이아웃을 다른 형태로 전환하는 화면 너비 기준입니다.", sample: "@media (max-width: 760px)", kind: "breakpoint" },
  { term: "컴포넌트 · Component", description: "버튼처럼 역할과 모양을 재사용할 수 있게 묶은 UI 단위입니다.", sample: "<Button />", kind: "component" },
  { term: "디자인 토큰 · Design token", description: "색상·간격 같은 반복 값을 이름 붙여 일관되게 관리합니다.", sample: "--color-text", kind: "token" },
  { term: "상태 · UI state", description: "기본·호버·포커스·비활성·오류 등 상호작용 상태입니다.", sample: "default / hover / focus", kind: "state" },
  { term: "마이크로인터랙션 · Microinteraction", description: "작은 동작과 피드백으로 입력 결과를 알려주는 짧은 반응입니다.", sample: "저장 ✓", kind: "micro" },
  { term: "전환 · Transition", description: "속성이 바뀔 때 시작과 끝을 부드럽게 이어줍니다.", sample: "opacity 180ms", kind: "transition" },
  { term: "키프레임 애니메이션 · Keyframes", description: "시간에 따른 여러 모양을 지정해 복합적인 움직임을 만듭니다.", sample: "0% → 100%", kind: "keyframes" },
  { term: "이스 · Easing", description: "움직임의 속도가 시작하고 멈추는 느낌을 결정합니다.", sample: "ease-out", kind: "easing" },
  { term: "모션 감소 · Reduced motion", description: "움직임에 민감한 사용자를 위해 애니메이션을 줄이는 설정입니다.", sample: "prefers-reduced-motion", kind: "reduced" },
  { term: "접근성 · Accessibility", description: "다양한 사용자가 키보드와 보조 기술로도 사용할 수 있게 합니다.", sample: "Tab · focus-visible", kind: "accessibility" },
  { term: "랜딩 페이지 · Landing page", description: "캠페인이나 제품의 핵심 행동을 안내하는 목적형 페이지입니다.", sample: "한 가지 주요 CTA", kind: "landing" },
  { term: "콜투액션 · CTA", description: "가입·구매처럼 사용자가 다음에 할 행동을 안내하는 요소입니다.", sample: "무료로 시작하기", kind: "cta" },
  { term: "정보 구조 · IA", description: "콘텐츠와 메뉴를 분류해 사용자가 목적지를 찾게 하는 구조입니다.", sample: "홈 → 자료 → 상세", kind: "ia" },
];

export const designPrompts = [
  { title: "웹사이트 화면 기획", description: "브랜드와 사용자 흐름부터 정리해 첫 화면을 설계합니다.", text: `너는 웹 UI/UX 디자이너이자 프론트엔드 개발자야.\n목표: [사이트의 목표]\n사용자: [주요 사용자]\n브랜드 분위기: [3개 키워드]\n필수 콘텐츠와 기능: [목록]\n기술 환경: [프레임워크/제약]\n\n먼저 정보 구조와 핵심 사용자 흐름을 제안하고, 그 다음 데스크톱과 모바일에서 작동하는 화면을 구현해. 명확한 시각적 위계, 일관된 여백과 타이포그래피를 사용하고 키보드 접근성, 로딩·빈 상태, 오류 상태, prefers-reduced-motion을 포함해. 가짜 기능이나 확인하지 않은 사실은 만들지 말고, 결정이 필요한 가정은 표시해.` },
  { title: "레퍼런스 동작 구현", description: "참고 화면의 움직임을 분석하고 독자적인 구현으로 옮깁니다.", text: `다음 UI 레퍼런스를 분석해 동작의 목적과 타이밍을 설명한 뒤, 내 프로젝트에 맞는 독자적인 컴포넌트로 구현해.\n레퍼런스 URL: [URL]\n구현할 요소: [요소]\n사용 기술: [기술 스택]\n\n원본 코드를 무단 복사하거나 브랜드 자산을 가져오지 말고, 동작 원리만 참고해 새 코드로 작성해. 터치와 키보드에서도 작동하게 하고, prefers-reduced-motion에서는 움직임을 줄여. 필요한 의존성과 사용 조건을 명시하고 실제 적용 가능한 코드와 파일 경로를 제공해.` },
  { title: "자연스러운 마이크로인터랙션", description: "동작 이유와 접근성까지 포함해 과하지 않은 모션을 설계합니다.", text: `이 UI의 마이크로인터랙션을 설계하고 구현해.\n대상 요소: [버튼/카드/메뉴 등]\n사용자 행동: [행동]\n피드백 목적: [무엇을 알려줄지]\n기술 환경: [기술]\n\n움직임은 동작의 결과를 분명하게 보여주는 데만 사용해. 기본·hover·focus-visible·active·disabled 상태를 설계하고, 키보드·터치 조작과 prefers-reduced-motion을 지원해. 애니메이션 속도와 easing 선택 이유, 복사 가능한 전체 코드를 설명해.` },
  { title: "UI 코드 리뷰와 개선", description: "기존 화면의 가독성·반응형·접근성을 개선하도록 요청합니다.", text: `아래 웹 UI 코드를 사용자 관점에서 리뷰하고, 문제와 개선 코드를 제시해.\n코드/화면: [코드 또는 설명]\n사용자와 기기: [대상]\n제약: [유지해야 할 것]\n\n가독성, 시각적 위계, 반응형 레이아웃, 키보드 접근성, 색 대비, 로딩·오류·빈 상태, 과한 모션 여부를 점검해. 실제로 발견한 문제만 우선순위와 근거를 붙여 설명하고, 수정된 코드는 붙여 넣을 수 있는 단위로 보여줘. 동작을 확인하지 못한 부분은 확인 필요라고 표시해.` },
];
