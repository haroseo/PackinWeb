import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useSearch } from "wouter";
import {
  ArrowUpRight,
  Bookmark,
  CheckCheck,
  ChevronRight,
  Grid2X2,
  GitCompareArrows,
  Menu,
  X,
  Layers,
  BookOpen,
  PanelsTopLeft,
  LogIn,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { categories, features } from "@/data/catalog";
import { useLibrary } from "@/contexts/LibraryContext";
import { BrandMark, categoryIcons } from "./Icons";
import { useAuth } from "@/contexts/AuthContext";
export default function Layout({ children }: { children: ReactNode }) {
  const [rawLocation, navigate] = useLocation();
  const location = rawLocation.replace(/\/$/, "") || "/";
  const query = useSearch();
  const category =
    location.match(/^\/categories\/([^/]+)$/)?.[1] ||
    new URLSearchParams(query).get("category");
  const [menu, setMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 760px)").matches
  );
  const sidebarRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { saved, compare, setCompare } = useLibrary();
  const {
    user,
    isAnonymous,
    loading: authLoading,
    configured,
    signInWithGoogle,
    signOut,
  } = useAuth();
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => {
      setIsMobile(media.matches);
      if (!media.matches) setMenu(false);
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!menu || !isMobile) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebarRef.current
      ?.querySelector<HTMLButtonElement>(".mobile-close")
      ?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const controls = Array.from(
        sidebarRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        ) || []
      ).filter(item => item.getClientRects().length > 0);
      const first = controls[0],
        last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", trap);
      triggerRef.current?.focus();
    };
  }, [menu, isMobile]);
  useEffect(() => {
    setMenu(false);
    window.scrollTo({ top: 0 });
  }, [location, query]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (location !== "/") navigate("/");
        setTimeout(
          () => document.getElementById("feature-search")?.focus(),
          80
        );
      }
      if (e.key === "Escape") setMenu(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [location, navigate]);
  const selected = location === "/" && !category;
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        본문으로 건너뛰기
      </a>
      {menu && (
        <button
          className="menu-scrim"
          aria-label="메뉴 닫기"
          tabIndex={-1}
          onClick={() => setMenu(false)}
        />
      )}
      <aside
        id="webzip-sidebar"
        ref={sidebarRef}
        className={`sidebar ${menu ? "is-open" : ""}`}
        aria-label="주 탐색"
        aria-hidden={isMobile && !menu ? true : undefined}
        inert={isMobile && !menu}
        role={isMobile && menu ? "dialog" : undefined}
        aria-modal={isMobile && menu ? true : undefined}
      >
        <Link className="wordmark" href="/">
          <BrandMark />
          <span>PackinWeb</span>
        </Link>
        <button
          className="mobile-close icon-button"
          onClick={() => setMenu(false)}
          aria-label="메뉴 닫기"
        >
          <X size={20} />
        </button>
        <div className="sidebar-caption">패킨웹 기능 모음</div>
        <nav className="primary-nav">
          <Link className={`nav-item ${selected ? "active" : ""}`} href="/">
            <Grid2X2 size={18} />
            <span>모든 기능</span>
            <span className="nav-count">{features.length}</span>
          </Link>
          <Link
            className={`nav-item ${location === "/saved" ? "active" : ""}`}
            href="/saved/"
          >
            <Bookmark size={18} />
            <span>내 컬렉션</span>
            {saved.length > 0 && (
              <span className="nav-count">{saved.length}</span>
            )}
          </Link>
          <Link
            className={`nav-item ${location === "/compare" ? "active" : ""}`}
            href="/compare/"
          >
            <GitCompareArrows size={18} />
            <span>기능 비교</span>
          </Link>
          <Link
            className={`nav-item ${location === "/checklist" ? "active" : ""}`}
            href="/checklist/"
          >
            <CheckCheck size={18} />
            <span>서비스 체크리스트</span>
          </Link>
          <Link
            className={`nav-item ${location === "/design-library" ? "active" : ""}`}
            href="/design-library/"
          >
            <PanelsTopLeft size={18} />
            <span>웹 디자인 자료실</span>
          </Link>
        </nav>
        <div className="nav-section-label">카테고리</div>
        <nav className="category-nav">
          {categories.map(c => {
            const Icon = categoryIcons[c.id];
            return (
              <Link
                className={`nav-item ${category === c.id ? "active" : ""}`}
                key={c.id}
                href={`/categories/${c.id}/`}
              >
                <Icon size={18} />
                <span>{c.label}</span>
                <span className="category-count">
                  {features.filter(f => f.category === c.id).length}
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <Link className="start-note" href="/checklist/">
            <span className="start-note-icon">
              <Layers size={18} />
            </span>
            <strong>아이디어를 서비스로.</strong>
            <p>
              무엇부터 만들지 고민이라면
              <br />
              체크리스트로 시작해 보세요.
            </p>
            <span className="start-note-link">
              체크리스트 살펴보기 <ArrowUpRight size={14} />
            </span>
          </Link>
          <Link className="about-link" href="/about/">
            <BookOpen size={15} /> 패킨웹 소개 <ArrowUpRight size={13} />
          </Link>
          <div className="sidebar-footer">
            작은 기능이 모여, 더 나은 웹이 됩니다.
            <br />
            <span>© 2026 PackinWeb</span>
          </div>
        </div>
      </aside>
      <div className="workspace" inert={isMobile && menu}>
        <header className="topbar">
          <div className="topbar-left">
            <button
              ref={triggerRef}
              className="mobile-toggle icon-button"
              aria-label="메뉴 열기"
              aria-expanded={menu}
              aria-controls="webzip-sidebar"
              onClick={() => setMenu(true)}
            >
              <Menu size={20} />
            </button>
            <span className="topbar-label">라이브러리</span>
            <ChevronRight size={13} />
            <span>
              {location === "/saved"
                ? "내 컬렉션"
                : location === "/compare"
                  ? "기능 비교"
                  : location === "/checklist"
                    ? "서비스 체크리스트"
                    : location === "/about"
                      ? "패킨웹 소개"
                      : location === "/brand-resources"
                        ? "패킨앱 브랜드 리소스"
                      : location === "/design-library"
                        ? "웹 디자인 자료실"
                      : location.startsWith("/features/")
                        ? "기능 가이드"
                        : "둘러보기"}
            </span>
          </div>
          <div className="topbar-actions">
            {user && !isAnonymous ? (
              <button
                className="account-action"
                onClick={async () => {
                  const { error } = await signOut();
                  if (error) toast.error("로그아웃하지 못했습니다.");
                }}
                title="Google 계정 로그아웃"
              >
                <span>{user.email?.split("@")[0] || "내 계정"}</span>
                <LogOut size={15} />
              </button>
            ) : configured ? (
              <button
                className="account-action"
                disabled={authLoading}
                onClick={async () => {
                  const { error } = await signInWithGoogle();
                  if (error)
                    toast.error("Google 로그인을 시작하지 못했습니다.");
                }}
                title="Google로 로그인"
              >
                <LogIn size={15} />
                <span>
                  {isAnonymous ? "Google 계정 연결" : "Google 로그인"}
                </span>
              </button>
            ) : null}
            <Link className="header-bookmark" href="/saved/">
              <Bookmark size={16} />
              <span>내 컬렉션</span>
            </Link>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="main-footer">
          <div className="footer-main">
            <div className="footer-brand-block">
              <Link className="footer-brand" href="/" aria-label="PackinWeb 홈">
                <BrandMark />
                <span>PackinWeb</span>
              </Link>
              <p>작은 기능이 모여, 더 나은 웹이 됩니다.</p>
              <span className="footer-brand-note">
                웹사이트 기능을 이해하고 구현하는 한국어 래퍼런스
              </span>
            </div>

            <nav className="footer-group" aria-label="사이트 바로가기">
              <h2>바로가기</h2>
              <Link href="/">전체 기능</Link>
              <Link href="/saved/">내 컬렉션</Link>
              <Link href="/compare/">기능 비교</Link>
              <Link href="/checklist/">서비스 체크리스트</Link>
              <Link href="/design-library/">웹 디자인 자료실</Link>
              <Link href="/brand-resources/">패킨앱 브랜드 리소스</Link>
              <Link href="/about/">패킨웹 소개</Link>
            </nav>

            <nav className="footer-group" aria-label="프로젝트">
              <h2>프로젝트</h2>
              <a
                href="https://github.com/haroseo/PackinWeb/blob/main/LICENSE"
                target="_blank"
                rel="noreferrer"
              >
                오픈소스 라이선스 <ArrowUpRight size={13} />
              </a>
              <a href="/sitemap.xml">사이트맵</a>
            </nav>
          </div>

          <div className="footer-bottom">
            <p>
              패킨웹은 학습과 기획을 위한 래퍼런스입니다. 실제 구현 전 서비스
              요구사항과 공식 문서를 확인하세요.
            </p>
            <span>© 2026 PackinWeb</span>
          </div>
        </footer>
      </div>
      {compare.length > 0 && location !== "/compare" && (
        <div className="compare-bar" inert={isMobile && menu}>
          <GitCompareArrows size={18} />
          <strong>{compare.length}개 기능 선택</strong>
          <span>차이를 한눈에 확인해 보세요.</span>
          <Link href="/compare/" className="button dark small">
            비교하기 <ChevronRight size={14} />
          </Link>
          <button
            className="icon-button"
            aria-label="비교 선택 초기화"
            onClick={() => setCompare([])}
          >
            <X size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
