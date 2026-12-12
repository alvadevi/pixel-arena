<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Club data (zones, specs, hourly rates, packages, seat list, session length limits, food menu) and price/time maths live in `src/lib/club.ts`; pages read from it and never hardcode prices. Why: one place to change a price, covered by `src/test/pricing.test.ts` and `src/test/seats.test.ts`.
- The site is dark-only; colors, glows and fonts are tokens/utilities in `src/styles.css`. Why: keeps the neon look consistent.
- Section ids (`home`, `pcs`, `prices`, `book`, `menu`, `hours`, `contact`) are navigation targets and must be unique; form field ids are prefixed (`book-*`, `contact-*`). Why: a duplicate id sends a menu link to the wrong place.
- In-page link scrolling offset and post-scroll correction live in `src/lib/anchor-scroll.ts`. Why: one place handles the sticky header height.
- Scroll-in animation is driven by `data-reveal` attributes handled in `src/lib/scroll-reveal.ts`; decorative art is `aria-hidden`, lazy-loaded, in fixed-height bands, and animates only opacity/transform. Why: content stays visible without JS or with reduced motion, and decoration never shifts layout or anchor targets.
