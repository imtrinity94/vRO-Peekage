# Changelog

All notable changes to vRO Peekage are listed here, newest first.

**Versioning:** `YEAR.MINOR.PATCH` (for example `2026.7.0`).

- **YEAR**: the calendar year of the release.
- **MINOR**: goes up for new features or visible changes. It restarts at 1 in a new year.
- **PATCH**: goes up for fixes and small tweaks.

The version lives in `package.json` and is shown in the app's top bar.

---

## 2026.17.4 (2026-12-14)

### Added
- The front-page footer says "Sister tool of VCFA Ledger" with a link, as VCFA Ledger's footer does for vRO Peekage. The product line ("vRO Peekage · for Orchestrator 7.x, 8.x and 9.x packages") and the GitHub link sit on the same row, and the not-affiliated note follows below.

---

## 2026.17.3 (2026-12-13)

### Changed
- The not-affiliated note at the foot of every page now looks like VCFA Ledger's: small muted text under a thin rule, with spacing above.

---

## 2026.17.2 (2026-12-13)

### Changed
- **Try the sample** now opens one of Mayank's own packages from the [cloudblogger.co.in repo](https://github.com/imtrinity94/cloudblogger.co.in): `in.co.cloudblogger.windowscustomdisks_v1.1.0`, "Windows custom disks for VCF Automation". It has 2 workflows, an action, a configuration element and 3 resource elements, and the credit line under the buttons links to it.
- **The Overview is centred** like VCFA Ledger's, at up to 1280px wide, instead of stretching across wide screens.

### Fixed
- Long values in Package metadata, such as the description, wrap between words instead of breaking words in the middle.

---

## 2026.17.1 (2026-12-13)

### Changed
- **The Overview has no sidebar.** It uses the full width; the sidebar shows on type tabs, Search and element pages. The mobile menu button is hidden on the Overview too.

### Fixed
- **The inventory table no longer cuts off text.** It now has the full page width, and long names, folders and module paths wrap instead of being clipped.

---

## 2026.17.0 (2026-12-13)

### Added
- **Section tabs, as in VCFA Ledger.** A pill tab strip under the top bar has **Overview** plus one tab per element type the package contains: Workflows, Actions, Configurations, Resources, Environments, Runs and Other. Each tab shows its count, and types with no items get no tab. Tabs have their own addresses (`#/type/action`), so Back and Forward work.
- **Type tabs** list every element of that type in a sortable table with a filter box. The columns are name (with description), folder or module, version, a summary, lines of script and how many elements use it. Clicking a row opens the element.
- **The sidebar follows the tabs.** Opening a type tab scrolls the sidebar to that type's section and marks its heading in orange; the rest of the list stays scrollable. Opening an element keeps its tab active and scrolls its row into view in the sidebar.
- **A new Overview layout:**
  - a summary strip: exported-from version, element count, lines of script, size and signer
  - count tiles for each type in the package, which open that type's tab
  - stat tiles: lines of script by language, workflow steps (with scriptable tasks and inputs), the longest script (opens it), actions not called from anywhere in the package, configuration values (with the SecureString count), total resource file size, and links between elements (with plug-ins used)

### Changed
- The Overview button moved from the top bar into the tab strip.

---

## 2026.16.4 (2026-12-13)

### Changed
- **Element icons and types now contrast with the orange accent** instead of being more orange. Each kind has its own muted, cool colour:
  - workflows: teal
  - actions: blue
  - configuration elements: violet
  - resource elements: bronze
  - environments: green
  - runs: plum

  Types in parameter and attribute tables are blue. Light and dark mode each have their own shades. Orange stays the accent for buttons, links and the active item.

---

## 2026.16.3 (2026-12-13)

### Changed
- **Element icons and types in orange shades.** The icons for workflows, actions, configuration elements, resource elements, environments and runs used blue, purple, teal, green and pink. They are now a family of orange and amber shades, still slightly different per kind, in the sidebar, overview cards, headings and inventory. Light and dark mode each have their own shades.
- Types in parameter and attribute tables (`string`, `SecureString`, `ResourceElementCategory` …) are amber instead of purple. Syntax colours in scripts are unchanged.

---

## 2026.16.2 (2026-12-13)

### Changed
- **Dark mode no longer looks orange all over.** Backgrounds, panels, borders and text use neutral greys instead of warm brown-greys. The orange highlight behind the active item and selected tabs is much fainter, and the accent orange is slightly softer. Orange now shows only where it means something: buttons, links and the active item. The browser's dark theme colour matches.

