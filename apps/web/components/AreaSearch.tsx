"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox";
import { useRouter } from "next/navigation";

export interface AreaSearchOption {
  id: string;
  name: string;
  city: string;
  station: string;
}

/**
 * エリア・駅名の検索。@ui-sdk/react の Combobox を ui-sdk 標準の見た目（web.css）のまま使う。選択するとそのエリアのページへ移動する。
 */
export function AreaSearch({ areas }: { areas: AreaSearchOption[] }) {
  const router = useRouter();
  return (
    <Combobox onValueChange={(next) => next && router.push(`/area/${next}`)}>
      <ComboboxLabel>エリア・駅名で探す</ComboboxLabel>
      <div>
        <ComboboxInput placeholder="例：三軒茶屋、吉祥寺、大宮" />
        <ComboboxTrigger aria-label="エリア一覧を表示" />
      </div>
      <ComboboxContent>
        <ComboboxEmpty>該当するエリアがありません。</ComboboxEmpty>
        <ComboboxList>
          {areas.map((a) => (
            <ComboboxItem key={a.id} value={a.id} label={a.name} keywords={[a.city, a.station]}>
              {a.name}
              <span className="ml-2 text-xs opacity-60">{a.station}</span>
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
