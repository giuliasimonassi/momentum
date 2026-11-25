# Publication audit: momentum (Study Dashboard)

The course's audit prompt was run with my coding assistant (Claude Code) from the project root,
on 25 November 2026. I reviewed the findings, fixed the relevant issues, and ran the audit
again. This file is sanitized: it contains no secret values or personal data.

## What was checked

- Git status, tracked files, branches and the full commit history of every branch.
- Secrets and credentials in files and in history, including private keys from packing the
  extension (`*.pem`).
- Personal or sensitive data in files and in commit metadata (author and committer emails).
- Files that should be excluded (OS files, editor folders, packed `.crx`/`.zip` builds) and
  whether a `.gitignore` exists.
- The extension's permissions and network access (`manifest.json`).
- Asset licensing (the background images).
- README coverage of the required sections.

## Round 1: findings

**Confirmed issues to resolve before publishing**

| # | Issue | Location | Action needed? |
|---|---|---|---|
| 1 | There was no `.gitignore`, so OS files (`.DS_Store`), editor folders, packed builds or a packing key (`.pem`) could be committed by accident. | repository root | **Yes.** It's cheap to fix, and a leaked `.pem` key could not be taken back. |
| 2 | A personal email address appears in the author metadata of one existing commit (the pull request merge made on GitHub). | Git history, commit `02be01a` | **Yes, partly.** See below. |
| 3 | The README lacked the required sections Purpose, Data collection, Data persistence, User interaction, Learning, and Limitations and assistance, and had no screenshot. | `README.md` | **Yes.** These are required. |

**Checked and found fine (no action)**

- No secrets in files or history.
- `manifest.json` requests only the `storage` permission. The extension makes no network
  requests, so no user data leaves the device.
- The background images are original SVGs, credited in `assets/backgrounds/CREDITS.md`. No
  Momentum assets or branding are used.

**Possible concerns (not confirmed)**

- None.

## Decisions and fixes made

1. Added a `.gitignore` for OS and editor files, packed builds (`*.crx`, `*.zip`), private keys
   (`*.pem`) and `.env` files.
2. Personal email: new commits now use GitHub's no-reply address. I decided **not** to rewrite
   the existing history to remove the old address. Rewriting a merged commit would mean
   force-pushing `main`, and an email address is personal data, not a credential that could be
   abused like a key. To stop it happening again, GitHub's "Keep my email address private"
   setting covers future merges made in the browser.
3. Rewrote the README around the required sections, with "Not applicable" (and the reason) for
   data collection, added a screenshot (`docs/screenshot.png`), and documented AI assistance.

## Round 2: re-audit after the fixes

- `.gitignore` is present, and nothing unintended is tracked.
- Secret scan of the working tree and of all history: 0 matches.
- The README contains all seven required sections and a screenshot that exists in the repo.
- **Accepted remaining issue:** the personal email in commit `02be01a`, as explained above.

## Remaining limitations

- The extension was not loaded in a real Chrome profile during this audit. The screenshot was
  taken with a stand-in for `chrome.storage`. `docs/TEST_CHECKLIST.md` lists the manual checks.

## Could not verify

- Repository settings on GitHub (visibility, email privacy) are outside the files checked.
- Finding no issues does not prove the project is safe.

## Follow-up check: GitHub Pages workflow (25 November 2026)

A workflow was added to publish the project on GitHub Pages (`.github/workflows/pages.yml`).
I re-checked it for publication risks: it uses no repository secrets, its permissions are
limited to `contents: read`, `pages: write` and `id-token: write`, and only build output is
published. Only `index.html`, `newtab.html`, `css/`, `js/` and `assets/` are published. The demo stores data only in the visitor's own browser (`localStorage`). No new issues were found.
