# Security and Resiliency Mindmap

A local-first, dependency-free browser viewer. The workshop map expands the
original `mindmap_concept.png` into customer challenges, capabilities, products,
and practices across eight areas: identity and access, data protection, threat
protection, cloud and app security, AI security, governance and compliance,
business continuity, and security operations.

Every topic has a reader-facing slide summary: one key message and three or four
factual bullets, followed by explanatory notes. The bordered summary uses larger
type in the selected-topic panel and relationship explorer; hover tooltips and
SVG accessibility descriptions use the concise key message. Legacy imported
Markdown with `Talk:` entries remains supported. Every topic also has Microsoft
follow-up reading. Every
cross-link has a longer learning note and Microsoft references in the sidebar,
including relationships within a branch. Notes explain the mechanism, why the
relationship matters, and its boundaries; a conceptual relationship is not a
claim of automatic product integration. The canvas keeps short labels.
Descriptions distinguish products from capabilities and practices, and cross-links
state their intended relationship rather than implying universal integration.
Product positioning was reviewed against public Microsoft documentation on
2026-12-16; confirm availability, licensing, and supported coverage for each customer.

The original vague terms were clarified: "Access" becomes reducing oversharing;
"Validations" becomes agent evaluations in Foundry and Copilot Studio; "Perception"
becomes Microsoft Perception under security operations. Codename MDASH remains
marked preview under code discovery. Public Perception documentation describes
the platform as generally available, while individual agents can remain preview.
DSPM distinguishes the newer preview experience from classic experiences. Landing
zones are governance guidance, and version history, backup, replication, and
disaster recovery are treated as different capabilities.

Business continuity includes Portability & exit strategies, with application
portability, data portability, and tested exit plans. It distinguishes planned
exit from outage recovery and selective portability from lowest-common-denominator
design, with cross-links to Governance lifecycle and DevSecOps.

Cloud posture (CSPM) leads to Microsoft Defender for Cloud; foundational versus
paid Defender CSPM is explained in its notes, not a parallel product node.
The DevSecOps branch connects developer-facing security tools with Defender for
Cloud's DevOps posture and code-to-cloud context.
Governance lifecycle distinguishes the ongoing ownership, review, exception,
and retirement process from policy enforcement. Its Policy-as-code topic links
versioned, tested guardrail delivery to Azure Policy, DevSecOps, GitHub Actions,
and Azure Pipelines without duplicating those tools.

Shadow AI distinguishes application discovery, traffic/prompt inspection, shadow
agent discovery, access controls, agent inventory, and network containment. Entra
Internet Access and Agent ID are reused through cross-links instead of duplicating
products. Agent discovery and Generative AI Insights are marked preview; Azure
Agent Grid is limited preview, applies only to enrolled supported workloads, and
its preview workload identities are not connected to Entra Agent ID. Microsoft
Agent 365 provides a separate registry and governance view. These distinctions
were checked against public Microsoft documentation on 2026-12-16.

## Language and navigation

Open **Guide** for a quick walkthrough with screenshots. The overview PNG at
`/docs/mindmap-overview.png` is also a 1280 × 720 video thumbnail.

Use **Language** to switch between English and Japanese. The interface, topic
titles, summaries, explanations, legacy talking points, connection notes and reference
labels are translated; Microsoft product names and reference URLs are retained.
The first visit follows the browser language, and an explicitly selected language
is saved locally when browser storage is available. Switching preserves the
selected topic, focused branch, expansion state and manual positions.

The trusted bundled Japanese graph is `mindmap.ja.md`; `mindmap.md` remains the
canonical English source. Both maps use identical IDs, hierarchy and reference
URLs. Update the Japanese file when editing the English graph, then refresh its
`English source SHA256` comment using SHA256 over the English UTF-8 text with
line endings normalized to LF. Staging rejects an outdated translation, and
tests verify structural parity. UI translations are maintained in `i18n.js`.
No translation service, resource or per-view model call is required.

**Open Markdown** always displays the chosen file's original content. Switching
language only translates the interface for an imported map; it never uploads or
automatically translates private content. **Reload source** returns to the bundled
map in the selected language.

Use **Search topics** to find any topic by name, including topics inside collapsed
or unfocused branches. Matching is case-insensitive; results show ancestor paths
to distinguish repeated names. Click a result to reveal, select, and center it at
a readable zoom. Use Up/Down to navigate results, Enter to select, and Escape to
dismiss. Search follows the current map and language, including imported Markdown.

