import { Button } from "@ui-sdk/react/button";
import { Separator } from "@ui-sdk/react/separator";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/*
 * 共通部品。見た目は ui-sdk 標準（web.css）に任せ、ここでは余白と並びだけを Tailwind で決める。
 * ボタン・入力・選択・スライダー等は @ui-sdk/react の部品をそのまま使う。
 */

export const wrap = "mx-auto w-full max-w-[1080px] px-[clamp(16px,4vw,32px)]";

export const textLink = "font-medium underline underline-offset-4 hover:no-underline";

/** ui-sdk の Button を Next の Link として描画する。primary は塗りつぶし（solid）。 */
export function LinkButton({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <Button className="no-underline" data-variant={primary ? "solid" : undefined} render={<Link href={href} />}>
      {children}
    </Button>
  );
}

export function Panel({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`border border-border bg-background p-5 ${className}`} {...props} />;
}

export function PanelTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-1.5 text-base font-semibold">{children}</h3>;
}

export function Muted({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`mt-1.5 text-[13px] leading-relaxed text-muted-foreground ${className}`} {...props} />;
}

const badgeBase = "inline-flex items-center whitespace-nowrap px-2 py-1 text-[11px] font-medium leading-none";

export function Badge({ variant = "info", children }: { variant?: "info" | "sample"; children: ReactNode }) {
  const tone =
    variant === "sample"
      ? "border border-dashed border-sample-line bg-sample-wash text-sample"
      : "border border-border bg-muted text-foreground";
  return <span className={`${badgeBase} ${tone}`}>{children}</span>;
}

export function SampleBadge() {
  return <Badge variant="sample">サンプル（架空）</Badge>;
}

/** 「項目 …… 値」の1行。 */
export function Kv({ label, compact, children }: { label: ReactNode; compact?: boolean; children: ReactNode }) {
  return (
    <div className="flex items-baseline gap-2 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-input" />
      <b className={`num whitespace-nowrap text-right ${compact ? "text-sm" : "text-base"}`}>{children}</b>
    </div>
  );
}

export function SrcNote({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`mt-11 border border-dashed border-input px-4 py-3.5 text-[12.5px] leading-relaxed text-muted-foreground ${className}`}>
      {children}
    </div>
  );
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-2">
      <Separator className="mb-3" />
      <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
        <h2 className="text-xl font-semibold leading-snug">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function ViewHead({ title, badge, children }: { title: string; badge?: ReactNode; children: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[clamp(26px,4.5vw,38px)] font-semibold leading-tight">
        {title}
        {badge}
      </h1>
      <p className="mt-2 max-w-[44em] text-muted-foreground">{children}</p>
    </div>
  );
}
