import { SEED_PACKAGES } from "@/lib/resort-data";

/** Static, verified options. Old database records are not read. */
export function useResortPackages() {
  return SEED_PACKAGES;
}
