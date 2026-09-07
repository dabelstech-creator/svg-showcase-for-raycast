import type { ComponentType } from "react";
import { LimitsLab } from "../limits";
import meta from "../../web/catalog-meta.json";
import { ColorMotionStage } from "./color-motion";
import { ColorsStage } from "./colors";
import { FormStage } from "./form";
import { GraphsStage } from "./graphs";
import { GridStage } from "./grid";
import { HeroStage } from "./hero";
import { HowStage } from "./how";
import { ImageStage } from "./image";
import { KeysStage } from "./keys";
import { LettersStage } from "./letters";
import { MoveStage } from "./move";
import { ParallaxOneStage } from "./parallax-1";
import { ParallaxTwoStage } from "./parallax-2";
import { SpaceStage } from "./space-3d";
import { StrokesStage } from "./strokes";
import { TrippyStage } from "./trippy";
import { WatchStage } from "./watch";
import type { CatalogGlyph } from "./types";

export type { CatalogGlyph } from "./types";

const stages: Record<string, ComponentType> = {
  how: HowStage,
  letters: LettersStage,
  colors: ColorsStage,
  "color-motion": ColorMotionStage,
  watch: WatchStage,
  graphs: GraphsStage,
  hero: HeroStage,
  move: MoveStage,
  strokes: StrokesStage,
  keys: KeysStage,
  p1: ParallaxOneStage,
  p2: ParallaxTwoStage,
  trippy: TrippyStage,
  space: SpaceStage,
  form: FormStage,
  image: ImageStage,
  limits: LimitsLab,
  grid: GridStage,
};

export interface CatalogItem {
  id: string;
  section: string;
  title: string;
  subtitle: string;
  glyph: CatalogGlyph;
  Stage: ComponentType;
  actionTitle: string;
  tag?: { value: string; color: string };
}

export const teach = meta.teach;

export const catalog: CatalogItem[] = meta.items.map((item) => {
  const Stage = stages[item.id];
  if (!Stage) throw new Error(`No Raycast stage for ${item.id}`);
  return {
    id: item.id,
    section: item.section,
    title: item.title,
    subtitle: item.subtitle,
    glyph: item.glyph as CatalogGlyph,
    Stage,
    actionTitle: item.actionTitle,
    tag: item.tag ? { value: item.tag, color: item.tagColor ?? "#8a8a8a" } : undefined,
  };
});
