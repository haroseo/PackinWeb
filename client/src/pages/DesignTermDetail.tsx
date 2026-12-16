import { useEffect } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { applySeo } from "@/lib/seo";
import { designResources, designTerms } from "@/data/designLibrary";
import "./DesignLibrary.css";

export default function DesignTermDetail() {
  const [, params] = useRoute("/design-library/terms/:id");
  const term = designTerms.find(item => item.id === params?.id);

  useEffect(() => {
    if (!term) return;
    applySeo({
      title: `${term.term} 뜻과 웹 디자인 적용 예시 — 패킨웹`,
      description: `${term.term}(${term.english})의 의미, ${term.category}에서의 활용 맥락, 화면 적용 예시를 확인하세요.`,
      path: `/design-library/terms/${term.id}/`,
    });
  }, [term]);

  if (!term) return <main className="page design-library-page"><h1>용어를 찾을 수 없습니다</h1><Link href="/design-library/">자료실로 돌아가기</Link></main>;
  const relatedResource = designResources.find(resource => {
    if (term.category.includes("3D")) return resource.category === "3D·인터랙티브";
    if (term.category.includes("스크롤")) return resource.category === "스크롤 스토리텔링";
    if (term.category.includes("모션")) return resource.category === "모션·애니메이션";
    return false;
  });

  return (
    <main className="page design-library-page design-term-detail">
      <nav className="design-library-breadcrumb" aria-label="현재 위치"><Link href="/design-library/">웹 디자인 자료실</Link><span>/</span><span>{term.category}</span></nav>
      <Link className="design-detail-back" href="/design-library/"><ArrowLeft size={15} /> 용어 목록</Link>
      <p className="eyebrow"><span>DESIGN GLOSSARY · {term.category}</span></p>
      <h1>{term.term}</h1>
      <p className="design-detail-english">{term.english}</p>
      <section className="design-detail-section"><h2>뜻</h2><p>{term.description}</p></section>
      <section className="design-detail-section"><h2>언제 쓰나요?</h2><p>{term.whenToUse}</p></section>
      <section className="design-detail-section"><h2>웹 화면에서 보는 예시</h2><p>실무에서는 다음처럼 화면과 사용자의 행동에 연결해 생각할 수 있습니다.</p><div className="design-detail-example">{term.example}</div></section>
      {relatedResource && <aside className="design-detail-related"><div><small>함께 살펴볼 공식 자료</small><strong>{relatedResource.name}</strong><p>{relatedResource.useWhen}</p></div><a href={relatedResource.url} target="_blank" rel="noreferrer">공식 사이트 <ArrowUpRight size={15} /></a></aside>}
      <Link className="design-detail-back" href="/design-library/">전체 디자인 용어와 프롬프트 보기 <ArrowLeft size={15} /></Link>
    </main>
  );
}
