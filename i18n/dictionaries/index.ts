import { en, type Dictionary } from "./en";
import { fr } from "./fr";
import type { Locale } from "../config";

export type { Dictionary };
export const dictionaries: Record<Locale, Dictionary> = { en, fr };
