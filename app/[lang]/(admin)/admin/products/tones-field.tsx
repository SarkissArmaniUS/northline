import { TONES } from "@/server/modules/products/attributes";
import { swatchColor } from "@/components/shop/color-swatch";

// Color families shown in filters and on the product page
export function TonesField({ defaultTones }: { defaultTones: string[] }) {
    return (
        <fieldset className="md:col-span-2">
            <legend className="text-xs uppercase tracking-[0.2em] text-muted">Colors (up to 4)</legend>
            <div className="mt-3 flex flex-wrap gap-3">
                {TONES.map((tone) => (
                    <label key={tone} className="flex cursor-pointer items-center gap-2 text-sm normal-case tracking-normal">
                        <input type="checkbox" name="tones" value={tone} defaultChecked={defaultTones.includes(tone)} className="peer sr-only" />
                        <span
                            aria-hidden
                            className="h-5 w-5 rounded-full border border-line ring-offset-2 peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-accent"
                            style={{ backgroundColor: swatchColor(tone) }}
                        />
                        <span className="capitalize peer-checked:font-medium">{tone}</span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
