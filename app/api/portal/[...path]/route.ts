import { handle } from "@/lib/portal/server/handler";

export const dynamic = "force-dynamic";
export const preferredRegion = "bom1"; // Mumbai, close to the customers.

export { handle as GET, handle as POST };
