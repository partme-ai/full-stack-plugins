# UI（前端界面设计）

> Feature contracts, pages, themes, previews and visual review

**Version**: 0.3.0 · **License**: Apache-2.0 · **Skills**: 12

[简体中文](README.md) · [Install](#installation) · [Quick start](#quick-start) · [Project layout](#project-layout)

## Skill routing

Start with `ui-design-use`. All 12 skills ship from [design-skills v1.16.0](https://github.com/full-stack-skills/design-skills/releases/tag/v1.16.0). Core design work needs no MCP service.

| Task | Skills |
|---|---|
| Requirements, workflows, navigation and themes | ui-design-spec, ui-design-feature, ui-design-nav, ui-design-theme |
| Framework detection, DESIGN.md, tokens, responsive checks and repairs | ui-design-system |
| Interfaces, images, synchronized previews and review | ui-design-visual, ui-design-to-image, ui-design-preview, ui-design-review |
| Existing designs and resumable workflows | ui-design-continuity, ui-design-harness |

## Installation

```bash
codex plugin marketplace add partme-ai/full-stack-plugins
codex plugin add ui-design@full-stack-plugins
```

Restart the host and start read-only.

## Quick start

Try “Check the orders list on phones and tablets while preserving our theme.” Read the project rules and inspect the installed framework first. Look up specialist guides in explicit roots, this package and user installations. Report missing guides. Use an absolute project store for resumable Harness work.

## Preview verification

Run `node scripts/verify_preview.cjs` with Python Playwright and an available browser. Set `PYTHON_EXECUTABLE`, `BROWSER_EXECUTABLE_PATH` or `VISUAL_TEST_CHANNEL=chrome` as needed. Set `PREVIEW_EVIDENCE_DIR` for external output. The default is dist/preview-evidence. Inspect receipt.json and the phone, tablet and desktop originals in the run directory. Sample checks only cover the bundled React preview. Verify application pages separately.

## Extension contract

New skills use the `ui-design-` prefix, declare triggers, permission boundaries, and failure handling, and are published in design-skills before vendoring. Update skills.lock.json with the source tag and check the full snapshot.

## Retry, idempotency, and recovery

- Inspect the current target state after a failure.
- Do not replay operations with side effects.
- Confirm idempotency and rollback before retrying.
- Keep command, log, and result evidence.

## Data and state

- Read credentials only from secure configuration.
- Record state before and after the change.
- Do not copy production data to uncontrolled directories.

## Security

- Follow least privilege.
- Require explicit confirmation for high-risk actions.
- On a suspected credential leak, rotate before cleaning traces.
- Never bypass audit, permissions, or branch protection.

## Observability and operation

Record command, target, time, result, and key metrics; read back real state before delivery.

## Development and verification

```bash
python3 scripts/check_snapshot.py
python3 -m unittest discover -s tests
python3 -m unittest discover -s skills/ui-design-harness/tests
python3 scripts/package_plugin.py
```

## Packaging and release

Version matches manifests, marketplace, and tag; after release, reinstall and run one read-only inspection.

## Upgrade and migration

Back up configuration and state; confirm compatibility; reverify connectivity and permissions after migration.

## Troubleshooting

| Symptom | Check |
|---|---|
| Connection fails | Endpoint, network, authentication |
| Permission denied | Role and token scope |
| No effect | Read back target state and logs |
| Uncertain result | Stop retrying and inspect the target |

## Project layout

```text
ui-design-plugin/
├── .zcode-plugin/      # ZCode manifest
├── .codex-plugin/      # Codex manifest
├── skills/             # 12 skills
├── docs/               # architecture and verification
└── assets/             # icons and static assets
```

## Contributing and support

Include plugin version, host, target environment, command, log, and expected result. Do not attach credentials or production data.

## License

Apache-2.0. See [LICENSE](LICENSE).
