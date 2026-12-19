"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { wrap } from "./ui";

const NAV = [
  { href: "/", label: "ホーム" },
  { href: "/area", label: "エリア相場" },
  { href: "/map", label: "地図で探す" },
  { href: "/estimate", label: "推定価格" },
  { href: "/tax", label: "税金・諸費用" },
  { href: "/invest", label: "投資する" },
  { href: "/live", label: "住む" },
  { href: "/learn", label: "学ぶ" },
] as const;

export function Header() {
  const pathname = usePathname();
  const isOn = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <>
      {/* 上の細い帯はスクロールで流れ、ナビの行だけを固定する（md以上。狭い画面はナビが折り返して高くなるため固定しない）。 */}
      <div className="border-b border-border">
        <div className={`${wrap} flex justify-between gap-3 py-2 text-[11.5px] text-muted-foreground`}>
          <span>オープンイエ ｜ openie.jp</span>
          <span className="max-md:hidden">開発中</span>
        </div>
      </div>
      <header className="z-40 border-b border-border bg-background md:sticky md:top-0">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-7 gap-y-2 pb-3 pt-3.5`}>
          <Link href="/" aria-label="Open家 ホーム" className="text-[34px] font-black leading-none tracking-tight no-underline">
            Open<b className="ml-0.5 text-primary">家</b>
          </Link>
          <nav aria-label="メインナビゲーション" className="flex flex-wrap gap-x-[22px] gap-y-0.5">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isOn(n.href) ? "page" : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent py-2 font-medium text-muted-foreground no-underline hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:font-bold aria-[current=page]:text-foreground"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
