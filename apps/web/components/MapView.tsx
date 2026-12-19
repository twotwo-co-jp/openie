"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import type { Area } from "@openie/data";
import { Kv, Panel } from "./ui";

type Metric = "unit" | "yoy";

const METRICS: Record<Metric, { label: string; unit: string; text: (a: Area) => string; value: (a: Area) => number }> = {
  unit: { label: "㎡単価", unit: "万円/㎡", text: (a) => a.unit.toFixed(1), value: (a) => a.unit },
  yoy: { label: "前年比", unit: "%", text: (a) => `${a.yoy >= 0 ? "+" : ""}${a.yoy.toFixed(1)}`, value: (a) => a.yoy },
};

/** 国土地理院の淡色地図タイル。利用には出典（国土地理院）の表示が必要。 */
const GSI_ATTRIBUTION =
  '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener noreferrer">国土地理院</a>';

export function MapView({ areas }: { areas: Area[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<MapLibreMap | null>(null);
  const [els, setEls] = useState<Map<string, HTMLDivElement>>(new Map());
  const [metric, setMetric] = useState<Metric>("unit");
  const [selected, setSelected] = useState<string | null>(null);
  const markers = useRef<Marker[]>([]);

  useEffect(() => {
    if (!box.current) return;
    let cancelled = false;
    let instance: MapLibreMap | undefined;
    const created = new Map<string, HTMLDivElement>();
    (async () => {
      const maplibre = await import("maplibre-gl");
      maplibre.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
      if (cancelled || !box.current) return;
      const lngs = areas.map((a) => a.lng);
      const lats = areas.map((a) => a.lat);
      const mp = new maplibre.Map({
        container: box.current,
        style: {
          version: 8,
          sources: {
            gsi: {
              type: "raster",
              tiles: ["https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png"],
              tileSize: 256,
              minzoom: 5,
              maxzoom: 18,
              attribution: GSI_ATTRIBUTION,
            },
          },
          layers: [{ id: "gsi", type: "raster", source: "gsi" }],
        },
        bounds: [
          [Math.min(...lngs), Math.min(...lats)],
          [Math.max(...lngs), Math.max(...lats)],
        ],
        fitBoundsOptions: { padding: 56 },
        maxZoom: 15,
        cooperativeGestures: true,
      });
      mp.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");
      for (const a of areas) {
        const el = document.createElement("div");
        created.set(a.id, el);
        markers.current.push(new maplibre.Marker({ element: el }).setLngLat([a.lng, a.lat]).addTo(mp));
      }
      instance = mp;
      setEls(created);
      setMap(mp);
    })();
    return () => {
      cancelled = true;
      markers.current.forEach((m) => m.remove());
      markers.current = [];
      instance?.remove();
    };
  }, [areas]);

  const m = METRICS[metric];
  const sorted = useMemo(() => [...areas].sort((a, b) => m.value(b) - m.value(a)), [areas, m]);
  const sel = areas.find((a) => a.id === selected);

  function pick(a: Area) {
    setSelected(a.id);
    map?.easeTo({ center: [a.lng, a.lat], zoom: Math.max(map.getZoom(), 11), duration: 500 });
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-sm text-muted-foreground">地図に表示する指標：</span>
        <SegmentedControl aria-label="地図に表示する指標" value={metric} onValueChange={(v) => setMetric(v as Metric)}>
          <SegmentedControlIndicator />
          <SegmentedControlItem value="unit">㎡単価</SegmentedControlItem>
          <SegmentedControlItem value="yoy">前年比</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <div ref={box} className="map-box h-[440px] border border-border bg-muted lg:h-[560px]" role="region" aria-label="エリア相場の地図" />
        <div>
          {sel && (
            <Panel className="mb-4">
              <b className="block text-lg leading-snug">{sel.name}</b>
              <small className="block text-xs text-muted-foreground">{sel.station}</small>
              <div className="mt-2">
                <Kv label="中央値（70㎡換算）">{sel.median.toLocaleString("ja-JP")}万円</Kv>
                <Kv label="㎡単価">{sel.unit.toFixed(1)}万円/㎡</Kv>
                <Kv label="前年比">
                  {sel.yoy >= 0 ? "+" : ""}
                  {sel.yoy.toFixed(1)}%
                </Kv>
                <Kv label="事例件数">{sel.n}件</Kv>
              </div>
              <Link href={`/area/${sel.id}`} className="mt-2 inline-block font-medium underline underline-offset-4 hover:no-underline">
                このエリアの詳細を見る
              </Link>
            </Panel>
          )}
          <ul className="max-h-[360px] overflow-y-auto border border-border bg-background">
            {sorted.map((a) => (
              <li key={a.id} className="border-b border-border last:border-b-0">
                <button
                  type="button"
                  onClick={() => pick(a)}
                  aria-pressed={a.id === selected}
                  className="flex w-full items-baseline justify-between gap-3 px-3 py-2.5 text-left hover:bg-muted aria-pressed:bg-muted"
                >
                  <span className="text-sm">{a.name}</span>
                  <span className="num whitespace-nowrap text-sm font-semibold">
                    {m.text(a)}
                    <span className="ml-0.5 text-[11px] font-normal text-muted-foreground">{m.unit}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">並びは{m.label}の高い順。地図のピンと連動します。</p>
        </div>
      </div>
      {map &&
        areas.map((a) => {
          const el = els.get(a.id);
          if (!el) return null;
          return createPortal(
            <button
              type="button"
              onClick={() => pick(a)}
              aria-label={`${a.name} ${m.label} ${m.text(a)}${m.unit}`}
              aria-pressed={a.id === selected}
              className="num -translate-y-1/2 whitespace-nowrap border border-primary bg-background px-1.5 py-1 text-xs font-bold text-foreground shadow-sm aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {m.text(a)}
            </button>,
            el,
            a.id,
          );
        })}
    </div>
  );
}
