import type { AreaDataset, AreaRepository } from "./types";
import sample from "../data/areas.sample.json";

export * from "./types";

// JSON は import で取り込み、ビルド時にバンドルされる（実行時の fs 読み込みはしない）。
const dataset = sample as AreaDataset;

export const areaRepository: AreaRepository = {
  meta: async () => dataset.meta,
  list: async () => dataset.areas,
  get: async (id) => dataset.areas.find((a) => a.id === id),
};
