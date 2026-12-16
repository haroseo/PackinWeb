import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import { Link } from "wouter";
import { applySeo } from "@/lib/seo";
import { designPrompts, designResources, designTerms } from "@/data/designLibrary";
import { designGlossaryCategories } from "@/data/designGlossary";
import "./DesignLibrary.css";

type Section = "resources" | "terms" | "prompts";
const termCategories = [{ id: "all", name: "전체 분야" }, { id: "basics", name: "웹 디자인 기초" }, ...designGlossaryCategories];
const promptCategories = ["전체 분야", ...new Set(designPrompts.map(prompt => prompt.category))];
const resourceCategories = ["전체 분야", ...new Set(designResources.map(resource => resource.category))];
const pageSize = 48;

export default function DesignLibrary() {
  const [section, setSection] = useState<Section>("resources");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체 분야");
  const [page, setPage] = useState(0);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    applySeo({
      title: "웹 디자인 용어 700+ · 3D·인터랙션 프롬프트 — 패킨웹",
      description: "3D 인터랙티브·스크롤 스토리텔링 프롬프트, 웹 UI 자료 원문 링크, 카테고리별 검색과 개별 설명을 갖춘 700개 이상의 웹 디자인 용어 자료실입니다.",
      path: "/design-library/",
    });
  }, []);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const resources = useMemo(() => designResources.filter(item =>
    (category === "전체 분야" || item.category === category) &&
    `${item.name} ${item.category} ${item.useWhen} ${item.description}`.toLocaleLowerCase().includes(normalizedQuery)
  ), [category, normalizedQuery]);
  const terms = useMemo(() => designTerms.filter(item =>
    (category === "전체 분야" || item.category === category) &&
    `${item.term} ${item.english} ${item.category} ${item.description} ${item.example}`.toLocaleLowerCase().includes(normalizedQuery)
  ), [category, normalizedQuery]);
  const prompts = useMemo(() => designPrompts.filter(item =>
    (category === "전체 분야" || item.category === category) &&
    `${item.title} ${item.category} ${item.description} ${item.text}`.toLocaleLowerCase().includes(normalizedQuery)
  ), [category, normalizedQuery]);
  const termPage = terms.slice(page * pageSize, (page + 1) * pageSize);
  const scrollBehavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  function changeSection(next: Section) {
    setSection(next);
    setCategory("전체 분야");
    setQuery("");
    setPage(0);
  }
  function changeCategory(next: string) {
    setCategory(next);
    setPage(0);
  }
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
    { id: "resources", label: "만들기 전에 둘러볼 곳", count: designResources.length },
    { id: "terms", label: "디자인 용어", count: designTerms.length },
    { id: "prompts", label: "AI 프롬프트", count: designPrompts.length },
  ];
  const categories = section === "resources" ? resourceCategories : section === "terms" ? termCategories.map(item => item.name) : promptCategories;
  const visibleCount = section === "resources" ? resources.length : section === "terms" ? terms.length : prompts.length;

  return (
    <div className="page design-library-page">
      <nav className="design-library-breadcrumb" aria-label="현재 위치"><Link href="/">전체 기능</Link><span>/</span><span>웹 디자인 자료실</span></nav>
      <header className="design-library-header">
        <p className="eyebrow"><span>WEB DESIGN FIELD NOTES</span><span>공식 자료 · 용어 · 프롬프트</span></p>
        <h1>필요한 디자인을<br />찾아서 바로 시작하기.</h1>
        <p className="design-library-lead">3D를 움직이고 싶을 때, 스크롤로 이야기를 만들고 싶을 때. 필요한 분야를 고르고 공식 자료와 복사 가능한 프롬프트를 확인하세요.</p>
        <label className="design-library-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">현재 자료 종류에서 검색</span>
          <input value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} placeholder={section === "terms" ? "용어·영문명·설명 검색" : section === "prompts" ? "화면·3D·스크롤 작업 검색" : "필요한 작업이나 자료 이름 검색"} />
          {query && <button type="button" onClick={() => { setQuery(""); setPage(0); }}>지우기</button>}
        </label>
      </header>

      <div className="design-library-tabs" role="tablist" aria-label="자료 종류">
        {sectionTabs.map(tab => <button key={tab.id} type="button" role="tab" aria-selected={section === tab.id} className={section === tab.id ? "is-active" : ""} onClick={() => changeSection(tab.id)}>{tab.label}<span>{tab.count.toLocaleString()}</span></button>)}
      </div>
      <nav className="design-category-board" aria-label="카테고리 갤러리">
        {categories.map(name => <button key={name} type="button" aria-pressed={category === name} className={category === name ? "is-active" : ""} onClick={() => changeCategory(name)}>{name}</button>)}
      </nav>

      {section === "resources" && <section className="design-library-content" aria-label="디자인 작업별 공식 참고 사이트">
        <div className="design-library-section-heading"><div><span>REFERENCE BOARDS</span><h2>필요한 순간에 공식 자료로</h2></div><p>{resources.length}개 사이트</p></div>
        {resources.length === 0 ? <p className="design-library-empty">검색 결과가 없습니다.</p> : <div className="design-resource-gallery">{resources.map(resource => <article className="design-resource-card" key={resource.name}>
          <span className="design-resource-source">{resource.name} · {resource.category}</span>
          <h3>{resource.useWhen}</h3><p>{resource.description}</p>
          <small>{resource.note}</small>
          <a href={resource.url} target="_blank" rel="noopener noreferrer">공식 사이트에서 보기 <ArrowUpRight size={14} /></a>
        </article>)}</div>}
        <p className="design-library-source-note">각 사이트의 예제·코드·이미지는 제공자가 정한 조건에 따라 확인하고 사용하세요. 이 자료실은 원문으로 바로 연결합니다.</p>
      </section>}

      {section === "terms" && <section className="design-library-content" aria-label="웹 디자인 용어 사전">
        <div className="design-library-section-heading"><div><span>VISUAL GLOSSARY</span><h2>웹 디자인 용어 사전</h2></div><p>{terms.length.toLocaleString()}개 항목 · {Math.max(1, Math.ceil(terms.length / pageSize))}페이지</p></div>
        {termPage.length === 0 ? <p className="design-library-empty">일치하는 용어가 없습니다.</p> : <div className="design-term-gallery">{termPage.map(item => <Link href={`/design-library/terms/${item.id}/`} className="design-term-card" key={item.id}>
          <span className="design-term-category">{item.category}</span><h3>{item.term}</h3><small>{item.english}</small><p>{item.description}</p><span className="design-term-open">상세 설명 보기 <ArrowUpRight size={13} /></span>
        </Link>)}</div>}
        {terms.length > pageSize && <nav className="design-pagination" aria-label="용어 페이지 이동"><button type="button" disabled={page === 0} onClick={() => { setPage(current => current - 1); window.scrollTo({ top: 0, behavior: scrollBehavior }); }}>이전</button><span>{page + 1} / {Math.ceil(terms.length / pageSize)}</span><button type="button" disabled={(page + 1) * pageSize >= terms.length} onClick={() => { setPage(current => current + 1); window.scrollTo({ top: 0, behavior: scrollBehavior }); }}>다음</button></nav>}
        <p className="design-library-source-note">용어 설명은 학습을 돕는 요약입니다. 표준·브라우저 API·접근성 적용은 각 공식 문서를 확인하세요.</p>
      </section>}

      {section === "prompts" && <section className="design-library-content" aria-label="디자인 작업별 AI 프롬프트 갤러리">
        <div className="design-library-section-heading"><div><span>PROMPT GALLERY</span><h2>작업별 프롬프트</h2></div><p>{prompts.length}개 카드</p></div>
        <p className="design-library-prompt-intro">필요한 작업의 카드를 골라 프롬프트를 복사하세요. 3D·인터랙티브와 스크롤 스토리텔링을 우선 모았습니다.</p>
        {prompts.length === 0 ? <p className="design-library-empty">검색 결과가 없습니다.</p> : <div className="design-prompt-gallery">{prompts.map(prompt => <article className="design-prompt-card" key={prompt.title}>
          <span className="design-prompt-category">{prompt.category}</span>
          <div className="design-prompt-title"><div><h3>{prompt.title}</h3><p>{prompt.description}</p></div><button type="button" className="design-copy-button" onClick={() => void copyPrompt(prompt.title, prompt.text)} aria-label={`${prompt.title} 프롬프트 복사`}>{copied === prompt.title ? <Check size={15} /> : <Copy size={15} />}{copied === prompt.title ? "복사됨" : "복사"}</button></div>
          <details><summary>프롬프트 내용 보기</summary><pre>{prompt.text}</pre></details>
          {copied === "실패" && <p role="status" className="design-copy-status">복사하지 못했습니다. 안전한 연결에서 다시 시도하세요.</p>}
        </article>)}</div>}
      </section>}
    </div>
  );
}