Double-click a topic card with the mouse to expand or collapse that branch.
Single-click still selects it; dragging still moves it. Leaf topics stay selected
without a fold action. The existing round expand/collapse buttons, including
Enter/Space keyboard activation, remain available. The relationship explorer
retains its click-to-center behavior rather than adding tree folding.

**Balanced tree** is an additional layout for comparing hierarchy: it places
subtrees in separate vertical bands on both sides of the root, with depth-aligned
columns and extra spacing. Branches keep their side when expanded or collapsed.
The approach borrows the ordered levels and parent-centering principles of
[tidy tree drawings](https://emr.reingold.co/tidier-drawings.pdf); it uses
rectangular subtree bands rather than implementing the Reingold–Tilford algorithm.
As with other modes, manually moving topics or displaying cross-links can introduce
crossings. **Radial** and **Left to right** remain available for comparison.

**Spaced orbit** is another option: it spreads the collapsed overview evenly on
an ellipse and assigns expanded subtrees contiguous angular sectors, with
card-size-aware separation and obstacle-aware hierarchy connectors. It borrows
ideas from [radial tree and balloon layouts](https://yed.yworks.com/support/manual/layout/layout_balloon.html),
but is a custom layout, not yEd's implementation. Expansion may reposition other
branches, and densely expanded maps may need panning or zooming. Manual moves
and cross-links can still cross cards or edges.

## Run

With Node.js installed, run `npm start` in this folder, then open
<http://127.0.0.1:4173>. Stop with Ctrl+C. To use another port in PowerShell:
`$env:PORT=4174; npm start`.

No installation, account, cloud service, or external library is required.
The server is read-only, binds only to this computer, and serves only the viewer's
browser assets (including the SVG favicon), guide, and Markdown source, not other files
in the folder.

## Public hosting and contributions

The Azure deployment is a read-only static site. **Propose changes** links to
[`mindmap.md`](https://github.com/erjosito/workshop-mindmap/blob/main/mindmap.md),
the canonical map source (Markdown, not JSON). Fork the repository, edit that
file using the format below, and open a pull request. The published application
cannot save or upload map changes. **Open Markdown** affects only your browser
view, not the hosted map or other visitors.

After initial repository bootstrap, `main` requires a pull request and the
**Validate mindmap** check, including for administrators. No external reviewer
approval is required, so the owner can merge their own PRs. Repository
administrators can still change protection settings; Azure administrators retain
deployment control.

GitHub Actions runs tests and validates the map on PRs. Only pushes to `main`
deploy production after validation; PRs do not get the deployment secret or
create public preview sites. The app always loads the map bundled with its
deployed revision, rather than a mutable raw GitHub URL.

`npm run stage` prepares `dist` with an explicit allowlist: the browser
assets, the guide and its screenshots under `docs`, and `staticwebapp.config.json`.
It rejects unexpected files in that
directory. Development files, deployment records, infrastructure, tests and the
original concept image are not published as website assets. The public GitHub
repository itself contains the application source, tests and infrastructure;
the original concept image remains local.

The [public site](https://calm-island-080c9d703.8.azurestaticapps.net/) is hosted
on Azure Static Web Apps **Free**, in **West Europe**, with
managed HTTPS. The Free plan includes 100 GB/month bandwidth, has no SLA and no
paid bandwidth overage. No analytics, backend, database or custom domain is
required. Hosting configuration preserves the local server's content security
policy and disables built-in sign-in endpoints.

Infrastructure is defined by `infra/main.bicep`. Provision it separately using
the Azure CLI, passing `sessionId`, `deployedBy` and an ISO timestamp `createdAt`.
Store the resulting resource-scoped deployment token as the GitHub Actions
secret `AZURE_STATIC_WEB_APPS_API_TOKEN`; never commit it. The production workflow
uses that token only in its main-branch publishing job.

## Author

### Slide + notes content

Each bundled topic provides a reader-facing summary: one key message and
factual bullets in a rectangular bordered panel with larger type. Explanatory
prose appears below under **Explanation**, followed by references. The same
content appears in the relationship explorer, in English and Japanese.

Use optional `Message:` and `Fact:` blockquotes at the normal topic-detail
indentation:

```markdown
> Message: Protect the business and keep it operating through disruption.
> Fact: Protect: reduce opportunities for compromise.
> Fact: Detect and respond: identify threats and limit their impact.
> Explanatory prose belongs below the slide, not inside it.
```

A slide requires exactly one nonempty `Message:` and at least one nonempty
`Fact:`. Ordinary blockquotes remain explanatory prose; a bare `>` separates
paragraphs. Existing `Talk:` and `Source:` entries remain supported. All content
is rendered as plain text, not executable HTML. Explanations are visible to
everyone viewing the app; they are not private speaker notes.

### Mindmap source

Edit `mindmap.md` in a text editor and click **Reload source**. Alternatively,
**Open Markdown** reads a chosen file in browser memory without uploading or
modifying it. Reload source returns to `mindmap.md`. There is no in-browser editor
or automatic saving.

This viewer supports a deliberately small Markdown subset, not arbitrary Markdown:

```markdown
# Security and Resiliency {#root}
> Message: Security and resilience depend on coordinated controls.
> Fact: Identity limits who can act.
> Fact: Data protection governs information use.
> Fact: Recovery preserves business operations.
> Preventive, detective, and recovery controls address different failure modes.
>
> Product capabilities implement parts of this design, not the entire outcome.

- Challenge {#challenge}
  > A business concern establishes the outcome that controls need to protect.
  - Capability {#capability}
    > A capability addresses a specific part of that concern.
    - Product {#product}
      > A product implements supported capabilities within its configured scope.
      > Source: [Documentation](https://example.com/product)
- Another topic {#another}

## Connections

- [Capability](#capability) -> [Another topic](#another) : Why they relate
  > Why: Explain the relationship, a useful scenario, and an important limit.
  > Source: [Follow-up documentation](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
```

Use exactly two spaces per list level. Every topic needs a unique stable ID
starting with a letter and containing only letters, numbers, underscores, or
hyphens. Cross-link labels are optional; endpoint IDs must exist. Single-line
HTML comments and blank lines are allowed.

Add blockquote lines directly after a topic for its explanation, indented two
spaces beyond its list marker. Root details have no indentation. Multiple lines
are preserved in the explanation. Optional `Source: [Label](https://...)` lines
provide clickable references in the selected-topic panel; use one per reference.
Only HTTPS references without embedded credentials are accepted. This small
format does not render arbitrary Markdown inside titles or explanations.

Bundled nodes use `Message:` and `Fact:` for the slide, with ordinary blockquote
paragraphs for explanatory notes. Use factual topic information rather than
instructions to the presenter. A slide requires one nonempty message and at
least one nonempty fact; the bundled content uses three or four facts.

Follow [the slide-and-notes editorial guidelines](EDITORIAL_GUIDELINES.md) for
value-first explanations, recognizable terminology, curated child synthesis,
meaningful notes and bidirectional knowledge-base alignment.

Legacy imported maps can use one `Talk: ...` blockquote line per talking point, at the same indentation as
the explanation. These lines populate the topic details panels and are not
part of the explanation. Empty talking points are rejected. Imported maps can omit
them; their talking-point heading and list are hidden when absent. Follow-up
reading is still shown if the topic has references. Keep `Talk:` and `Source:`
as metadata prefixes rather than starting an ordinary explanation with them.
Talking points are presentation metadata, not private content: they remain in the
Markdown source and are readable by anyone who can access a published map.

Connection details use exactly two spaces before `> Why:` or `> Source:` and
attach to the preceding cross-link. Multiple `Why:` lines form one explanation;
multiple sources become separate links. These fields are optional for imported
maps, so older connection-only files still work. Empty explanations, unsupported
metadata, misplaced details, and unsafe or malformed source URLs are rejected.
The same HTTPS-only validation applies to topic and connection references.

Hover or keyboard-focus a topic to see its key message in a tooltip, falling back
to its explanation for imported topics without a slide. The tooltip
can be hovered and scrolled, and Escape dismisses it. Select the topic to keep its
slide, explanatory notes, and follow-up reading in the sidebar, including on
touch devices. Legacy talking points appear only when supplied.
All authored titles, messages, facts, explanations, talking points, and reference labels are
rendered as text, never HTML. Invalid files display an error and leave the
previous map intact.

## Navigate

- **Presentation flow** offers a 60-minute security overview (20 stops) and a
  120-minute AI governance session (40 stops), with three suggested minutes per
  stop. Choose a flow and select **Start**. Starting resets to
  the whole-map overview, clears manual positions in every layout,
  collapses branches, and turns off all-visible cross-links before revealing and
  selecting the first stop. The chosen layout and language are preserved. The next topic is
  revealed and marked with an amber dashed outline; select it or use
  **Next** to advance. The topic panel provides its factual summary and explanatory notes.
  Suggested minutes are discussion guidance, not a timer or guarantee.
  During a flow, gray cards with lighter text are outside the itinerary, pale
  green cards have been reached, and white cards are still to come. Past stops
  have gray borders, except when keyboard-focused. A solid
  blue outline and dot mark the current stop, even while exploring another
  topic; the dashed amber outline marks the next stop. Before the first stop is
  reached, only the next-stop cue is shown. Scope is
  defined by the flow's explicit stops, not every descendant of those topics.
  The legend and accessible topic labels identify these states.
  **Previous** revisits a step, **Find next** reveals the cue again after
  exploring, and **Exit** ends the flow without resetting the map. A flow
  completes after its last topic. Selection of unrelated topics does not advance
  it. Flows are available only for the bundled map, work in both languages,
  and restart when the source is reloaded or a different map is opened.
  Flow definitions refer to stable topic IDs in `model.js`; publishing validates
  the IDs and total suggested duration against both bundled maps.
  Use **Right arrow** for Next and **Left arrow** for Previous during a flow.
  Shortcuts do not run in form fields, menus, the relationship explorer, or
  while moving topics or resizing the sidebar. Going back resets later stops
  to white; exiting removes presentation colors.
  Flow navigation keeps the whole visible tree in view when it fits legibly;
  for dense trees it frames the previous, current, and next stops with their
  ancestor paths. It leaves the camera still when that context is already
  visible, otherwise pans and zooms smoothly rather than centering every card.
  Newly revealed layout changes also transition smoothly. Panning, zooming,
  or other map controls interrupt the transition. Reduced-motion preferences
  disable these animations.
- Use **Layout** to switch between the original **Left to right** tree and a
  **Radial** arrangement around the current focus. Cards stay upright. Radial
  placement relaxes into an organic arrangement with varied distances, curved
  branches, and spacing based on card dimensions to avoid overlaps without large
  empty rings, including with multiline names.
  The arrangement settles immediately; topics do not continually drift.
  Switching layouts preserves selection, folded branches, focus, and cross-link
  visibility, and refits the view. The choice lasts until the page is reloaded.
- Drag a topic to reposition it with a mouse, pen, or touch. Its connectors and
  controls follow while you drag. This moves only that card, not its descendants,
  and does not change hierarchy or cross-links. Manual placement allows overlap.
  Press Escape while dragging to cancel the move.
  Keyboard users can focus a topic and press **Alt+arrow keys** to move it;
  add Shift for larger steps.
- Manual adjustments are kept separately for each layout while selecting,
  expanding, collapsing, and focusing topics. **Fit all** recenters without discarding
  them. **Reset positions** clears adjustments in the current layout, including
  hidden topics, and restores automatic placement. Reloading the source, opening
  another map, or reloading the page clears all adjustments. They are held only
  in memory, not saved to Markdown or browser storage.
- Start with the main branches collapsed. Click a topic to select it;
  click its small circle to expand or collapse. Tab and Enter/Space also work.
- **Focus branch** shows only the selected topic's subtree. **Whole map** leaves
  focus without changing folded branches. **Expand branch** opens all descendants
  of the selected topic; **Collapse to overview** shows the current focus and its
  immediate children.
- While focused, **Previous branch** and **Next branch** move between sibling
  branches in Markdown order, skipping topics without children and wrapping at
  either end. Their tooltips name the destination. Navigation follows the
  focused branch, not a selected descendant, selects and opens the destination
  root, and preserves other folding and manual-position state. Both buttons
  work with Tab and Enter/Space, are hidden in the whole-map view, and are
  disabled when the current branch has no other sibling branches.
- Right-click a topic, use its ellipsis button, or press Shift+F10/Menu while it
  has keyboard focus to open its contextual menu. Whole map, Focus branch, and
  Expand branch use that topic. Arrow keys navigate; Escape closes the menu.
- **Center view here**, in the toolbar or topic menu, opens a separate relationship
  explorer, independent of the main map's focus and folding. It includes the
  center's immediate children, direct cross-link neighbors in either
  direction, and the complete ancestor chains of the center and those neighbors.
  Cross-links stop after one hop; recenter on a neighbor to explore further.
  Ancestors are context only: their other children and subtrees stay hidden.
  Neither ancestors nor the center's immediate children start a new cross-link
  search. Children of cross-linked topics and deeper descendants of the center
  are not expanded.
  Recentering recomputes these rules for the new center.
  Placement uses a temporary shortest-path tree, never changing the authored
  hierarchy. Sparse paths spread and bend around the center in two dimensions
  rather than collapsing onto a straight line. Accessible labels identify each
  topic's shortest relationship distance; the status reports the maximum
  distance from the center.
  Only the center's direct cross-links and the hierarchy paths remain visible;
  cross-links between surrounding topics are omitted even when both topics are
  included. Solid arrows run from parent to child;
  dashed arrows keep the cross-link direction. Both use organic curved connectors,
  with non-overlapping cards. Direct connections are emphasized over lighter
  context edges; dense connections can cross behind other cards.
  Repeated links share a connector,
  with both arrowheads when needed; hierarchy never gets an extra dashed line.
  Click any topic, press Enter/Space on it, or use a direct-connection details button to
  recenter inside the explorer. **Back** retraces those exploration steps.
  Summaries, explanations, relationship notes, and documentation stay available
  in its own details panel for the centered topic and its direct connections.
  References open a new tab.
  Drag anywhere in the graph or use two-finger scrolling to pan; pinch,
  Ctrl+scroll, and +/- zoom independently of the main map. **Fit all** gives an
  overview; **Readable** keeps labels at least 12 CSS pixels tall and the current
  topic centered, with panning for dense neighborhoods.
  **Close** or Escape returns to the unchanged main selection, focus, folding,
  layout, positions, zoom, and panel width. Keyboard focus returns to the opener.
- Drag the divider beside the topic panel to change its width. Keyboard users
  can focus the divider and use Left/Right or Home/End. Width lasts for this page
  session; narrow screens stack the panel below the map instead.
- Drag the background or use two-finger trackpad scrolling to pan in both axes.
  The mouse wheel also pans; Shift+scroll pans horizontally. Pinch the trackpad,
  hold Ctrl while scrolling, or use +/- to zoom around the pointer or view center.
  Automatic framing
  keeps labels at least 12 CSS pixels tall, centering the selected topic when the
  map cannot fit at that size. Pan to explore the remaining topics. **Fit all**
  deliberately shrinks the entire visible map into an overview; **Readable**
  returns to readable framing around the selected topic. The footer shows zoom
  and indicates when topics extend beyond the viewport. The entire expanded map cannot
  fit legibly on a typical screen at once.
- On a touch screen, pinch with two fingers to zoom around their midpoint.
  Move both fingers together to pan while zooming. Pinching also works when a
  finger starts on a topic or its controls, without repositioning the topic.
  Lift all fingers before starting another one-finger drag or tap.
- Cross-links are directed dashed arrows between visible endpoints. By default,
  only links touching the selected topic appear. The sidebar lists all incoming
  and outgoing connections for that topic, including hidden endpoints.
  Ancestor/descendant relationships already have branch lines, so no additional
  dashed arrow is drawn for them, in either direction or layout. This also applies
  to imported maps; any imported relationship notes remain available in the
  sidebar. Cross-links between separate branches, including sibling subtrees,
  are preserved.
- Click a connection to reveal its other endpoint. This expands its ancestors
  and returns to the whole map when the endpoint is outside the focused branch.
  **Show all visible cross-links** shows every connection with both ends visible.
- Each sidebar connection identifies its source and target branches, keeps its
  original direction when viewed from either endpoint, and explains why it
  matters. The topic button navigates the map; the separate Microsoft reference
  links open documentation in a new tab without changing selection or focus.

## Share

The same `index.html`, `style.css`, `app.js`, `model.js`, and `mindmap.md` can be
published to a static web host. Recipients then need only a browser. Localhost
URLs work only on your computer; no hosting is configured by this prototype.
Keep sensitive content out of any publicly published map. There is no analytics,
browser storage, or third-party network dependency.

## Check

Run `npm test` for Markdown parsing, collapse/focus visibility, and cross-link
selection and navigation tests, plus explanation/reference parsing and source
validation and radial geometry/visibility.
These also cover deterministic organic placement and manual-position preservation
and reset, plus trackpad panning, wheel units, zoom limits and pinch-midpoint anchoring.
They also check talking-point parsing, separation from explanations, and coverage
for every topic in the workshop map, plus connection learning metadata, safe
references, and follow-up reading coverage.
