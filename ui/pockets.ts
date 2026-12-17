import { loadPocket, type Pocket } from "../core";
import hypertension from "../pockets/hypertension/pocket.json";
import cardiorenal from "../pockets/cardiorenal/pocket.json";

/*
 * The registry. This is the only place in the UI that names a disease, and the
 * core still names none: a pocket is loaded and checked by the same schema
 * whichever one it is. Adding the next pocket is one import and one line here.
 *
 * Order is the order the switcher offers them, which is the order of the talks.
 */
export const POCKETS: Pocket[] = [loadPocket(hypertension), loadPocket(cardiorenal)];

export const DEFAULT_POCKET = POCKETS[0].id;

export const pocketById = (id: string | null): Pocket =>
  POCKETS.find((p) => p.id === id) ?? POCKETS[0];

/** Every finding at its starting value, for the pocket in hand. A number that starts not measured has none, and holds no key. */
export function initialValues(p: Pocket): Record<string, boolean | number | string> {
  const v: Record<string, boolean | number | string> = {};
  for (const f of p.findings) if (f.initial !== undefined) v[f.id] = f.initial;
  return v;
}
