"use client";

import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import Link from "next/link";
import { useState } from "react";
import { GUIDES, PLANNED_GUIDES, TERMS } from "@/lib/content";
import { Badge, SectionHead } from "./ui";

export function LearnClient() {
  const [q, setQ] = useState("");
  const terms = TERMS.filter(([t, b]) => !q.trim() || (t + b).includes(q.trim()));

  return (
    <>
      <div className="grid gap-x-7 gap-y-1 md:grid-cols-3">
        {GUIDES.map((g) => (
          <article key={g.slug} className="relative border-t border-border px-3 py-4 hover:bg-muted">
            <Badge>{g.cat === "データ" ? "データの読み方" : g.cat}</Badge>
            <h3 className="mb-1 mt-2.5 text-base font-semibold leading-snug">
              <Link href={`/learn/${g.slug}`} className="no-underline after:absolute after:inset-0 after:content-['']">
                {g.title}
              </Link>
            </h3>
            <p className="text-[13px] text-muted-foreground">{g.desc}</p>
          </article>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-muted-foreground">今後追加予定：{PLANNED_GUIDES.join("／")}</p>

      <div className="mt-14">
        <SectionHead title="用語辞典" />
        <Field className="mb-3">
          <FieldLabel>用語を検索</FieldLabel>
          <Input type="search" placeholder="例：成約価格、相場帯、劣後" value={q} onValueChange={setQ} />
        </Field>
        {terms.length ? (
          <Accordion multiple className="max-w-none">
            {terms.map(([t, b]) => (
              <AccordionItem key={t} value={t}>
                <AccordionHeader>
                  <AccordionTrigger>{t}</AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p className="text-sm text-muted-foreground">{b}</p>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <p className="mt-3 text-[13px] text-muted-foreground">該当する用語がありません。</p>
        )}
      </div>
    </>
  );
}