---

## 2026.16.1 (2026-12-13)

### Changed
- **The workflow schema is back to its previous look.** The icon set and colours from WDT4vRO return: blue "next" arrows and selection, green and red paths, and the light blue-grey canvas. This replaces the new icon set from 2026.15.0, and the front-page example schema matches. The rest of the 2026.15.0 design (orange theme, IBM Plex, light header) stays.
- The not-affiliated note and the README no longer say the schema icons are Peekage's own.

---

## 2026.16.0 (2026-12-13)

### Added
- **Try the sample** button on the front page, next to "Choose a .package file", as in VCFA Ledger. It opens a public example package straight from GitHub through the existing open-from-link, so the address bar gets a shareable `?url=` link:
  - `com.examples.vmware_aria_orchestrator_examples-1.0.63` from [imtrinity94/vmware_aria_orchestrator_examples](https://github.com/imtrinity94/vmware_aria_orchestrator_examples), a fork of unbreakabl3's examples (MIT licence)
  - a workflow, 11 actions, a configuration element and a resource element
- A small line under the buttons credits the sample's source and licence.

---

## 2026.15.1 (2026-12-13)

### Changed
- The word **Peek** in the front-page headline now uses the same orange accent as the rest of the site, instead of amber.

---

## 2026.15.0 (2026-12-13)

### Changed
- **A new look of its own, replacing the Orchestrator-style one.** vRO Peekage now uses the same design as its sister tool [VCFA Ledger](https://vcfa-ledger.vercel.app), in Peekage orange instead of Ledger's green:
  - **Colours:** warm paper background, a light header with a fine rule instead of the navy band, and an orange accent (`#c2410c` light, `#f59a52` dark) for buttons, the active item and links. Dark mode has matching warm greys.
  - **Shapes:** pill-shaped tabs, buttons and chips; rounded, inset items in the left tree; open tables; soft card corners.
  - **Type:** IBM Plex Sans and IBM Plex Mono (SIL Open Font License) replace Clarity City, VMware's own UI font. The exported report and diagrams use Plex too.
- **Original workflow schema icons.** All 37 icons (start, end, scriptable task, action, workflow, decision, switch, foreach, waits, events, logs, HTTP, error handler …) are a new set drawn for Peekage: simple line glyphs on rounded tiles, diamonds for decisions and filled circles for start, end and exception. The icons taken from the Orchestrator client are gone. Every item type still gets its own icon, so schemas read the same way.
- **Schema colours:** "next" arrows and the selection highlight are orange instead of Orchestrator blue. Decision paths stay green and false or error paths red. The canvas matches the warm background. Items are still drawn at their saved positions.
- The front-page example schema, the exported report and the browser theme colour follow the new palette.

### Added
- A fuller not-affiliated note, on the front page and at the foot of every package view, naming the Broadcom trademarks and stating that the look and icons are Peekage's own. The README has a matching "Design and trademarks" section.

Every feature is unchanged: viewing, search, schema, runs, export, editing, re-signing, the Package Signer and the modernvroapi.in links.

---

## 2026.14.2 (2026-11-19)

### Fixed
- **Long scripts no longer freeze the viewer while API links are added.** A 2,000-line script took about 30 seconds to link, and now takes 16 ms. Scripts over 120,000 characters are shown without colours, as one long block of text, and the linker split that block once per link, copying the rest of the script each time. It now rebuilds each piece of text in one pass, and finding where each link goes no longer starts from the top of the script for every match.

### Changed
- API links are turned off for scripts over 5,000 lines, to keep the viewer fast. The script header then reads "API links off (over 5,000 lines)". Measured linking times are about 50 ms at 5,000 lines, 260 ms at 10,000 and 1 s at 20,000.

---

## 2026.14.1 (2026-11-18)

### Fixed
- **JavaScript built-ins weren't linked.** `JSON`, `Math`, `Error`, `RegExp`, `Boolean`, `parseInt` and the other ES5 built-ins now link to MDN, straight to the method (e.g. `JSON.stringify` opens MDN's JSON.stringify page). modernvroapi.in has no pages for most of them. For the ones it does cover (`Array`, `Date`, `String`, `Number`, `Object`, `Function`), the card shows both links.
- **vSphere API (vAPI) binding types weren't linked.** Lowercase class names such as `com_vmware_vcenter_VM` are now linked too: 2,254 more classes, 12,801 in total.
- Words that happen to match built-in object properties (`constructor`, `toString` …) are never linked.

---

## 2026.14.0 (2026-11-18)

### Added
- **Class links to modernvroapi.in in scripts.** Orchestrator classes in JavaScript scripts (for example `VraHostManager`, `System`, `Server`, `RESTHost`) get a light dotted underline. Clicking one, or pressing Enter on it, opens a small card with the class, its plugin and **Open in modernvroapi.in ↗**.
  - In `Class.method(...)` calls the link goes straight to that method, e.g. `VraHostManager.findHostById` opens `modernvroapi.in/#/plugin/o11n-plugin-vra/class/VraHostManager#findHostById`.
  - Classes found in more than one plugin list each plugin with its own link.
  - Names inside strings and variables are not linked.
  - Links appear in the read-only view, and come back after editing when you click **Done**.
- The class index is `public/vroapi-classes.json` (10,540 classes from 34 plugins), built from modernvroapi.in's own data with `node scripts/build-vroapi-index.mjs <modern-vroapi checkout>`. It is loaded once, the first time a script is shown, and needs no connection to modernvroapi.in.

---

## 2026.13.2 (2026-10-15)

### Fixed
- The role line now always types letter by letter. When the system's "reduce motion" setting was on (for example Windows with **Animation effects** off), the words only swapped.

---

## 2026.13.1 (2026-10-15)

### Changed
- The typing line is slower, so each letter can be seen: 120 ms per letter, a 1.8 s pause on the full word, and gentler deleting.
- The front-page hero is less crowded. It is now three spaced groups: headline and typing line; description and AI note; then the buttons, link box and privacy note.
- **Package Signer** moved from a card in the hero to a link in the top bar, which is also visible on the signer page.

---

## 2026.13.0 (2026-10-15)

### Added
- **Package Signer** (`#/sign`), a separate tool linked from the front page. It re-signs any `.package` with a new publisher certificate valid for **10 years**, entirely in the browser.
  - Create a new certificate (RSA 2048, SHA-512, 10 years; defaults CN "vRO Package Signer", OU "Automation", O "Orchestrator", optional country), or reuse an existing PEM key and certificate.
  - Every file is signed again, the old signatures and certificates are replaced, and `pkg-signer` is updated. An option also makes the certificate the package owner.
  - Shows the current and new publisher, validity and SHA-1 fingerprint. **Download signing key** gives a zip with the key, the certificate (PEM and DER) and keytool commands for a JCEKS keystore.
- **Typing animation** in the hero: "Your vRO …" types and replaces each role in a loop: content viewer, document generator, XML to JS converter, code parser, real-time code editor, package signer, workflow schema viewer, configuration element reader. With "reduce motion", the words swap without typing.

---

## 2026.12.0 (2026-10-14)

### Added
- **Edit a package and download it as a new .package.** Changes are kept for the whole session and can be imported back into Orchestrator.
  - **What you can edit:** action scripts and workflow scriptable-task scripts (with **Edit** on the script), and configuration element values of type string, number and boolean (with **Edit** on the value).
  - **Changes panel:** a **Changes** button in the top bar, with a count, lists every changed element and what changed. Each element can be undone, and **Download** builds `<package>-modified.package`. Changed elements are marked with a dot in the sidebar.
  - **Versions:** every changed element gets a suggested higher version (0.0.0 → 0.0.1, 1.4.0 → 1.4.1), which you can edit. Orchestrator only picks an element up on import when its version is higher, and a version that isn't higher blocks the download.
  - **How the rebuild works:** it starts from the original package and replaces only the edited scripts or values inside each element's existing XML. Every other file, including signatures and certificates, is kept byte for byte and in the same order. Orchestrator 9.1 rejects packages without their signature files, but accepts these.
  - **SecureStrings** can't be edited and are kept as they are. Plain-text values were rejected by Orchestrator on import, so set them in Orchestrator after importing.
  - **Unsaved changes:** a warning appears before closing the tab, going Home or opening another package while changes haven't been downloaded.
- Script viewers outside a package (the front-page sample, resource files) keep the scratch-only Edit button.

---

## 2026.11.1 (2026-10-10)

### Changed
- While a package loads, a full-screen overlay now shows what's happening, instead of only the small button text changing:
  - **Downloading package…**, with the source site and a live progress bar (for example "github.com · 611 KB of 1.80 MB")
  - **Reading package…**, with the file name and size, while it's parsed
- It covers shared links, the URL box, choosing a file and drag-and-drop. The animation stays still when "reduce motion" is on.

### Fixed
- Browser **Back** after **Home** now reopens a package that was opened from a link, on the item you were viewing. **Forward** returns to the front page. Previously the address bar changed but nothing happened.

---

## 2026.11.0 (2026-10-10)

### Added
- **Open a package from a link.** Paste a URL on the front page and the package is downloaded and opened automatically.
  - GitHub and GitLab "view file" links are turned into direct download links, and Dropbox share links ask for the file itself.
  - The browser downloads directly whenever the site allows it, which involves no server at all.
  - Only when a site blocks direct downloads does a small fallback (`/api/fetch-package`) fetch it instead. It is locked down for the Vercel Hobby plan:
    - public http(s) addresses only, with internal and private IPs refused, including after redirects
    - requests from vRO Peekage itself only
    - at most 4.4 MB, and the file must be a zip
    - cached at the CDN for an hour
- **Shareable links.** `vro-peekage.vercel.app/?url=<package-url>` opens that package straight away, which is handy in blog posts and READMEs. A **Share** button in the top bar copies the link for a package opened from a URL, and **Home** clears it.

### Changed
- The security policy allows the browser to download packages from https sites.
- The front page's privacy line now reads "Files you choose are never uploaded."

---

## 2026.10.0 (2026-10-09)

### Changed
- **The workflow schema now follows Orchestrator's own layout.** Items are drawn at the positions saved in the workflow, 1:1, instead of being stretched 1.5× across and 3× down. Each item type is anchored the way the Orchestrator client places it, so slopes and spacing match what you see in Orchestrator.
- The Start node uses the workflow's own saved position instead of being placed 180px left of the first item.
- Labels are regular weight, and Start and End no longer get "Start" / "End" captions, matching Orchestrator.
- Arrows are thin lines that stop short of each icon, with small arrowheads and finer red dashes. An arrow that would cross its own item's label now starts just past it.
- The background dot grid is larger and wider-spaced, like Orchestrator's canvas.

### Fixed
- Workflows with items stacked closely in a column no longer overlap. The vertical axis is stretched just enough to fit each icon and its label, horizontal positions stay 1:1, and single-row workflows are unchanged.

---

## 2026.9.2 (2026-10-08)

### Changed
- Action pages no longer show the one-line signature (`module/name(param: type, …) : type`). Instead they show:
  - an **Inputs** table with each parameter's name, type and description
  - an **Output** row with the return type, or "void (returns nothing)"
- The export report uses the same layout for actions.

---

## 2026.9.1 (2026-10-08)

### Fixed
- **PowerShell and Python actions shown as JavaScript.** An 8.x action that runs in an action environment can name that environment in a `<environment>` element instead of a `runtime` attribute. That element wasn't read, so the action fell back to "JavaScript (Rhino)". It was highlighted as JavaScript and exported as a `.js` file.
- Scriptable tasks that use an environment were always assumed to be Python.

### Changed
- The script language is now worked out in this order:
  1. the element's own runtime
  2. the runtime of its environment, if the environment is in the package
  3. detection from the script itself, labelled for example "PowerShell (detected) · environment not in package"
  4. JavaScript (Rhino) for ordinary scripts
- The viewer, the report and the exported files (`.ps1` / `.py` / `.js`) all use the same result.

---

## 2026.9.0 (2026-10-08)

### Added
- **Resizable table columns.** Drag the right edge of any column header to resize it, and double-click the edge to reset. This works on every data table in the app.
- **Readable composite and array values.** Values such as an `Array/CompositeType(...)` in a configuration element, previously shown raw as `[205:CompositeType(...)#{14:20:...}`, are now decoded:
  - an array of composite values becomes a small table with one row per item and one column per field
  - plain arrays become a numbered list, and properties become a key/value table
  - the same decoding is used in workflow-run values, and as one-line text in the export report

### Changed
- Composite types in the Type column show their short name (for example `Array/ABSADCToRubrikClusterMapping`), with the field names underneath and the full signature on hover.

### Fixed
- Long sidebar group titles such as "Configuration Elements" now wrap left-aligned instead of centred.

---

## 2026.8.2 (2026-10-08)

### Changed
- The AI note moved out of the "Browse and export" step and into the landing page hero, right under the main description. It now reads "Ready for your AI assistant".
- A small **AI** badge sits beside it, with a slow colour shimmer and two twinkling sparkles. The animation switches off when "reduce motion" is turned on.

---

## 2026.8.1 (2026-10-08)

### Changed
- The landing page now says what the export actually contains — report, inventory, diagrams and every script as a real file — and notes that the zip is plain text throughout, so an AI assistant can read it too: point one at the unzipped folder and ask it about your workflows.
- The third step is now "Browse and export" rather than "Browse and share", which better matches what it does.

---

## 2026.8.0 (2026-10-06)

### Added
- An **Edit** button on every script and code viewer for quick prototyping. It is scratch editing only: nothing is saved, and the package and the export are never changed.
  - Syntax colours update live as you type, and the line numbers follow.
  - **Tab** and **Shift+Tab** indent and outdent, including across several selected lines.
  - **Enter** keeps the current indentation, and adds one level after `{`, `(` or `[`.
  - **Esc** leaves the editor.
  - An **edited** badge appears once the script changes. **Reset** restores the original. **Copy** copies your edited version.
  - Edits are discarded when you open another item.

## 2026.7.0 (2026-10-06)

### Added
- Vercel Web Analytics (`@vercel/analytics`) for page views and visitors.
- Vercel Speed Insights (`@vercel/speed-insights`) for real-user performance metrics.
- App version shown next to "vRO Peekage" in the top bar, in a smaller and lighter style.
- This changelog, with year-based version numbers.

## 2026.6.1 (2026-10-06)

### Changed
- The exported report and zip no longer carry any vRO Peekage branding, so they can be shared with customers as they are. This covers the title, cover, footer, README, script headers and fonts.

### Fixed
- Removed a stray `.claude-update.tgz` from the repo and added `.claude-*` to `.gitignore`.

## 2026.6.0 (2026-10-05)

### Added
- An **Export everything** button in the top bar and on the Overview page, with progress. It produces one zip per package containing:
  - `report.html`: a self-contained, print-ready report with an inventory and a section per element type
  - workflow schema diagrams as SVG and PNG, with the run overlay where a run exists
  - action and workflow scripts as `.js` files with header comments
  - raw workflow XML, configurations, resources, environments and runs
  - `inventory.csv` / `inventory.md` and a `README.txt`
- SecureString values are masked everywhere in the export.

## 2026.5.0 (2026-10-02)

### Added
- A workflow schema that matches Orchestrator, ported from wdt4vro: the real Orchestrator item icons, layout, error handlers and connectors.
- Zoom (wheel or buttons), drag-to-pan and fit-to-view on the schema.
- **Download SVG** and **Download PNG** for the schema.
- The workflow run overlay on the schema, showing executed items in green.

## 2026.4.0 (2026-10-02)

### Changed
- An Orchestrator-like light theme: navy top bar and a grey side panel, with blue highlighting on the active item.
- The UI font is now Clarity City, the font Orchestrator uses. It replaced Metropolis, which was harder to read.

## 2026.3.0 (2026-10-02)

### Added
- A Home button in the top bar that closes the package and returns to the front page.
- A floating back-to-top button.
- A GitHub icon link.

### Changed
- A taller top bar with larger icons.

## 2026.2.1 (2026-10-02)

### Fixed
- CSS and JS failed to load on the live site after a host redirect. The redirect was removed and URLs now point at the current domain.
- Restored source files that the rebrand commit had removed.

## 2026.2.0 (2026-10-01)

### Added
- The **vRO Peekage** name, the Peek Box logo and the tagline "Peek into your vRO Packages — no Orchestrator needed".
- A new, modern landing page that keeps the in-app look.
- Supported products listed as vRealize Orchestrator 7.x, Aria Automation Orchestrator 8.x and VCF Operations Orchestrator 9.x.
- SEO: meta and Open Graph tags, an OG image, sitemap, robots.txt, web manifest and a prerendered landing page.
- Security headers (CSP) in `vercel.json`.

## 2026.1.1 (2026-10-01)

### Fixed
- Code in the code viewer no longer overlaps the line-number gutter.

## 2026.1.0 (2026-10-01)

### Added
- The first release of the vRO package viewer, which parses `.package` files entirely in the browser.
- Lists workflows, actions, configuration elements, resource elements, environments and other elements, with search.
- Workflow details: inputs, outputs, attributes, script items, schema and presentation.
- Action scripts with syntax highlighting.
- A workflow run (WorkflowToken) view showing status, timings, inputs and outputs, variables and logs.
