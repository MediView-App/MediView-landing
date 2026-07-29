import { Container } from "./ui";
import { Logo } from "./icons";
import { SUPPORT_EMAIL, ORG_INQUIRY_EMAIL } from "@/lib/site";

/** 실제로 이동 가능한 대상만 링크한다(죽은 href="#" 제거). */
const groups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "제품",
    links: [
      { label: "기능", href: "#features" },
      { label: "이용 방법", href: "#how" },
      { label: "보안", href: "#security" },
      { label: "자주 묻는 질문", href: "#faq" },
    ],
  },
  {
    title: "지원",
    links: [
      { label: "고객 문의", href: `mailto:${SUPPORT_EMAIL}` },
      { label: "의료기관 제휴", href: `mailto:${ORG_INQUIRY_EMAIL}` },
      { label: "시작하기", href: "#cta" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.8fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-7 text-muted">
              안전을 설계에 담은 비대면 진료 플랫폼. 언제 어디서나, 믿을 수
              있는 의료를 연결합니다.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <div className="text-[13px] font-bold uppercase tracking-wide text-subtle">
                {g.title}
              </div>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[15px] text-muted transition-colors hover:text-content"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-[13px] text-subtle md:flex-row md:items-center">
          <p>© 2026 MediView. All rights reserved.</p>
          <p>
            본 서비스는 비대면 진료 관련 법령이 허용하는 범위에서 제공됩니다.
          </p>
        </div>
      </Container>
    </footer>
  );
}
