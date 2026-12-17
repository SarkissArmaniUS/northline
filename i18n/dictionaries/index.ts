import { en, type Dictionary } from "./en";
import { de } from "./de";
import { fr } from "./fr";
import { it } from "./it";
import type { Locale } from "../config";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { en, fr, de, it };
