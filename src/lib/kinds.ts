import type { PackageInfo, PkgElement } from "./types";

export type Kind = PkgElement["kind"];

/** Element types in display order, with tab and heading labels. */
export const KINDS: { kind: Kind; label: string; short: string }[] = [
  { kind: "workflow", label: "Workflows", short: "Workflows" },
  { kind: "action", label: "Actions", short: "Actions" },
  { kind: "config", label: "Configuration Elements", short: "Configurations" },
  { kind: "resource", label: "Resource Elements", short: "Resources" },
  { kind: "environment", label: "Environments", short: "Environments" },
  { kind: "run", label: "Workflow runs", short: "Runs" },
  { kind: "generic", label: "Other", short: "Other" },
];

export const kindInfo = (k: Kind) => KINDS.find((x) => x.kind === k)!;
export const isKind = (s: string): s is Kind => KINDS.some((k) => k.kind === s);

export function kindCounts(pkg: PackageInfo): Record<Kind, number> {
  const c = { workflow: 0, action: 0, config: 0, resource: 0, environment: 0, run: 0, generic: 0 } as Record<Kind, number>;
  for (const e of pkg.elements) c[e.kind]++;
  return c;
}

/** Lines of script in one element (workflow scripts, action script, environment script). Runs and resources count 0. */
export function linesOf(e: PkgElement): number {
  if (e.kind === "resource" || e.kind === "run") return 0;
  let n = 0;
  for (const s of e.scripts) if (s.code.trim()) n += s.code.split("\n").length;
  return n;
}
