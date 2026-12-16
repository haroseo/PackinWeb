import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { categories, type Feature } from "../shared/catalog";
import {
  canonicalUrl,
  HOME_TITLE,
  HOME_DESCRIPTION,
  pageSchema,
  SITE_ORIGIN,
} from "../shared/seo";
import { getCodeExample } from "../client/src/data/codeExamples";
import { designPrompts, designResources, designTerms } from "../client/src/data/designLibrary";

export const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );
const link = (href: string, text: string) =>
  `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;
const paragraph = (heading: string, text: string) =>
  `<section><h2>${heading}</h2><p>${escapeHtml(text)}</p></section>`;
const list = (heading: string, items: string[], ordered = false) =>
  `<section><h2>${heading}</h2><${ordered ? "ol" : "ul"}>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</${ordered ? "ol" : "ul"}></section>`;
const guideList = (features: Feature[]) =>
  `<ul>${features.map(f => `<li>${link(`/features/${f.id}/`, f.title)}<p>${escapeHtml(f.description)}</p></li>`).join("")}</ul>`;

export function featureBody(feature: Feature, features: Feature[]) {
  const category = categories.find(c => c.id === feature.category)!;
  const example = getCodeExample(feature);
  const exampleSection = example
    ? `<section id="example"><h2>${example.categoryPattern ? "카테고리 핵심 로직 패턴" : "핵심 로직 코드 예시"}</h2><p>${example.categoryPattern ? "이 복사 가능한 예시는 기능의 카테고리에 맞춘 독립 실행형 핵심 로직 패턴입니다. 기능 전체나 특정 프레임워크 연동을 구현하지 않으므로 실제 API·데이터 구조·권한 검증은 참고 문서와 서비스 계약에 맞춰 연결하세요." : "이 코드는 PackinWeb이 참고 문서를 바탕으로 작성한 예시이며, 공식 문서의 코드 조각을 그대로 복사한 것이 아닙니다. 프로젝트에 붙이기 전에 입력 검증, 인증·권한, 오류 처리와 저장소 조건을 연결하세요."}</p>${example.prerequisites?.length ? `<div><h3>실행 전 준비</h3><ul>${example.prerequisites.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>` : ""}<h3>${escapeHtml(example.title)}</h3><pre><code>${escapeHtml(example.code)}</code></pre></section>`
    : `<section id="example"><h2>코드 예시를 준비하고 있습니다</h2><p>이 기능에 바로 적용할 수 있도록 검증된 예시를 정리하고 있습니다. 위 참고 문서에서 API 계약과 적용 조건을 확인하세요.</p></section>`;
  return (
    `<nav aria-label="현재 위치">${link("/", "모든 기능")} / ${link(`/categories/${category.id}/`, category.label)}</nav><h1>${escapeHtml(feature.title)} 기능 가이드</h1><p>${escapeHtml(feature.description)}</p>` +
    paragraph("기능 이해하기", feature.overview) +
    paragraph("왜 필요한가요?", feature.why) +
    list("사용자 흐름", feature.flow, true) +
    list("필수 구성 요소", feature.components) +
    list("예외 상황", feature.exceptions) +
    paragraph("보안", feature.security) +
    paragraph("개인정보", feature.privacy) +
    paragraph("접근성", feature.accessibility) +
    paragraph("법률 확인 사항", feature.legal) +
    `<section><h2>구현 방식 비교</h2>${feature.options.map(o => `<h3>${escapeHtml(o.name)}</h3><dl><dt>장점</dt><dd>${escapeHtml(o.pros)}</dd><dt>고려할 점</dt><dd>${escapeHtml(o.cons)}</dd><dt>적합한 경우</dt><dd>${escapeHtml(o.bestFor)}</dd></dl>`).join("")}</section>` +
    list("구현 체크리스트", feature.checklist) +
    `<section id="sources"><h2>참고 문서</h2><ul>${feature.sources.map(s => `<li>${link(s.url, s.title)}</li>`).join("")}</ul></section>` +
    exampleSection +
    `<section><h2>함께 살펴볼 기능</h2>${guideList(features.filter(f => feature.related.includes(f.id)))}</section>`
  );
}

export function vitePluginSeoPages(): Plugin {
  let root: string;
  return {
    name: "packinweb-seo-pages",
    enforce: "post",
    configResolved(config) {
      root = config.root;
    },
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset")
        throw new Error("Built index.html is required for SEO pages");
      const template = String(index.source);
      const dataDirectory = path.join(root, "src/data");
      const featureFiles = fs
        .readdirSync(dataDirectory)
        .filter(f => f.endsWith(".json") && !["expanded-guides.json", "remaining-guides.json"].includes(f));
      const baseFeatures = featureFiles.flatMap(
        f => JSON.parse(fs.readFileSync(path.join(dataDirectory, f), "utf8")) as Feature[]
      );
      const expandedGuides = ["expanded-guides.json", "remaining-guides.json"].flatMap(file => JSON.parse(fs.readFileSync(path.join(dataDirectory, file), "utf8")) as Array<Record<string, unknown>>);
      baseFeatures.push(...expandedGuides.map(guide => {
        const title = guide.title as string;
        const topic = guide.topic as string;
        const source = guide.source as string;
        return {
          id: guide.id as string, title, english: guide.english as string,
          category: guide.category as Feature["category"],
          description: `${topic} ${guide.pitfall as string}`,
          difficulty: guide.difficulty as Feature["difficulty"],
          purposes: guide.purposes as string[], essential: false,
          overview: `${topic} 입력 데이터의 범위와 갱신 시점을 먼저 정의하고, 후보 생성과 최종 선택 단계를 분리합니다. 결과는 설명 가능한 기준으로 표시하고 변경 시 재계산합니다.`,
          why: `${title}은 선택지를 좁히고 반복 작업을 줄이는 데 유용합니다. 입력 데이터의 누락·편향·지연은 결과 품질을 낮추므로 운영 지표와 되돌리기 경로를 함께 설계해야 합니다.`,
          flow: ["필요한 데이터와 제약 조건을 확인한다.", "작은 후보 집합에서 알고리즘을 실행한다.", "결과와 선택 근거를 화면에 전달한다.", "실패·편향·성능을 측정해 규칙을 조정한다."],
          components: ["검증된 입력 데이터", "후보 생성 단계", "점수 또는 제약 처리", "결과 설명과 품질 지표"],
          exceptions: [guide.pitfall as string, "데이터가 없거나 계산이 시간 제한을 넘으면 안전한 기본 결과와 재시도 경로를 제공한다."],
          security: "입력·결과에 접근 권한을 적용하고 사용자 입력을 신뢰하지 않습니다. 계산량과 요청 빈도를 제한합니다.",
          privacy: "개인화에 쓰는 데이터 항목과 보유 기간을 공개하고 최소 정보만 사용합니다. 개인화 기록의 확인·삭제와 비개인화 결과 선택을 지원합니다.",
          accessibility: "결과 순서와 이유를 텍스트로 제공하고 색상만으로 점수 차이를 나타내지 않습니다. 키보드 순서와 상태 알림을 지원합니다.",
          legal: "지역별 개인정보·자동화 의사결정·차별 방지 요구사항을 확인해야 하며, 법률 자문이 아닙니다.",
          checklist: ["입력 데이터의 출처와 갱신 시점을 기록한다.", "빈 입력과 경계값을 처리한다.", "결과 이유와 기본 대안을 표시한다.", "권한·개인정보·계산량 제한을 검토한다.", "정확도·지연·편향 지표를 추적한다."],
          options: [{ name: "규칙 기반", pros: "빠르고 설명하기 쉽습니다.", cons: "규칙이 늘면 유지 비용이 커집니다.", bestFor: "초기 서비스와 명확한 제약" }, { name: "데이터 기반", pros: "많은 신호와 패턴을 반영할 수 있습니다.", cons: "데이터 품질·편향 관리가 필요합니다.", bestFor: "충분한 데이터와 평가 체계가 있는 서비스" }],
          related: ["recommendations", "login", "search"], sources: [{ title: "공식 문서 및 설계 참고 자료", url: source }],
        } satisfies Feature;
      }));
      if (
        !baseFeatures.length ||
        new Set(baseFeatures.map(f => f.id)).size !== baseFeatures.length
      )
        throw new Error("Missing or duplicate feature IDs");
      const features = baseFeatures;
      const urls: string[] = [];
      const emitPage = (
        pathname: string,
        title: string,
        description: string,
        body: string,
        noindex = false,
        filename?: string
      ) => {
        const url = canonicalUrl(pathname);
        const schema = JSON.stringify(
          pageSchema(pathname, title, description, features)
        ).replace(/</g, "\\u003c");
        let html = template
          .replace(
            /<title>[\s\S]*?<\/title>/,
            `<title>${escapeHtml(title)}</title>`
          )
          .replace(
            /<meta\s+(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/g,
            ""
          )
          .replace(/<link rel="canonical"[^>]*>/, "")
          .replace(
            /<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
            ""
          )
          .replace(
            "</head>",
            `<meta name="description" content="${escapeHtml(description)}"/><meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-image-preview:large"}"/><link rel="canonical" href="${url}"/><meta property="og:type" content="${pathname.startsWith("/features/") ? "article" : "website"}"/><meta property="og:site_name" content="PackinWeb"/><meta property="og:locale" content="ko_KR"/><meta property="og:title" content="${escapeHtml(title)}"/><meta property="og:description" content="${escapeHtml(description)}"/><meta property="og:url" content="${url}"/><meta property="og:image" content="${new URL("/brand/packinapp-og.png", SITE_ORIGIN).href}"/><meta property="og:image:alt" content="PackinApp 브랜드 리소스 OG 이미지"/><meta property="og:image:type" content="image/png"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="${escapeHtml(title)}"/><meta name="twitter:description" content="${escapeHtml(description)}"/><script id="page-schema" type="application/ld+json">${noindex ? "{}" : schema}</script></head>`
          )
          .replace(
            /<div id="root">[\s\S]*?<\/div>/,
            `<div id="root"><main><p>${link("/", "PackinWeb · 패킨웹")}</p>${body}<nav aria-label="주요 페이지">${link("/", "모든 기능")} · ${link("/checklist/", "서비스 체크리스트")} · ${link("/about/", "패킨웹 소개")}</nav></main></div>`
          );
        const fileName =
          filename ||
          (pathname === "/"
            ? "index.html"
            : pathname.replace(/^\//, "") + "index.html");
        if (fileName === "index.html") index.source = html;
        else this.emitFile({ type: "asset", fileName, source: html });
        if (!noindex) urls.push(url);
      };
      const categoryLinks = `<nav aria-label="기능 카테고리">${categories.map(c => link(`/categories/${c.id}/`, c.label)).join(" · ")}</nav>`;
      emitPage(
        "/",
        HOME_TITLE,
        HOME_DESCRIPTION,
        `<h1>웹사이트 기능 모음과 구현 가이드</h1><p>${escapeHtml(HOME_DESCRIPTION)}</p>${categoryLinks}${guideList(features)}`
      );
      for (const category of categories) {
        const title = `${category.label} 기능 가이드 — 패킨웹`;
        const description = `${category.description} 패킨웹에서 관련 기능의 흐름과 구현 기준을 확인하세요.`;
        emitPage(
          `/categories/${category.id}/`,
          title,
          description,
          `<h1>${escapeHtml(category.label)}</h1><p>${escapeHtml(description)}</p>${categoryLinks}${guideList(features.filter(f => f.category === category.id))}`
        );
      }
      for (const feature of features)
        emitPage(
          `/features/${feature.id}/`,
          `${feature.title} 가이드 — 패킨웹`,
          `${feature.description} 목적, 사용자 흐름, 보안·접근성 기준과 참고 문서를 확인하세요.`,
          featureBody(feature, features)
        );
      emitPage(
        "/checklist/",
        "서비스 기능 체크리스트 — 패킨웹",
        "SaaS, 커머스, 콘텐츠, 커뮤니티 서비스에 필요한 웹 기능을 유형별 체크리스트로 확인하세요.",
        "<h1>서비스에 필요한 기능 체크리스트</h1><p>SaaS 서비스, 온라인 스토어, 콘텐츠 플랫폼, 커뮤니티에 필요한 기능을 점검하세요. 체크 상태는 브라우저에 저장됩니다.</p>" +
          categoryLinks
      );
      emitPage(
        "/about/",
        "패킨웹 소개 — 웹 기능을 이해하는 레퍼런스",
        "패킨웹은 기획자, 디자이너, 개발자가 웹 기능을 같은 언어로 이해하도록 돕는 한국어 레퍼런스입니다.",
        "<h1>웹을 이루는 기능을 누구나 이해할 수 있게</h1><p>패킨웹(PackinWeb, 패킨앱)은 기획자, 디자이너, 개발자를 위한 웹사이트 기능 모음입니다. 기능별 목적, 사용자 흐름, 예외 상황, 보안, 접근성, 구현 방식과 공식 참고 자료를 확인할 수 있습니다.</p><h2>이용 방법</h2><p>카테고리와 검색으로 기능을 찾고, 가이드와 구현 체크리스트를 읽고, 필요한 기능을 컬렉션에 저장하거나 비교하세요.</p><h2>가이드의 범위</h2><p>패킨웹은 학습과 기획용 레퍼런스입니다. 실제 구현 전 공식 문서의 최신 내용을 확인하세요. 법률 자문이나 운영 환경에서의 안전성을 보증하지 않습니다.</p>" +
          categoryLinks
      );
      emitPage(
        "/brand-resources/",
        "패킨앱 브랜드 리소스 센터 — PackinApp",
        "패킨앱 브랜드 소개와 심벌 로고, 글자 로고, 조합 로고, 공유용 OG 이미지 및 자산별 사용 기준을 확인하세요.",
        `<h1>패킨앱 브랜드 리소스</h1><section><h2>01 소개</h2><p>패킨앱은 웹서비스에 필요한 기능을 목적, 사용자 흐름, 구현 로직과 함께 살펴보도록 정리하는 프로젝트입니다. 현재 공개 사이트는 PackinWeb 이름으로 운영됩니다.</p></section><section><h2>02 심벌 로고</h2><p>정사각형 비율과 검정 바탕·흰색 심벌의 대비를 유지합니다. 최소 24 × 24px으로 표시하고 심벌 너비의 1/4 이상 여백을 둡니다. 아이콘이나 프로필처럼 이름을 쓸 공간이 좁을 때 사용합니다.</p><p><a href="/brand/packinapp-symbol.svg" download>심벌 SVG 다운로드</a></p></section><section><h2>03 글자 로고</h2><p>영문 표기 PackinApp과 Pretendard Bold 계열을 유지합니다. 표시 너비 96px 이상과 글자 높이 절반 이상의 여백을 확보하고 글자 간격을 임의로 바꾸지 않습니다.</p><p><a href="/brand/packinapp-wordmark.svg" download>글자 로고 SVG 다운로드</a></p></section><section><h2>04 심벌과 글자 로고</h2><p>심벌과 글자의 비율, 간격, 배치를 함께 유지하고 최소 너비 160px과 심벌 높이 절반 이상의 여백을 확보합니다. 좁은 공간에는 심벌을 사용합니다.</p><p><a href="/brand/packinapp-lockup.svg" download>조합 로고 SVG 다운로드</a></p></section><section><h2>05 OG 이미지</h2><p>원본은 PNG 1200 × 630px입니다. 1.91:1 비율을 유지하고 가장자리에서 60px 이상 안쪽에 제목과 심벌을 둡니다.</p><p><a href="/brand/packinapp-og.png" download>OG 이미지 PNG 다운로드</a> · <a href="/brand/packinapp-og.svg" download>편집 가능한 SVG 원본</a></p><img src="/brand/packinapp-og.png" alt="PackinApp 브랜드 리소스 OG 이미지" width="1200" height="630"/></section><p><a href="/brand-guide.md" download>전체 브랜드 기준 Markdown 다운로드</a></p>` +
          categoryLinks
      );
      const designLibraryBody = `<h1>웹 디자인 용어 600개 이상과 인터랙티브 디자인 자료</h1><p>3D 인터랙션, 스크롤 스토리텔링, UI 모션 자료를 공식 원문으로 연결하고, ${designTerms.length}개 웹 디자인 용어와 ${designPrompts.length}개 작업별 프롬프트를 찾아볼 수 있습니다.</p><section><h2>필요한 순간에 찾아보는 공식 자료</h2><ul>${designResources.map(resource => `<li><strong>${escapeHtml(resource.useWhen)}</strong> · <a href="${escapeHtml(resource.url)}">${escapeHtml(resource.name)} 공식 사이트 바로가기</a><p>${escapeHtml(resource.description)} ${escapeHtml(resource.note)}</p></li>`).join("")}</ul></section><section><h2>카테고리별 웹 디자인 용어</h2>${[...new Set(designTerms.map(term => term.category))].map(category => { const categoryTerms = designTerms.filter(term => term.category === category); return `<h3>${escapeHtml(category)}</h3><p>${categoryTerms.length}개 개별 설명 페이지</p><ul>${categoryTerms.slice(0, 4).map(term => `<li>${link(`/design-library/terms/${term.id}/`, term.term)} — ${escapeHtml(term.description)}</li>`).join("")}</ul>`; }).join("")}</section><section><h2>3D·스토리텔링 및 웹 디자인 프롬프트</h2>${designPrompts.map(prompt => `<article><h3>${escapeHtml(prompt.category)} · ${escapeHtml(prompt.title)}</h3><p>${escapeHtml(prompt.description)}</p><pre>${escapeHtml(prompt.text)}</pre></article>`).join("")}</section><p>자료 사이트가 제공하는 원본 코드·이미지의 사용 조건은 제공자별로 확인하세요. 이 자료실은 원문으로 연결하고 자체 설명과 예시를 제공합니다.</p>`;
      emitPage(
        "/design-library/",
        "웹 디자인 용어·UI 모션 레퍼런스와 AI 프롬프트 — 패킨웹",
        "AnimateIcons, shadcn/ui, UIverse, 21st.dev 등 웹 UI·애니메이션 자료를 공식 출처와 함께 모았습니다. 웹 디자인 용어 예시와 복사 가능한 AI 프롬프트도 확인하세요.",
        designLibraryBody + categoryLinks
      );
      for (const term of designTerms) {
        const title = `${term.term} 뜻과 웹 디자인 예시 — 패킨웹`;
        const description = `${term.term}(${term.english})의 의미, ${term.category}에서의 사용 맥락, 실제 화면 적용 예시를 알아보세요.`;
        const relatedTerms = designTerms.filter(item => item.categoryId === term.categoryId && item.id !== term.id).slice(0, 5);
        const body = `<nav aria-label="현재 위치">${link("/design-library/", "웹 디자인 자료실")} / ${escapeHtml(term.category)}</nav><h1>${escapeHtml(term.term)}</h1><p><strong>${escapeHtml(term.english)}</strong></p><section><h2>뜻</h2><p>${escapeHtml(term.description)}</p></section><section><h2>언제 쓰나요?</h2><p>${escapeHtml(term.whenToUse)}</p></section><section><h2>웹 화면에서 보는 예시</h2><p>실무에서는 다음처럼 화면과 사용자의 행동에 연결해 생각할 수 있습니다.</p><p><strong>예시:</strong> ${escapeHtml(term.example)}</p></section><section><h2>${escapeHtml(term.category)}에서 함께 볼 용어</h2><ul>${relatedTerms.map(item => `<li>${link(`/design-library/terms/${item.id}/`, item.term)}</li>`).join("")}</ul></section><p>${link("/design-library/", "용어 검색과 관련 자료 보기")}</p>`;
        emitPage(
          `/design-library/terms/${term.id}/`,
          title,
          description,
          body
        );
      }
      for (const [route, title] of [
        ["saved", "내 컬렉션"],
        ["compare", "기능 비교"],
      ])
        emitPage(
          `/${route}/`,
          `${title} — 패킨웹`,
          "브라우저에 저장한 기능을 확인하세요.",
          `<h1>${title}</h1><p>저장한 기능을 보려면 JavaScript를 활성화하세요.</p>`,
          true
        );
      emitPage(
        "/404/",
        "페이지를 찾을 수 없음 — 패킨웹",
        "주소를 확인하거나 기능 라이브러리에서 다시 찾아보세요.",
        "<h1>페이지를 찾을 수 없습니다</h1>" + categoryLinks,
        true,
        "404.html"
      );
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "llms.txt",
        source: `# PackinWeb · 패킨웹 · 패킨앱\n\n> 웹사이트 기능을 설명하는 한국어 기획·구현 레퍼런스. 학습 자료이며 최신 공식 문서를 대체하지 않습니다.\n\n## 카테고리\n${categories.map(c => `- [${c.label}](${canonicalUrl(`/categories/${c.id}`)}): ${c.description}`).join("\n")}\n\n## 기능 가이드\n${features.map(f => `- [${f.title}](${canonicalUrl(`/features/${f.id}`)}): ${f.description}`).join("\n")}\n\n## 사이트\n- [소개](${canonicalUrl("/about")})\n- [서비스 체크리스트](${canonicalUrl("/checklist")})\n- [패킨앱 브랜드 리소스](${canonicalUrl("/brand-resources")})\n- [웹 디자인 자료실](${canonicalUrl("/design-library")})\n- [사이트맵](https://packinweb.pages.dev/sitemap.xml)\n`,
      });
    },
  };
}
