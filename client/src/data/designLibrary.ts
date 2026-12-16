import { expandedDesignTerms } from "./designGlossary";
import { designPrompts } from "./designPrompts";

export type DesignResource = {
  name: string;
  category: "3D·인터랙티브" | "스크롤 스토리텔링" | "모션·애니메이션" | "UI 컴포넌트" | "영감·도구";
  useWhen: string;
  description: string;
  url: string;
  note: string;
};

export const designResources: DesignResource[] = [
  { name: "Spline", category: "3D·인터랙티브", useWhen: "웹에 직접 조작할 수 있는 3D 장면을 넣고 싶을 때", description: "브라우저에서 3D 장면을 만들고 공유하는 도구입니다.", url: "https://spline.design/web", note: "게시·내장 방식과 요금·사용 조건을 공식 페이지에서 확인하세요." },
  { name: "Three.js", category: "3D·인터랙티브", useWhen: "코드로 3D 장면과 인터랙션을 직접 제어할 때", description: "브라우저 기반 3D 그래픽 라이브러리의 공식 문서와 예제를 제공합니다.", url: "https://threejs.org/docs/", note: "기기별 GPU 성능과 리소스 정리를 고려하세요." },
  { name: "React Three Fiber", category: "3D·인터랙티브", useWhen: "React 화면 안에서 Three.js 장면을 구성할 때", description: "Three.js 장면을 React 방식으로 선언하고 관리하는 렌더러입니다.", url: "https://r3f.docs.pmnd.rs/", note: "React와 Three.js 버전 호환성 및 성능 지침을 확인하세요." },
  { name: "Theatre.js", category: "3D·인터랙티브", useWhen: "3D 장면의 타임라인과 카메라 연출을 조정할 때", description: "웹 그래픽과 애니메이션을 시각적으로 편집하는 도구입니다.", url: "https://www.theatrejs.com/", note: "내보내기·런타임 조건을 공식 문서에서 확인하세요." },
  { name: "GSAP ScrollTrigger", category: "스크롤 스토리텔링", useWhen: "스크롤 위치에 맞춰 장면을 재생하거나 고정할 때", description: "스크롤 진입, 고정, 진행률 연동 애니메이션을 제어합니다.", url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/", note: "스크롤 가로채기를 피하고 키보드와 reduced-motion 동작을 별도 설계하세요." },
  { name: "Motion for React", category: "모션·애니메이션", useWhen: "React UI의 상태 전환과 제스처를 구현할 때", description: "React용 모션 컴포넌트와 제스처 API를 문서와 함께 살펴봅니다.", url: "https://motion.dev/docs/react", note: "현재 패키지 설치법과 접근성 동작을 문서에서 확인하세요." },
  { name: "LottieFiles", category: "모션·애니메이션", useWhen: "벡터 기반 로딩·상태 애니메이션을 찾을 때", description: "Lottie 애니메이션 제작·공유와 웹 재생 옵션을 제공합니다.", url: "https://lottiefiles.com/", note: "개별 파일마다 제작자 표시와 재사용 라이선스를 확인하세요." },
  { name: "Rive", category: "모션·애니메이션", useWhen: "상태에 반응하는 인터랙티브 벡터 애니메이션이 필요할 때", description: "상태 머신 기반의 인터랙티브 애니메이션 제작 도구입니다.", url: "https://rive.app/", note: "런타임 크기, 계정 요구사항 및 에셋 라이선스를 확인하세요." },
  { name: "AnimateIcons", category: "모션·애니메이션", useWhen: "아이콘에 상태별 전환을 더할 때", description: "SVG 아이콘에 인터랙션을 더한 아이콘 라이브러리입니다.", url: "https://animateicons.in/", note: "사용 전 프로젝트 라이선스와 설치 방식을 확인하세요." },
  { name: "Animate UI", category: "모션·애니메이션", useWhen: "React에 바로 적용할 모션 컴포넌트를 찾을 때", description: "Motion 기반의 React 애니메이션 컴포넌트와 예제를 살펴봅니다.", url: "https://animate-ui.com/docs/react", note: "React 환경과 각 컴포넌트의 접근성 옵션을 확인하세요." },
  { name: "Tween UI", category: "모션·애니메이션", useWhen: "GSAP·CSS 기반 화면 전환 예제를 찾을 때", description: "GSAP, CSS 기반 UI 컴포넌트와 페이지 모션 예제를 모았습니다.", url: "https://tween-ui.staticmania.com/installation/setup-guide", note: "설치 요구 사항과 사용 조건은 공식 문서에서 확인하세요." },
  { name: "Vengeance UI", category: "모션·애니메이션", useWhen: "호버와 스크롤 동작이 있는 UI 컴포넌트를 찾을 때", description: "스크롤·호버 인터랙션을 적용한 React UI 구성 요소를 제공합니다.", url: "https://www.vengenceui.com/", note: "사용자가 적어준 Vengence UI의 공식 표기는 Vengeance UI입니다." },
  { name: "Uilora", category: "모션·애니메이션", useWhen: "모션 중심 UI 예시를 탐색할 때", description: "웹과 앱에서 활용할 수 있는 모션 중심 컴포넌트 예시를 확인합니다.", url: "https://www.uilora.com/", note: "유료 여부, 계정 조건과 라이선스는 원문에서 확인하세요." },
  { name: "MotionSites", category: "영감·도구", useWhen: "움직임을 잘 쓰는 실제 사이트를 둘러볼 때", description: "웹 애니메이션 패턴과 인터랙션 사례를 찾아봅니다.", url: "https://motionsites.org/motion", note: "레퍼런스는 구조와 움직임을 학습하는 용도로 활용하세요." },
  { name: "Awwwards", category: "영감·도구", useWhen: "완성도 높은 웹사이트 사례를 탐색할 때", description: "웹사이트 디자인·개발 사례와 수상작을 모아 소개합니다.", url: "https://www.awwwards.com/", note: "사이트에서 영감을 얻고 원본 코드·이미지 사용 조건을 따로 확인하세요." },
  { name: "Godly", category: "영감·도구", useWhen: "시각적으로 강한 랜딩 페이지 사례를 찾을 때", description: "디지털 경험과 웹사이트 디자인 레퍼런스를 선별해 보여줍니다.", url: "https://godly.website/", note: "원문 사이트로 이동해 제작자의 맥락과 자산 조건을 확인하세요." },
  { name: "CodePen", category: "영감·도구", useWhen: "작은 인터랙션 데모를 브라우저에서 시험할 때", description: "HTML·CSS·JavaScript 실험과 공유형 코드 데모를 제공합니다.", url: "https://codepen.io/", note: "개별 펜의 라이선스와 외부 의존성을 확인하세요." },
  { name: "UIverse", category: "UI 컴포넌트", useWhen: "버튼·폼 등 단일 UI 예제를 찾을 때", description: "커뮤니티가 만든 버튼, 입력창 등 UI 예제를 찾아봅니다.", url: "https://uiverse.io/", note: "각 예제의 작성자와 재사용 조건을 확인하세요." },
  { name: "shadcn/ui", category: "UI 컴포넌트", useWhen: "프로젝트 안에서 직접 수정할 React 컴포넌트가 필요할 때", description: "복사해 프로젝트에서 직접 소유·수정하는 React 컴포넌트 모음입니다.", url: "https://ui.shadcn.com/docs/components", note: "‘Shi-ui’는 독립된 출처를 확인하지 못해 shadcn/ui를 뜻한 것으로 해석했습니다." },
  { name: "Forge UI · CodeWithKara", category: "UI 컴포넌트", useWhen: "Next.js와 Tailwind용 애니메이션 요소가 필요할 때", description: "Next.js와 Tailwind를 활용한 애니메이션 UI 구성 요소를 둘러봅니다.", url: "https://ui.forge.codewithkara.com/components", note: "Forge UI라는 이름의 다른 프로젝트와 구분해 표시했습니다." },
  { name: "Forge UI · React Admin", category: "UI 컴포넌트", useWhen: "React 관리자 인터페이스 구성 요소를 찾을 때", description: "관리자 화면 제작을 위한 별도 React 컴포넌트 라이브러리입니다.", url: "https://forgeui.org/docs", note: "애니메이션 갤러리와 다른 동명의 라이브러리입니다." },
  { name: "21st.dev", category: "UI 컴포넌트", useWhen: "다양한 React UI 패턴을 찾아 조합할 때", description: "React UI 구성 요소와 페이지 패턴을 검색하고 조합하는 라이브러리입니다.", url: "https://21st.dev/", note: "컴포넌트별 설치·사용 조건을 원문에서 확인하세요." },
];
const coreDesignTerms = [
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

export { designPrompts };
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const designTerms = [
  ...coreDesignTerms.map((term, index) => ({
    ...term,
    id: `basics-${index}-${slugify(term.term)}`,
    english: term.term.split("·").pop()?.trim() || term.term,
    category: "웹 디자인 기초",
    categoryId: "basics",
    whenToUse: term.description,
    example: term.sample,
  })),
  ...expandedDesignTerms,
];
