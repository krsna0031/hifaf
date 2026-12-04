export type { SheetKey } from "@/data/festival-data";
import { SheetKey } from "@/data/festival-data";

export function sheetKeyToField(
  sheet: SheetKey
): "lineupStatus" | "soundCheckStatus" | "musicScheduleStatus" {
  switch (sheet) {
    case "lineup":
      return "lineupStatus";
    case "soundcheck":
      return "soundCheckStatus";
    case "schedule":
      return "musicScheduleStatus";
  }
}
