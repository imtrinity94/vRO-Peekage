import { useMemo, useState } from "react";
import type { PackageInfo, PkgElement } from "../lib/types";
import { KindIcon } from "./Icons";
import { StateChip } from "./RunView";
import { elementSummary } from "../lib/inventory";
import { kindInfo, linesOf, type Kind } from "../lib/kinds";

type SortKey = "name" | "path" | "version" | "lines" | "refs";

/** One tab: every element of a single type, sortable and filterable. */
export function TypeList({ pkg, kind, onNav }: { pkg: PackageInfo; kind: Kind; onNav: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: "path", dir: 1 });
  const info = kindInfo(kind);
  const all = useMemo(() => pkg.elements.filter((e) => e.kind === kind), [pkg, kind]);
  const showLines = kind === "workflow" || kind === "action" || kind === "environment";
  const showVersion = kind !== "run";

  const refs = (e: PkgElement) => pkg.usedBy.get(e.id.toLowerCase())?.size ?? 0;
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = s ? all.filter((e) => e.name.toLowerCase().includes(s) || e.path.join("/").toLowerCase().includes(s) || (e.description ?? "").toLowerCase().includes(s)) : all;
    const val = (e: PkgElement): string | number => {
      switch (sort.k) {
        case "lines": return linesOf(e);
        case "refs": return refs(e);
        case "version": return e.version ?? "";
        case "path": return (e.path.join("/") + "/" + e.name).toLowerCase();
        default: return e.name.toLowerCase();
      }
    };
    return [...list].sort((a, b) => (val(a) < val(b) ? -sort.dir : val(a) > val(b) ? sort.dir : 0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, q, sort]);

  const totalLines = useMemo(() => all.reduce((n, e) => n + linesOf(e), 0), [all]);

  const Th = ({ k, children, num }: { k: SortKey; children: React.ReactNode; num?: boolean }) => (
    <th className={num ? "num" : undefined}>
      <button className="th-sort" onClick={() => setSort({ k, dir: sort.k === k ? (-sort.dir as 1 | -1) : k === "lines" || k === "refs" ? -1 : 1 })}>
        {children} {sort.k === k ? (sort.dir === 1 ? "▲" : "▼") : ""}
      </button>
    </th>
  );

  return (
    <div className="stack">
      <header className="el-head">
        <div className="el-kind"><KindIcon kind={kind} /> {info.label}</div>
        <h1>
          {all.length.toLocaleString()} {all.length === 1 ? info.label.replace(/s$/, "").replace(/Elements$/, "Element") : info.label.toLowerCase()}
        </h1>
        {showLines && totalLines > 0 && <p className="muted">{totalLines.toLocaleString()} lines of script</p>}
      </header>

      <section className="card">
        <div className="card-head">
          <input className="input tl-filter" placeholder={`Filter ${info.short.toLowerCase()} by name, folder or description…`} value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="spacer" />
          <span className="muted small">{rows.length === all.length ? `${all.length}` : `${rows.length} of ${all.length}`}</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <Th k="name">Name</Th>
                <Th k="path">{kind === "action" ? "Module" : "Folder"}</Th>
                {showVersion && <Th k="version">Version</Th>}
                <th>Summary</th>
                {showLines && <Th k="lines" num>Lines</Th>}
                <Th k="refs" num>Used by</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className="clickable-row" onClick={() => onNav(e.id)}>
                  <td className="strong"><KindIcon kind={e.kind} /> {e.name}{e.description && <div className="tl-desc muted small">{e.description}</div>}</td>
                  <td className="mono small">{kind === "action" ? e.path.join(".") : e.path.join("/")}</td>
                  {showVersion && <td className="mono small">{e.version}</td>}
                  <td className="small">{e.kind === "run" ? <StateChip state={e.globalState} /> : elementSummary(e)}</td>
                  {showLines && <td className="num mono small">{linesOf(e) ? linesOf(e).toLocaleString() : "–"}</td>}
                  <td className="num small">{refs(e) || "–"}</td>
                </tr>
              ))}
              {!rows.length && (
                <tr><td colSpan={6} className="muted">Nothing matches “{q}”.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
