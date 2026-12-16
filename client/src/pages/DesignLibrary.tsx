import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import { applySeo } from "@/lib/seo";
import { designPrompts, designResources, designTerms } from "@/data/designLibrary";
import "./DesignLibrary.css";

type Section = "resources" | "terms" | "prompts";

export default function DesignLibrary() {
  const [section, setSection] = useState<Section>("resources");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    applySeo({
      title: "웹 디자인 용어·UI 모션 레퍼런스와 AI 프롬프트 — 패킨웹",
      description:
        "AnimateIcons, shadcn/ui, UIverse, 21st.dev 등 웹 UI·애니메이션 자료를 공식 출처와 함께 모았습니다. 웹 디자인 용어 예시와 복사 가능한 AI 프롬프트도 확인하세요.",
      path: "/design-library/",
    });
  }, []);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const resources = useMemo(
    () => designResources.filter(item => `${item.name} ${item.category} ${item.description}`.toLocaleLowerCase().includes(normalizedQuery)),
    [normalizedQuery]
  );
  const terms = useMemo(
    () => designTerms.filter(item => `${item.term} ${item.description} ${item.sample}`.toLocaleLowerCase().includes(normalizedQuery)),
    [normalizedQuery]
  );
  const prompts = useMemo(
    () => designPrompts.filter(item => `${item.title} ${item.description} ${item.text}`.toLocaleLowerCase().includes(normalizedQuery)),
    [normalizedQuery]
  );

  async function copyPrompt(title: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(title);
      window.setTimeout(() => setCopied(current => current === title ? "" : current), 1800);
    } catch {
      setCopied("실패");
      window.setTimeout(() => setCopied(""), 2600);
    }
  }

  const sectionTabs: { id: Section; label: string; count: number }[] = [
    { id: "resources", label: "자료 출처", count: designResources.length },
    { id: "terms", label: "디자인 용어", count: designTerms.length },
    { id: "prompts", label: "AI 프롬프트", count: designPrompts.length },
  ];

  return (
    <div className="page design-library-page">
      <div className="design-library-breadcrumb"><a href="/">전체 기능</a><span>/</span><span>웹 디자인 자료실</span></div>
      <header className="design-library-header">
        <p className="eyebrow"><span>WEB DESIGN FIELD NOTES</span><span>자료 · 용어 · 프롬프트</span></p>
        <h1>웹 화면을 만드는 데 필요한<br />레퍼런스 한곳에.</h1>
        <p className="design-library-lead">좋은 UI를 찾고, 용어를 이해하고, AI와 바로 작업을 시작할 수 있도록 웹 디자인 자료를 모았습니다.</p>
        <label className="design-library-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">자료, 용어, 프롬프트 검색</span>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="예: 버튼 애니메이션, 그리드, 랜딩 페이지" />
          {query && <button type="button" onClick={() => setQuery("")}>지우기</button>}
        </label>
      </header>

      <div className="design-library-tabs" role="group" aria-label="웹 디자인 자료 종류">
        {sectionTabs.map(tab => <button key={tab.id} type="button" aria-pressed={section === tab.id} className={section === tab.id ? "is-active" : ""} onClick={() => setSection(tab.id)}>{tab.label}<span>{tab.count}</span></button>)}
      </div>

      {section === "resources" && <section className="design-library-content" aria-label="웹 디자인 참고 자료">
        <div className="design-library-section-heading"><div><span>01 / REFERENCE DIRECTORY</span><h2>만들기 전에 둘러볼 곳</h2></div><p>{resources.length}개 자료 · 공식 사이트로 이동</p></div>
        {!resources.length ? <p className="design-library-empty">검색 결과가 없습니다. 다른 단어로 찾아보세요.</p> : <div className="design-resource-list">{resources.map(resource => <article className="design-resource-row" key={resource.name}><div className="design-resource-meta"><span>{resource.category}</span><span>공식 출처</span></div><div className="design-resource-copy"><h3>{resource.name}</h3><p>{resource.description}</p><small>{resource.note}</small></div><a className="design-resource-link" href={resource.url} target="_blank" rel="noopener noreferrer">원문 보기 <ArrowUpRight size={15} /></a></article>)}</div>}
        <p className="design-library-source-note">자료의 기능·요금·라이선스는 바뀔 수 있습니다. 코드를 사용하기 전에 각 원문의 최신 조건을 확인하세요. 검색 결과의 “Forge UI”는 동명 프로젝트를 구분해 표시했습니다.</p>
      </section>}

      {section === "terms" && <section className="design-library-content" aria-label="웹 디자인 용어와 예시">
        <div className="design-library-section-heading"><div><span>02 / VISUAL GLOSSARY</span><h2>웹 디자인, 화면으로 익히기</h2></div><p>{terms.length}개 기본 용어</p></div>
        {!terms.length ? <p className="design-library-empty">일치하는 용어가 없습니다.</p> : <div className="design-term-grid">{terms.map(item => <article className="design-term-card" key={item.term}><div className={`term-demo term-demo-${item.kind}`} aria-label={`예시: ${item.sample}`}><span>{item.sample}</span></div><h3>{item.term}</h3><p>{item.description}</p></article>)}</div>}
      </section>}

      {section === "prompts" && <section className="design-library-content" aria-label="복사 가능한 웹 디자인 AI 프롬프트">
        <div className="design-library-section-heading"><div><span>03 / PROMPT WORKBENCH</span><h2>복사해서 바로 시작하기</h2></div><p>{prompts.length}개 프롬프트</p></div>
        <p className="design-library-prompt-intro">대괄호 안 내용을 프로젝트에 맞게 채워 AI에 붙여 넣으세요. 출력 결과와 의존성, 라이선스는 직접 확인해야 합니다.</p>
        {!prompts.length ? <p className="design-library-empty">일치하는 프롬프트가 없습니다.</p> : <div className="design-prompt-list">{prompts.map(prompt => <article className="design-prompt-card" key={prompt.title}><div className="design-prompt-title"><div><span>PACKINWEB PROMPT</span><h3>{prompt.title}</h3><p>{prompt.description}</p></div><button type="button" className="design-copy-button" onClick={() => void copyPrompt(prompt.title, prompt.text)} aria-label={`${prompt.title} 프롬프트 복사`}>{copied === prompt.title ? <Check size={16} /> : <Copy size={16} />}{copied === prompt.title ? "복사됨" : "프롬프트 복사"}</button></div><pre>{prompt.text}</pre>{copied === "실패" && <p role="status" className="design-copy-status">복사하지 못했습니다. 페이지가 안전한 연결인지 확인한 뒤 다시 시도하세요.</p>}</article>)}</div>}
      </section>}
    </div>
  );
}
