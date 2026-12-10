# Repository instructions

## Blackbird EULA synchronization

- The authoritative EULA is `Installer/EULA.md` in the Blackbird repository (normally `E:/GitHub/Blackbird/Installer/EULA.md`). This is the file embedded by `Source/Blackbird.App/Blackbird.App.csproj`.
- `eula/Blackbird_EULA.md` in this website repository is a synchronized copy, not an independently maintained agreement. Do not edit its legal wording or effective date here, and never overwrite the Blackbird source with the website copy.
- Before updating the website EULA or preparing a website release, compare the website copy with the authoritative Blackbird file and copy the source verbatim if it differs. If the Blackbird checkout is unavailable, report that synchronization could not be verified; do not infer a replacement agreement.
- Render the agreement through `scripts/build-i18n.mjs` and `templates/pages/eula.html`; do not hand-edit generated `en/eula/index.html`.
- After synchronization, run `node scripts/test-policy.mjs`, `node scripts/validate-i18n.mjs`, `node scripts/build-i18n.mjs`, and `node scripts/validate-site.mjs`. Verify that the source and website Markdown files are byte-for-byte identical.

## Site maintenance

- Follow the build and asset cache-version instructions in `README.md`.

## Project tracking

- For every requested repository change, including documentation, plans and agent instructions,
  follow [ProjectTracking.md](Docs/ProjectTracking.md) unless the user overrides tracking. Resolve
  the matching task before editing even when the request contains no Trello link. Reuse an existing
  card or create one for the requested scope on its owning goal board.
- Keep meaningful work-state changes, scoped completion evidence, the owning companion checklist
  and roadmap index consistent. Routine card creation and status/description updates for requested
  work are part of this workflow; do not wait for a separate reminder or confirmation.
- If Trello access or an update fails, report the exact missed update in the final response and
  preserve it in the task handoff. Continue independently authorized repository work where possible;
  never silently omit tracking or require new accounts, paid features or automatic synchronization.
- Trello is the human-facing view; cards do not override approved scope/order or authorize new
  features or CI/CD execution. Ordinary read-only questions need no new card unless requested or
  they change an existing task's tracked status.
