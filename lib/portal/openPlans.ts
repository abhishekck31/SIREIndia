import type { PlanKind } from "./types";

/** The plans that customers can ask for on this site. next.config.js reads them from open-plans.json. */
export const OPEN_PLANS = (process.env.NEXT_PUBLIC_OPEN_PLANS ?? "").split(",").filter(Boolean) as PlanKind[];
