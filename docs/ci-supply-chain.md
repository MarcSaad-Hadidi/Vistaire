# CI supply-chain controls

This document records the controls that are intentionally versioned in the
repository. It is a change log, not a claim that every external scanner is
available in every local checkout.

## GitHub Actions

All external actions in the checked-in workflows use a full 40-character commit
SHA. The human-readable release comments are kept beside each reference so a
Dependabot update can be reviewed without treating a mutable tag as an input.
Dependabot checks the GitHub Actions ecosystem weekly (`.github/dependabot.yml`).

Action revisions used by the workflows as of 2026-12-17

| Repository | Release | Commit SHA |
| --- | --- | --- |
| `actions/checkout` | v4.4.0 | `11d5960a326750d5838078e36cf38b85af677262` |
| `actions/setup-node` | v7.2.0 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| `actions/cache` | v6.1.0 | `55cc8345863c7cc4c66a329aec7e433d2d1c52a9` |
| `actions/upload-artifact` | v7.0.2 | `cf430e030ddbb5b0abf93d22962f4752f3646cd9` |
| `actions/download-artifact` | v8.0.2 | `9000827ccba6bdab643e8b6fd33ac0654aef8333` |
| `github/codeql-action` | v4.39.5 | `915412ff23e8b7659517e607487dbeae018f2934` |
| `devops-actions/actionlint` | v2.0.1 | `1127887bc5b38beddaafc906b5f293430ef6d255` |
| `zizmorcore/zizmor-action` | v0.9.2 | `1b4550e929643b8b26a62303c6bd64814271a4f1` |

Dependabot groups CodeQL init and analyze so they run the same revision.
The zizmor scanner stays pinned to 1.21.0. The npm groups cover minor
and patch upgrades. Review major upgrades and Three.js separately against
the peer requirements of the charts, linting and model-viewer packages.

On 2026-10-05, the GitHub API confirmed both releases are immutable and not
prereleases: [CodeQL v4.38.2](https://github.com/github/codeql-action/releases/tag/v4.38.2)
and [zizmor-action v0.6.4](https://github.com/zizmorcore/zizmor-action/releases/tag/v0.6.4).
The CodeQL annotated tag resolves to the commit above; the zizmor tag points
directly to its listed commit. GitHub reports both commit signatures as
`verified: true` with reason `valid`; this is GitHub verification, not a local
GPG check. The CodeQL tag object itself is unsigned.

The CodeQL workflow grants `security-events: write` only to the analysis job and
publishes SARIF through the CodeQL action. A future baseline for historical
alerts must contain the alert identifier, justification, owner, tracking issue,
and an expiry date; no such baseline is asserted by this PR.

## PostgreSQL service image

App CI uses the PostgreSQL 17.10 multi-platform index, pinned to:

```text
postgres:17.10@sha256:a426e44bac0b759c95894d68e1a0ac03ecc20b619f498a91aae373bf06d8508d
```

The digest was checked against the Docker Hub `postgres:17.10` index on
2026-08-03. A dependency update should verify the replacement digest and the
PostgreSQL contract suite in the same change. Dependabot does not update an
arbitrary service-image digest automatically, so this remains a documented
manual update until an image-update owner is assigned.

## npm audit baseline

On 2026-10-28, #322 updated Next.js and its ESLint config to
16.4.3, DOMPurify to 3.4.17 and the transitive Zod dependency to 4.6.7.
A fresh `npm audit --package-lock-only --json` reports zero vulnerabilities.
The obsolete braces acceptance was removed because the fresh report no longer
contains it; the baseline now has no accepted advisories and pins the new
canonical lockfile hash. No new exception or severity suppression was added.

The `Workflow Security`
workflow runs `npm audit --package-lock-only --json` and
`scripts/ci/check-npm-audit-baseline.mjs` on every pull request and push to
`main`. The checked-in baseline is
[`ci/npm-audit-baseline.json`](../ci/npm-audit-baseline.json); every entry has an
advisory ID, package, dependency path, runtime/dev scope, severity,
exploitability, owner, tracking issue, reason, and expiry date. The gate fails
when a high/critical advisory is not listed or when any baseline entry expires.
An advisory that disappears and later returns is therefore detected again as a
live, unbaselined finding unless its baseline is still explicitly valid. The
baseline also pins the audited `package-lock.json` SHA-256; any dependency
change (including a corrected advisory being reintroduced) requires an
intentional baseline refresh and review.

For every dependency PR, including Dependabot updates, capture a fresh
`npm audit --json` report and review every high/critical advisory before
refreshing the hash. Compute the canonical hash with
`node --input-type=module -e 'import {readFileSync} from "node:fs"; import {createHash} from "node:crypto"; console.log(createHash("sha256").update(readFileSync("package-lock.json","utf8").replace(/\r\n/g,"\n")).digest("hex"));'`.
Update only `lockfile_sha256` when the accepted advisory set and dependency
paths remain unchanged, then run the baseline checker against the fresh report
and `node --test tests/dependency-security-contract.test.mjs`. Commit the
lockfile and reviewed baseline together. The dependency contract also runs in
`npm run test:node`, so a dependency update cannot silently leave the normal
test suite green with a stale audit hash. New or changed findings require their
own remediation or explicit, owned, expiring acceptance.

The audit job installs with `--ignore-scripts`, never runs `npm audit fix`, and
does not receive repository secrets. A failed or malformed audit response is a
failure, not an implicit clean result.

## Workflow static analysis

`Workflow Security` also runs actionlint (`devops-actions/actionlint` immutable
revision `e7ee33f…`, release `v0.1.3`) and zizmor (`zizmorcore/zizmor-action`
immutable revision `cc914d7…`, release `v0.6.4`, tool version `1.21.0`). Both jobs have only
`contents: read`, use no repository secrets, and run zizmor with online audits
disabled. These checks cover workflow syntax, action pinning, permissions, and
dangerous interpolation patterns. A local machine without Docker/actionlint/
zizmor cannot claim these checks passed; the GitHub job is the source of truth.

The GitHub run `30853839402` on head `56b9b73269eda4285648bdb0f1345a32c7406e26`
passed actionlint, zizmor, and the npm audit baseline. The audit job therefore
validated the canonical lockfile hash and the three explicitly tracked
high-severity advisories on the Linux checkout; it did not run `npm audit fix`.

## Fork safety

The bounded PR graph fetch receives the read-only GitHub token only when the PR
head repository is the same repository. Fork PRs intentionally skip that fetch,
fall back to the classifier's exhaustive policy, and never pass a token to
PR-modifiable graph code. No workflow uses `pull_request_target`, and no
deployment smoke workflow exposes a protected Vercel secret to PR code.

## Local tool availability

`actionlint`, `zizmor`, and Docker were not installed in the local validation
environment used for this change. The remote GitHub run above is the evidence
for those scanners; local tool absence remains a reproducibility gap only.
