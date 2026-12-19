import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES } from "@/lib/content";
import { Badge, LinkButton, textLink } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  return { title: g?.title ?? "学ぶ", description: g?.desc };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((x) => x.slug === slug);
  if (!guide) notFound();
  const others = GUIDES.filter((g) => g.slug !== guide.slug);
  return (
    <article className="pt-6">
      <Link className={`${textLink} inline-block py-2 no-underline`} href="/learn">← 学ぶ</Link>
      <div className="mt-2 flex items-center gap-3">
        <Badge>{guide.cat === "データ" ? "データの読み方" : guide.cat}</Badge>
        <span className="text-xs text-muted-foreground">最終更新 {guide.updated}</span>
      </div>
      <h1 className="mb-2 mt-3 text-[clamp(26px,4.5vw,38px)] font-semibold leading-tight">{guide.title}</h1>
      <p className="max-w-[40em] text-muted-foreground">{guide.desc}</p>

      <div className="mt-8 max-w-[40em]">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="mb-8">
            <h2 className="mb-2 border-t border-border pt-4 text-xl font-semibold leading-snug">{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className="mb-3 text-[15px] leading-[1.9]">{p}</p>
            ))}
          </section>
        ))}
      </div>

      <p className="max-w-[40em] border border-dashed border-input px-4 py-3 text-[12.5px] text-muted-foreground">
        一般的な解説であり、個別の投資・税務・法律の助言ではありません。
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {others.map((g) => (
          <div key={g.slug} className="border-t border-border pt-3">
            <div className="text-xs text-muted-foreground">あわせて読む</div>
            <Link href={`/learn/${g.slug}`} className={textLink}>{g.title}</Link>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <LinkButton href="/area">エリア相場を見る</LinkButton>
      </div>
    </article>
  );
}
