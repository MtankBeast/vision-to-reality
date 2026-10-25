<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Brand, services, areas and FAQs live in `src/lib/site.ts`; pages read from it so content stays in one place (moves to the database in phase 2).
- Theme is a `dark` class on `<html>` set by an inline head script before hydration, to avoid flashes and mismatches.
- Page metadata goes through `seo()` in `src/lib/seo.ts` for consistent titles and social tags.
