# Archive Open-Source Cleanup Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Prepare JSONer for open-source archival by removing avoidable leakage risks, correcting privacy/compliance gaps, and surfacing the canonical GitHub repository in the product.

**Architecture:** Keep the app as a static website plus MV3 extension, but simplify the public surface area. Remove bundled tracking code, narrow extension access, add repository/archive messaging, and align docs with the actual shipped files.

**Tech Stack:** Static HTML, vanilla JavaScript, Tailwind CDN, Chrome Extension Manifest V3, Markdown docs.

### Task 1: Audit leak and compliance risks

**Files:**
- Inspect: `README.md`
- Inspect: `web/index.html`
- Inspect: `web/privacy.html`
- Inspect: `web/app.js`
- Inspect: `extension/manifest.json`

**Step 1: Search for secrets, tracking, personal contact info, and broad permissions**

Run: `rg -n "AIza|sk-|AKIA|G-|googletagmanager|goldpumpkin|mailto:|YOUR_USERNAME|all_urls" README.md web extension`
Expected: Only tracking IDs, personal contact links, placeholder GitHub links, and broad extension matches show up.

**Step 2: Confirm no hard secrets are present**

Run: `git ls-tree -r --name-only HEAD`
Expected: Static site and extension files only; no env files or credential stores.

### Task 2: Update repository docs for archived open-source status

**Files:**
- Create: `LICENSE`
- Modify: `README.md`

**Step 1: Add the missing MIT license file**

Write a standard MIT license so the repo is legally reusable.

**Step 2: Rewrite README around archive status**

Include:
- archive notice
- canonical GitHub repo link
- live site and extension links
- honest maintenance status
- accurate file layout

### Task 3: Remove avoidable tracking and public info leakage

**Files:**
- Modify: `web/index.html`
- Modify: `web/privacy.html`
- Modify: `web/app.js`

**Step 1: Remove analytics snippets**

Delete the inline Google Analytics bootstrap from HTML and the Umami loader from `web/app.js`.

**Step 2: Replace personal-contact references with repo/issues links**

Use the GitHub repository and issues URL instead of direct personal email.

### Task 4: Reduce extension overreach and surface the repo link

**Files:**
- Modify: `extension/manifest.json`
- Modify: `web/index.html`
- Modify: `web/privacy.html`
- Modify: `web/app.js`

**Step 1: Remove automatic `<all_urls>` content-script injection**

Keep click-to-inject behavior through `activeTab` and `scripting`.

**Step 2: Add visible GitHub links and archive notice to the website**

Place the repo link in the header/footer and add a maintenance banner.

### Task 5: Verify the archive snapshot

**Files:**
- Verify: `README.md`
- Verify: `web/index.html`
- Verify: `web/privacy.html`
- Verify: `web/app.js`
- Verify: `extension/manifest.json`

**Step 1: Search again for removed risk markers**

Run: `rg -n "googletagmanager|gtag\\(|goldpumpkin|mailto:|YOUR_USERNAME|content_scripts|web_accessible_resources" README.md web extension`
Expected: No matches for removed tracking/contact/placeholder items; `content_scripts` and `web_accessible_resources` should no longer be present in the manifest.

**Step 2: Review final diff**

Run: `git diff -- README.md LICENSE web/index.html web/privacy.html web/app.js extension/manifest.json docs/plans/2026-04-05-archive-open-source-cleanup.md`
Expected: Archive-focused docs, tracking removal, narrower extension permissions, and visible GitHub links.
