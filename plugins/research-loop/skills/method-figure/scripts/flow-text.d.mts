export function plainText(value: string): string;
export function unset(value: string): string | undefined;
export function formula(source: string): { t: string; face: string; y: number; dx: number; combining?: string }[];
/** A text set at a size: its width and height are those it takes in a drawing. */
export function setText(value: string, size: number, options?: { max?: number; face?: string; balance?: boolean }): { size: number; w: number; h: number; drop: number };
/** How wide each letter of a face is, in ems: `sans`, and the faces of formulas `it`, `rm`, `bf`, `cal` and `bb`. */
export const WIDTHS: Record<string, Record<string, number>>;
