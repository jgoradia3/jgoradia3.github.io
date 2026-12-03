# Jay Goradia — research website

Static website for https://jgoradia3.github.io. No dependencies or build step.

## Publish
1. Sign into GitHub as **jgoradia3**.
2. Create a **public** repository named **jgoradia3.github.io**. Initialize with a README.
3. Upload the contents of this directory to the repository root (not the enclosing research-site folder). Replace the initial README with this one.
4. In Settings → Pages, select **Deploy from a branch**, then **main** and **/ (root)**, and Save.
5. Wait for the Pages deployment to finish, then visit https://jgoradia3.github.io.

Alternatively, after creating the repository, ask Codex to upload these prepared files through the connected GitHub account.

## Maintenance
- Add the approved arXiv link to the article page when available. No PDF or unpublished manuscript is bundled.
- Confirm the IEEE author list, DOI, volume, issue, and pages against your publisher record before publishing. Metadata was found in a third-party bibliographic record; IEEE's page could not be read during preparation.
- The overview is a paraphrase, not the official abstract. Replace or expand it using the actual manuscript. Detailed contributions, results, and limitations were deliberately not invented.
- Current selected work: IEEE article, verified RSAC blog post, and ScopedAct. This is not a complete publication list.
- Add a citation_pdf_url meta tag only when a real permitted full-text PDF URL exists.
- Keep the published DOI citation as the suggested citation when linking a manuscript version.
- Optional GA4 tracking is installed with visitor opt-in. Advertising signals are disabled. No private email or external fonts are included.

## Discoverability
The site includes descriptive HTML, canonical links, social metadata, Google Scholar citation metadata on the article page, robots.txt, and sitemap.xml. After launch, verify the site in Google Search Console and submit sitemap.xml. Indexing and citations are not guaranteed.

## Preview locally
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000.

## Content sources
- User-provided Google Scholar profile: https://scholar.google.com/citations?user=P0TssKQAAAAJ&hl=en
- User-provided IEEE article: https://ieeexplore.ieee.org/document/11743312
- Bibliographic record: https://eurekamag.com/research/111/987/111987771.php
- RSAC publication and author identity: https://www.rsaconference.com/library/blog/the-new-cti-blind-spot-ai-agents-and-non-human-identities
- ScopedAct README and research mapping: https://github.com/jgoradia3/scopedact

## Healthcare paper addition
- Title and author order confirmed in the conference program: https://edas.info/web/southeastcon2026/program.html
- DOI and overview checked against https://eurekamag.com/research/106/284/106284511.php
- Pages and full author names cross-checked with https://jglobal.jst.go.jp/en/detail?JGLOBAL_ID=202602211080035702
- IEEE page returned HTTP 400 in browser. Overview is a paraphrase; no full text is reproduced.

## CV publication audit
Added published ACM Interactions feature, two AWS Security Blog posts, Security Boulevard, DevOps.com, and DZone. Titles, authors and dates checked against publisher pages. AWS IAM policy article uses its March 2026 update date; its original publication date is June 3, 2022. DZone uses the current publisher title.
ICISS paper excluded: user confirmed accepted but unpublished. ISSA and the two under-review papers excluded. No employment duties, readership statistics, private CV file, judging activity, or future service claims added.

## Research engagement analytics
Free standard GA4 property; measurement ID G-SYX6L3GQ6V. No paid services or ad integrations. Shared research-analytics.js loads on homepage and nine publication pages. Analytics loads only after opt-in, respects Do Not Track / Global Privacy Control, and can be declined in the footer.
Events: paper_view, paper_fulltext_click (publisher/DOI/ResearchGate link intent), citation_download (BibTeX click intent, not a confirmed download). URLs sent by the script omit query strings and fragments. GA4 enhanced measurement supplies standard traffic reports. Counts cover consenting visits from installation onward, not historical visitors or actual citations.
Use GA4 Reports for acquisition and pages; Realtime for a quick check. Register paper_id as an event-scoped custom dimension to compare paper events in explorations.
