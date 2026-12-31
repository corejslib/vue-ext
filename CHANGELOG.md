# Changelog

### v8.19.2 (2026-12-31)

**Bug fixes**:

- \[PATCH] fix: fix webpack config (● [76af146](https://github.com/corejslib/vue-ext/commit/76af1464), [b7dd941](https://github.com/corejslib/vue-ext/commit/b7dd9410), [5549a43](https://github.com/corejslib/vue-ext/commit/5549a43c), [2976e52](https://github.com/corejslib/vue-ext/commit/2976e528), [1b7d860](https://github.com/corejslib/vue-ext/commit/1b7d860e); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: replace build options with environment build aliases (● [bef1be8](https://github.com/corejslib/vue-ext/commit/bef1be86); 👬 zdm)

Compare with the previous release: [v8.19.1...v8.19.2](https://github.com/corejslib/vue-ext/compare/v8.19.1...v8.19.2)

### v8.19.1 (2026-12-26)

**Bug fixes**:

- \[PATCH] fix: adjust oauth container width to 100% (● [ff14707](https://github.com/corejslib/vue-ext/commit/ff14707a); 👬 zdm)

- \[PATCH] fix: fix routes (● [d874d99](https://github.com/corejslib/vue-ext/commit/d874d997), [41abc04](https://github.com/corejslib/vue-ext/commit/41abc042), [38d99ab](https://github.com/corejslib/vue-ext/commit/38d99abd); 👬 zdm)

- \[PATCH] fix: keep authentication dialog open and unmask the viewport (● [267d168](https://github.com/corejslib/vue-ext/commit/267d1687); 👬 zdm)

- \[PATCH] fix: use the authentication dialog extension to display (● [737e4cb](https://github.com/corejslib/vue-ext/commit/737e4cbf); 👬 zdm)

**Other changes**:

- docs: refresh locale metadata and source references (● [211f66b](https://github.com/corejslib/vue-ext/commit/211f66bb); 👬 zdm)

Compare with the previous release: [v8.19.0...v8.19.1](https://github.com/corejslib/vue-ext/compare/v8.19.0...v8.19.1)

### v8.19.0 (2026-12-25)

**New features**:

- \[MINOR] feat: add dialog close lifecycle and append target support (● [0a6be98](https://github.com/corejslib/vue-ext/commit/0a6be98c); 👬 zdm)

- \[MINOR] feat: add dialog component unmount and ext cleanup (● [7d799dd](https://github.com/corejslib/vue-ext/commit/7d799dd7); 👬 zdm)

- \[MINOR] feat: add extjs viewport dialog integration (● [d849499](https://github.com/corejslib/vue-ext/commit/d8494999); 👬 zdm)

- \[MINOR] feat: add not-found route (● [79ed51a](https://github.com/corejslib/vue-ext/commit/79ed51a7); 👬 zdm)

- \[MINOR] feat: enhance 404 page layout and navigation (● [7f65ba3](https://github.com/corejslib/vue-ext/commit/7f65ba30); 👬 zdm)

- \[MINOR] feat: expose mountDialog for dialogs outside components (● [0929cf5](https://github.com/corejslib/vue-ext/commit/0929cf5d); 👬 zdm)

- \[MINOR] feat: migrate to vue router (● [26f23a7](https://github.com/corejslib/vue-ext/commit/26f23a78), [583ed92](https://github.com/corejslib/vue-ext/commit/583ed92a), [db54d77](https://github.com/corejslib/vue-ext/commit/db54d771), [f86ab8b](https://github.com/corejslib/vue-ext/commit/f86ab8bc), [4dc684b](https://github.com/corejslib/vue-ext/commit/4dc684b9), and more...; 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: close confirmation modal after changing email (● [2871e49](https://github.com/corejslib/vue-ext/commit/2871e496); 👬 zdm)

- \[PATCH] fix: default open dialog mounting to document body (● [c50817f](https://github.com/corejslib/vue-ext/commit/c50817fc); 👬 zdm)

- \[PATCH] fix: make viewport mount async (● [60232c3](https://github.com/corejslib/vue-ext/commit/60232c3f); 👬 zdm)

- \[PATCH] fix: move scrollbars style to vue (● [2cb76f1](https://github.com/corejslib/vue-ext/commit/2cb76f11); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: add webpack preload hints to viewport assets (● [3d338a3](https://github.com/corejslib/vue-ext/commit/3d338a3e); 👬 zdm)

- \[PATCH] refactor: adopt import meta dirname for webpack components (● [1e1c291](https://github.com/corejslib/vue-ext/commit/1e1c2912); 👬 zdm)

- \[PATCH] refactor: refactor locale (● [75ed310](https://github.com/corejslib/vue-ext/commit/75ed310b); 👬 zdm)

- \[PATCH] refactor: refactor openDialog (● [2eac6a4](https://github.com/corejslib/vue-ext/commit/2eac6a43), [de9ce79](https://github.com/corejslib/vue-ext/commit/de9ce797); 👬 zdm)

- \[PATCH] refactor: remove global app registration (● [3deb1a6](https://github.com/corejslib/vue-ext/commit/3deb1a67); 👬 zdm)

- \[PATCH] refactor: remove openDialog viewport plugin (● [9e85155](https://github.com/corejslib/vue-ext/commit/9e851557); 👬 zdm)

**Other changes**:

- chore: update code layout (● [b1ca319](https://github.com/corejslib/vue-ext/commit/b1ca319d), [be7eaa2](https://github.com/corejslib/vue-ext/commit/be7eaa27); 👬 zdm)

- chore(metadata): update Russian and Ukrainian localization catalogs (● [49de2cb](https://github.com/corejslib/vue-ext/commit/49de2cb7); 👬 zdm)

Compare with the previous release: [v8.18.0...v8.19.0](https://github.com/corejslib/vue-ext/compare/v8.18.0...v8.19.0)

### v8.18.0 (2026-12-21)

**New features**:

- \[MINOR] feat: add Vue component mounting utilities (● [18e8d8c](https://github.com/corejslib/vue-ext/commit/18e8d8c2); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: expose app instance earlier during initialization (● [7c2decf](https://github.com/corejslib/vue-ext/commit/7c2decf9); 👬 zdm)

**Other changes**:

- docs: refresh localization references and revision dates (● [38635a4](https://github.com/corejslib/vue-ext/commit/38635a47); 👬 zdm)

Compare with the previous release: [v8.17.0...v8.18.0](https://github.com/corejslib/vue-ext/compare/v8.17.0...v8.18.0)

### v8.17.0 (2026-12-20)

**New features**:

- \[MINOR] feat: add router and telegram initialization to viewport (● [0a5bba5](https://github.com/corejslib/vue-ext/commit/0a5bba51); 👬 zdm)

- \[MINOR] feat: migrating to primevue (● [2694533](https://github.com/corejslib/vue-ext/commit/26945333), [2857673](https://github.com/corejslib/vue-ext/commit/2857673f), [fa84558](https://github.com/corejslib/vue-ext/commit/fa84558e); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: move darkMode to the top-level config (● [a569321](https://github.com/corejslib/vue-ext/commit/a5693212); 👬 zdm)

- \[PATCH] refactor: remove dark mode configuration (● [7afae54](https://github.com/corejslib/vue-ext/commit/7afae547); 👬 zdm)

**Other changes**:

- docs: update locale source references and revision dates (● [7a5ceed](https://github.com/corejslib/vue-ext/commit/7a5ceeda); 👬 zdm)

Compare with the previous release: [v8.16.0...v8.17.0](https://github.com/corejslib/vue-ext/compare/v8.16.0...v8.17.0)

### v8.16.0 (2026-12-19)

**New features**:

- \[MINOR] feat: update russian translations (● [3956b4f](https://github.com/corejslib/vue-ext/commit/3956b4fc); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: rename amcharts 5 license configuration key (● [6fa0dc3](https://github.com/corejslib/vue-ext/commit/6fa0dc31); 👬 zdm)

Compare with the previous release: [v8.15.35...v8.16.0](https://github.com/corejslib/vue-ext/compare/v8.15.35...v8.16.0)

### v8.15.35 (2026-12-19)

**Other changes**:

- chore: update webpack config (● [ec82618](https://github.com/corejslib/vue-ext/commit/ec82618c); 👬 zdm)

Compare with the previous release: [v8.15.34...v8.15.35](https://github.com/corejslib/vue-ext/compare/v8.15.34...v8.15.35)

### v8.15.34 (2026-11-30)

**Other changes**:

- chore: lint (● [91c5b21](https://github.com/corejslib/vue-ext/commit/91c5b219); 👬 zdm)

Compare with the previous release: [v8.15.33...v8.15.34](https://github.com/corejslib/vue-ext/compare/v8.15.33...v8.15.34)

### v8.15.33 (2026-11-24)

**Other changes**:

- build(release): bump ext version to 8.1.0 (● [77d3a20](https://github.com/corejslib/vue-ext/commit/77d3a200); 👬 zdm)

Compare with the previous release: [v8.15.32...v8.15.33](https://github.com/corejslib/vue-ext/compare/v8.15.32...v8.15.33)

### v8.15.32 (2026-10-10)

**Bug fixes:**

- \[PATCH] fix: fix plural forms (● [9ba89f4](https://github.com/corejslib/vue-ext/commit/9ba89f4b); 👬 zdm)

Compare with the previous release: [v8.15.31...v8.15.32](https://github.com/corejslib/vue-ext/compare/v8.15.31...v8.15.32)

### v8.15.31 (2026-10-09)

**Other changes:**

- chore: update Russian and Ukrainian translations (● [febe3b3](https://github.com/corejslib/vue-ext/commit/febe3b3e); 👬 zdm)

- style: correct connection error message wording (● [64360ba](https://github.com/corejslib/vue-ext/commit/64360ba2); 👬 zdm)

Compare with the previous release: [v8.15.30...v8.15.31](https://github.com/corejslib/vue-ext/compare/v8.15.30...v8.15.31)

### v8.15.30 (2026-10-07)

**Other changes:**

- chore: update translations (● [076d667](https://github.com/corejslib/vue-ext/commit/076d6675); 👬 zdm)

Compare with the previous release: [v8.15.29...v8.15.30](https://github.com/corejslib/vue-ext/compare/v8.15.29...v8.15.30)

### v8.15.29 (2026-10-07)

**Bug fixes:**

- \[PATCH] fix: fix translations (● [a1c1c88](https://github.com/corejslib/vue-ext/commit/a1c1c88b); 👬 zdm)

**Other changes:**

- style: lint (● [e2e24d1](https://github.com/corejslib/vue-ext/commit/e2e24d13); 👬 zdm)

Compare with the previous release: [v8.15.28...v8.15.29](https://github.com/corejslib/vue-ext/compare/v8.15.28...v8.15.29)

### v8.15.28 (2026-10-06)

**Other changes:**

- chore: update .pot template (● [d3bd5f6](https://github.com/corejslib/vue-ext/commit/d3bd5f61); 👬 zdm)

- chore: update translations (● [101a967](https://github.com/corejslib/vue-ext/commit/101a9675); 👬 zdm)

Compare with the previous release: [v8.15.27...v8.15.28](https://github.com/corejslib/vue-ext/compare/v8.15.27...v8.15.28)

### v8.15.27 (2026-09-27)

**Bug fixes:**

- \[PATCH] fix: correct Russian session termination translation (● [4358292](https://github.com/corejslib/vue-ext/commit/4358292b); 👬 zdm)

- \[PATCH] fix: correct Russian translations (● [6889392](https://github.com/corejslib/vue-ext/commit/68893922); 👬 zdm)

**Other changes:**

- chore: update Ukrainian session termination translation (● [3f603cf](https://github.com/corejslib/vue-ext/commit/3f603cf4); 👬 zdm)

Compare with the previous release: [v8.15.26...v8.15.27](https://github.com/corejslib/vue-ext/compare/v8.15.26...v8.15.27)

### v8.15.26 (2026-09-27)

**Other changes:**

- Revert "chore: remove .pot" (● [2942b1c](https://github.com/corejslib/vue-ext/commit/2942b1c8); 👬 zdm)

    This reverts commit [0c0c7a7](https://github.com/corejslib/vue-ext/commit/0c0c7a7b02ec9f198f17d2ec816b8b1771de8d41).

Compare with the previous release: [v8.15.25...v8.15.26](https://github.com/corejslib/vue-ext/compare/v8.15.25...v8.15.26)

### v8.15.25 (2026-09-27)

**Other changes:**

- chore: remove .pot (● [0c0c7a7](https://github.com/corejslib/vue-ext/commit/0c0c7a7b); 👬 zdm)

Compare with the previous release: [v8.15.24...v8.15.25](https://github.com/corejslib/vue-ext/compare/v8.15.24...v8.15.25)

### v8.15.24 (2026-09-25)

**Other changes:**

- style: lint (● [3359a66](https://github.com/corejslib/vue-ext/commit/3359a663); 👬 zdm)

Compare with the previous release: [v8.15.23...v8.15.24](https://github.com/corejslib/vue-ext/compare/v8.15.23...v8.15.24)

### v8.15.23 (2026-09-24)

**Bug fixes:**

- \[PATCH] fix: correct Ukrainian locale strings (● [911eec7](https://github.com/corejslib/vue-ext/commit/911eec79); 👬 zdm)

**Other changes:**

- chore: update translations (● [0b8e589](https://github.com/corejslib/vue-ext/commit/0b8e5898); 👬 zdm)

- style: correct copy for delete confirmations and dark mode setting (● [28dfc43](https://github.com/corejslib/vue-ext/commit/28dfc43d), [9fffea8](https://github.com/corejslib/vue-ext/commit/9fffea84); 👬 zdm)

Compare with the previous release: [v8.15.22...v8.15.23](https://github.com/corejslib/vue-ext/compare/v8.15.22...v8.15.23)

### v8.15.22 (2026-09-21)

**Bug fixes:**

- \[PATCH] fix: load PDF worker from module URL (● [85bde51](https://github.com/corejslib/vue-ext/commit/85bde516); 👬 zdm)

Compare with the previous release: [v8.15.21...v8.15.22](https://github.com/corejslib/vue-ext/compare/v8.15.21...v8.15.22)

### v8.15.21 (2026-09-21)

**Bug fixes:**

- \[PATCH] fix: correct Russian "Adding a user" translation (● [02e63a8](https://github.com/corejslib/vue-ext/commit/02e63a89); 👬 zdm)

Compare with the previous release: [v8.15.20...v8.15.21](https://github.com/corejslib/vue-ext/compare/v8.15.20...v8.15.21)

### v8.15.20 (2026-09-15)

**Bug fixes:**

- \[PATCH] fix: correct app constants import path (● [74c29fb](https://github.com/corejslib/vue-ext/commit/74c29fb3); 👬 zdm)

Compare with the previous release: [v8.15.19...v8.15.20](https://github.com/corejslib/vue-ext/compare/v8.15.19...v8.15.20)

### v8.15.19 (2026-09-11)

**Bug fixes:**

- \[PATCH] fix: update locales po (● [1af585c](https://github.com/corejslib/vue-ext/commit/1af585c6); 👬 zdm)

Compare with the previous release: [v8.15.18...v8.15.19](https://github.com/corejslib/vue-ext/compare/v8.15.18...v8.15.19)

### v8.15.18 (2026-08-04)

**Other changes:**

- chore: rename ccli to zcli (● [73375c3](https://github.com/corejslib/vue-ext/commit/73375c3c), [329b89f](https://github.com/corejslib/vue-ext/commit/329b89f8), [b1f5c58](https://github.com/corejslib/vue-ext/commit/b1f5c58a); 👬 zdm)

Compare with the previous release: [v8.15.17...v8.15.18](https://github.com/corejslib/vue-ext/compare/v8.15.17...v8.15.18)

### v8.15.17 (2026-08-04)

**Other changes:**

- style: lint (● [e8dbb40](https://github.com/corejslib/vue-ext/commit/e8dbb40b), [4ae6fbf](https://github.com/corejslib/vue-ext/commit/4ae6fbf7), [a42e9fa](https://github.com/corejslib/vue-ext/commit/a42e9fa4); 👬 zdm)

Compare with the previous release: [v8.15.16...v8.15.17](https://github.com/corejslib/vue-ext/compare/v8.15.16...v8.15.17)

### v8.15.16 (2026-08-01)

**Other changes:**

- chore: rename softvisio to corejslib (● [148a9dc](https://github.com/corejslib/vue-ext/commit/148a9dc3); 👬 zdm)

Compare with the previous release: [v8.15.15...v8.15.16](https://github.com/corejslib/vue-ext/compare/v8.15.15...v8.15.16)

### v8.15.15 (2026-08-01)

**Bug fixes:**

- \[PATCH] fix: update package keywords (● [5ea1aa7](https://github.com/corejslib/vue-ext/commit/5ea1aa74); 👬 zdm)

Compare with the previous release: [v8.15.14...v8.15.15](https://github.com/corejslib/vue-ext/compare/v8.15.14...v8.15.15)

### v8.15.14 (2026-07-02)

**Bug fixes:**

- \[PATCH] fix: fix md \_ escape (● [354770e](https://github.com/corejslib/vue-ext/commit/354770e9); 👬 zdm)

Compare with the previous release: [v8.15.13...v8.15.14](https://github.com/corejslib/vue-ext/compare/v8.15.13...v8.15.14)

### v8.15.13 (2026-06-22)

**Other changes:**

- style: lint (● [a78df9d](https://github.com/corejslib/vue-ext/commit/a78df9d5); 👬 zdm)

Compare with the previous release: [v8.15.12...v8.15.13](https://github.com/corejslib/vue-ext/compare/v8.15.12...v8.15.13)

### v8.15.12 (2026-06-21)

**Other changes:**

- style: lint (● [9fb4bb2](https://github.com/corejslib/vue-ext/commit/9fb4bb20), [a34b1a8](https://github.com/corejslib/vue-ext/commit/a34b1a84); 👬 zdm)

Compare with the previous release: [v8.15.11...v8.15.12](https://github.com/corejslib/vue-ext/compare/v8.15.11...v8.15.12)

### v8.15.11 (2026-06-19)

**Other changes:**

- style: lint (● [d6ff6b0](https://github.com/corejslib/vue-ext/commit/d6ff6b04); 👬 zdm)

Compare with the previous release: [v8.15.10...v8.15.11](https://github.com/corejslib/vue-ext/compare/v8.15.10...v8.15.11)

### v8.15.10 (2026-06-17)

**Code refactoring:**

- \[PATCH] refactor: refactor passwords (● [00f80e9](https://github.com/corejslib/vue-ext/commit/00f80e9a); 👬 zdm)

Compare with the previous release: [v8.15.9...v8.15.10](https://github.com/corejslib/vue-ext/compare/v8.15.9...v8.15.10)

### v8.15.9 (2026-05-30)

**Other changes:**

- build(deps): bunp pdfjs-dist@^6.0.0 (● [3e0816d](https://github.com/corejslib/vue-ext/commit/3e0816d8); 👬 zdm)

Compare with the previous release: [v8.15.8...v8.15.9](https://github.com/corejslib/vue-ext/compare/v8.15.8...v8.15.9)

### v8.15.8 (2026-05-29)

**Code refactoring:**

- \[PATCH] refactor: refactor passwords (● [7ff0749](https://github.com/corejslib/vue-ext/commit/7ff07495); 👬 zdm)

Compare with the previous release: [v8.15.7...v8.15.8](https://github.com/corejslib/vue-ext/compare/v8.15.7...v8.15.8)

### v8.15.7 (2026-05-28)

**Other changes:**

- build: remove registries from .npmrc (● [c46c748](https://github.com/corejslib/vue-ext/commit/c46c7488); 👬 zdm)

Compare with the previous release: [v8.15.6...v8.15.7](https://github.com/corejslib/vue-ext/compare/v8.15.6...v8.15.7)

### v8.15.6 (2026-05-16)

**Other changes:**

- docs: update (● [f48a5a1](https://github.com/corejslib/vue-ext/commit/f48a5a1a); 👬 zdm)

Compare with the previous release: [v8.15.5...v8.15.6](https://github.com/corejslib/vue-ext/compare/v8.15.5...v8.15.6)

### v8.15.5 (2026-05-16)

**Other changes:**

- docs: update readme (● [3cbc422](https://github.com/corejslib/vue-ext/commit/3cbc4226); 👬 zdm)

Compare with the previous release: [v8.15.4...v8.15.5](https://github.com/corejslib/vue-ext/compare/v8.15.4...v8.15.5)

### v8.15.4 (2026-05-11)

**Bug fixes:**

- \[PATCH] fix: catch errors in promises (● [26dea56](https://github.com/corejslib/vue-ext/commit/26dea56b); 👬 zdm)

**Other changes:**

- style: lint (● [72c5fdb](https://github.com/corejslib/vue-ext/commit/72c5fdb9); 👬 zdm)

Compare with the previous release: [v8.15.3...v8.15.4](https://github.com/corejslib/vue-ext/compare/v8.15.3...v8.15.4)

### v8.15.3 (2026-05-09)

**Other changes:**

- style: lint (● [9872430](https://github.com/corejslib/vue-ext/commit/98724302); 👬 zdm)

Compare with the previous release: [v8.15.2...v8.15.3](https://github.com/corejslib/vue-ext/compare/v8.15.2...v8.15.3)

### v8.15.2 (2026-05-07)

**Code refactoring:**

- \[PATCH] refactor: rename cli.config.yaml to scli.config.yaml (● [35224f7](https://github.com/corejslib/vue-ext/commit/35224f7f); 👬 zdm)

Compare with the previous release: [v8.15.1...v8.15.2](https://github.com/corejslib/vue-ext/compare/v8.15.1...v8.15.2)

### v8.15.1 (2026-04-20)

**Code refactoring:**

- \[PATCH] refactor: update .editorconfig (● [565cfcb](https://github.com/corejslib/vue-ext/commit/565cfcb6); 👬 zdm)

Compare with the previous release: [v8.15.0...v8.15.1](https://github.com/corejslib/vue-ext/compare/v8.15.0...v8.15.1)

### v8.15.0 (2026-04-04)

**New features:**

- \[MINOR] feat: add extjs 8.0.0 (● [88a4988](https://github.com/corejslib/vue-ext/commit/88a4988a); 👬 zdm)

Compare with the previous release: [v8.14.41](https://github.com/corejslib/vue-ext/compare/v8.14.41...v8.15.0)

### v8.14.41 (2026-03-18)

**Other changes:**

- chore(metadata): update package metadata (● [96cb5ba](https://github.com/corejslib/vue-ext/commit/96cb5baf); 👬 zdm)

Compare with the previous release: [v8.14.40](https://github.com/corejslib/vue-ext/compare/v8.14.40...v8.14.41)

### v8.14.40 (2026-03-06)

**Other changes:**

- chore(metadata): update package metadata (● [684017e](https://github.com/corejslib/vue-ext/commit/684017ec); 👬 zdm)

Compare with the previous release: [v8.14.39](https://github.com/corejslib/vue-ext/compare/v8.14.39...v8.14.40)

### v8.14.39 (2026-02-09)

**Bug fixes:**

- \[PATCH] fix: fix func names (● [dd0a9b9](https://github.com/corejslib/vue-ext/commit/dd0a9b93); 👬 zdm)

Compare with the previous release: [v8.14.38](https://github.com/corejslib/vue-ext/compare/v8.14.38...v8.14.39)

### v8.14.38 (2026-02-05)

**Other changes:**

- chore: remove @zdm npm registry (● [cdcc474](https://github.com/corejslib/vue-ext/commit/cdcc474e); 👬 zdm)

Compare with the previous release: [v8.14.37](https://github.com/corejslib/vue-ext/compare/v8.14.37...v8.14.38)

### v8.14.37 (2026-01-31)

**Other changes:**

- chore: rename package (● [a66eead](https://github.com/corejslib/vue-ext/commit/a66eeadf); 👬 zdm)

Compare with the previous release: [v8.14.36](https://github.com/corejslib/vue-ext/compare/v8.14.36...v8.14.37)

### v8.14.36 (2026-01-29)

No changes since the previous release.

Compare with the previous release: [v8.14.35](https://github.com/c0rejs/vue-ext/compare/v8.14.35...v8.14.36)

### v8.14.35 (2026-01-28)

**Other changes:**

- chore(metadata): update package metadata (● [dc7089f](https://github.com/c0rejs/vue-ext/commit/dc7089f8); 👬 zdm)

Compare with the previous release: [v8.14.34](https://github.com/c0rejs/vue-ext/compare/v8.14.34...v8.14.35)

### v8.14.34 (2026-01-27)

**Other changes:**

- chore(metadata): update package metadata (● [6423f8f](https://github.com/c0rejs/vue-ext/commit/6423f8fc); 👬 zdm)

Compare with the previous release: [v8.14.33](https://github.com/c0rejs/vue-ext/compare/v8.14.33...v8.14.34)

### v8.14.33 (2026-01-15)

**Other changes:**

- build(deps): bump froala-editor@^5.0.0 (● [15277b4](https://github.com/c0rejs/vue-ext/commit/15277b48); 👬 zdm)

Compare with the previous release: [v8.14.32](https://github.com/c0rejs/vue-ext/compare/v8.14.32...v8.14.33)

### v8.14.32 (2026-01-05)

**Other changes:**

- chore: remove npm @sencha:registry (● [0d0d33a](https://github.com/c0rejs/vue-ext/commit/0d0d33a4); 👬 zdm)

Compare with the previous release: [v8.14.31](https://github.com/c0rejs/vue-ext/compare/v8.14.31...v8.14.32)

### v8.14.31 (2025-12-15)

**Code refactoring:**

- \[PATCH] refactor: refactor tokens panel (● [cfb5261](https://github.com/c0rejs/vue-ext/commit/cfb52614), [8cbd98a](https://github.com/c0rejs/vue-ext/commit/8cbd98a6); 👬 zdm)

Compare with the previous release: [v8.14.30](https://github.com/c0rejs/vue-ext/compare/v8.14.30...v8.14.31)

### v8.14.30 (2025-12-11)

**Bug fixes:**

- \[PATCH] fix: update npmrc (● [80bbee7](https://github.com/c0rejs/vue-ext/commit/80bbee72); 👬 zdm)

**Other changes:**

- build: migrate to c0rejs namespace (● [aa81f09](https://github.com/c0rejs/vue-ext/commit/aa81f097); 👬 zdm)

Compare with the previous release: [v8.14.29](https://github.com/c0rejs/vue-ext/compare/v8.14.29...v8.14.30)

### v8.14.29 (2025-12-10)

**Other changes:**

- build: migrate to c0rejs namespace (● [d481c85](https://github.com/c0rejs/vue-ext/commit/d481c851); 👬 zdm)

Compare with the previous release: [v8.14.28](https://github.com/c0rejs/vue-ext/compare/v8.14.28...v8.14.29)

### v8.14.28 (2025-12-10)

**Other changes:**

- build: migrate to c0rejs namespace (● [b4247dc](https://github.com/c0rejs/vue-ext/commit/b4247dc9), [8bbb60a](https://github.com/c0rejs/vue-ext/commit/8bbb60a7); 👬 zdm)

- chore(metadata): update package metadata (● [4b8744c](https://github.com/c0rejs/vue-ext/commit/4b8744cc); 👬 zdm)

Compare with the previous release: [v8.14.27](https://github.com/c0rejs/vue-ext/compare/v8.14.27...v8.14.28)

### v8.14.27 (2025-10-26)

**Other changes:**

- style: lint (● [6ac0279](https://github.com/c0rejs/vue-ext/commit/6ac02791); 👬 zdm)

Compare with the previous release: [v8.14.26](https://github.com/c0rejs/vue-ext/compare/v8.14.26...v8.14.27)

### v8.14.26 (2025-07-23)

**Other changes:**

- build(deps): bump @fortawesome/fontawesome-free v7.0.0 (● [0dc329a](https://github.com/c0rejs/vue-ext/commit/0dc329a5); 👬 zdm)

- style: update .npmrc (● [3b8c833](https://github.com/c0rejs/vue-ext/commit/3b8c8334); 👬 zdm)

Compare with the previous release: [v8.14.25](https://github.com/c0rejs/vue-ext/compare/v8.14.25...v8.14.26)

### v8.14.25 (2025-07-23)

**Bug fixes:**

- \[PATCH] fix: update editorconfig (● [ff05417](https://github.com/c0rejs/vue-ext/commit/ff05417e); 👬 zdm)

Compare with the previous release: [v8.14.24](https://github.com/c0rejs/vue-ext/compare/v8.14.24...v8.14.25)

### v8.14.24 (2025-07-22)

**Bug fixes:**

- \[PATCH] fix: fix editorconfig (● [3fc9249](https://github.com/c0rejs/vue-ext/commit/3fc9249b); 👬 zdm)

Compare with the previous release: [v8.14.23](https://github.com/c0rejs/vue-ext/compare/v8.14.23...v8.14.24)

### v8.14.23 (2025-07-16)

**Other changes:**

- style: lint (● [4b0962d](https://github.com/c0rejs/vue-ext/commit/4b0962d9); 👬 zdm)

Compare with the previous release: [v8.14.22](https://github.com/c0rejs/vue-ext/compare/v8.14.22...v8.14.23)

### v8.14.22 (2025-07-16)

**Other changes:**

- docs: update (● [49661c9](https://github.com/c0rejs/vue-ext/commit/49661c9f); 👬 zdm)

Compare with the previous release: [v8.14.21](https://github.com/c0rejs/vue-ext/compare/v8.14.21...v8.14.22)

### v8.14.21 (2025-06-09)

**Other changes:**

- \[PATCH] chore: update about dialog (👬 zdm)

Compare with the previous release: [v8.14.20](https://github.com/c0rejs/vue-ext/compare/v8.14.20...v8.14.21)

### v8.14.20 (2025-06-07)

**Other changes:**

- \[PATCH] chore: update cli config (👬 zdm)

Compare with the previous release: [v8.14.19](https://github.com/c0rejs/vue-ext/compare/v8.14.19...v8.14.20)

### v8.14.19 (2025-06-01)

**Other changes:**

- \[PATCH] chore: update docs (👬 zdm)

Compare with the previous release: [v8.14.18](https://github.com/c0rejs/vue-ext/compare/v8.14.18...v8.14.19)

### 8.14.18 (2025-04-22)

Other changes:

- chore: set default ext version

Compare with the previous release: [`v8.14.17...v8.14.18`](https://github.com/c0rejs/vue-ext/compare/v8.14.17...v8.14.18)

### 8.14.17 (2025-04-08)

Other changes:

- chore: update translations

Compare with the previous release: [`v8.14.16...v8.14.17`](https://github.com/c0rejs/vue-ext/compare/v8.14.16...v8.14.17)

### 8.14.16 (2025-04-03)

Other changes:

- chore: fix api call

Compare with the previous release: [`v8.14.15...v8.14.16`](https://github.com/c0rejs/vue-ext/compare/v8.14.15...v8.14.16)

### 8.14.15 (2025-03-31)

Other changes:

- chore: fix default value

Compare with the previous release: [`v8.14.14...v8.14.15`](https://github.com/c0rejs/vue-ext/compare/v8.14.14...v8.14.15)

### 8.14.14 (2025-03-26)

Other changes:

- chore: update markdown code tags

Compare with the previous release: [`v8.14.13...v8.14.14`](https://github.com/c0rejs/vue-ext/compare/v8.14.13...v8.14.14)

### 8.14.13 (2025-03-26)

Other changes:

- chore: update markdown code tags

Compare with the previous release: [`v8.14.12...v8.14.13`](https://github.com/c0rejs/vue-ext/compare/v8.14.12...v8.14.13)

### 8.14.12 (2025-03-16)

Other changes:

- chore: update package dependencies

Compare with the previous release: [`v8.14.11...v8.14.12`](https://github.com/c0rejs/vue-ext/compare/v8.14.11...v8.14.12)

### 8.14.11 (2025-03-16)

Other changes:

- chore: enabled ajv strict mode

Compare with the previous release: [`v8.14.10...v8.14.11`](https://github.com/c0rejs/vue-ext/compare/v8.14.10...v8.14.11)

### 8.14.10 (2025-03-04)

Other changes:

- chore: update package metadata

Compare with the previous release: [`v8.14.9...v8.14.10`](https://github.com/c0rejs/vue-ext/compare/v8.14.9...v8.14.10)

### 8.14.9 (2025-03-04)

Other changes:

- chore: update package metadata

Compare with the previous release: [`v8.14.8...v8.14.9`](https://github.com/c0rejs/vue-ext/compare/v8.14.8...v8.14.9)

### 8.14.8 (2025-02-27)

Other changes:

- chore: add editorconfig yaml

Compare with the previous release: [`v8.14.7...v8.14.8`](https://github.com/c0rejs/vue-ext/compare/v8.14.7...v8.14.8)

### 8.14.7 (2025-02-26)

Other changes:

- chore: update editorconfig

Compare with the previous release: [`v8.14.6...v8.14.7`](https://github.com/c0rejs/vue-ext/compare/v8.14.6...v8.14.7)

### 8.14.6 (2025-02-19)

Other changes:

- chore: update cli config

Compare with the previous release: [`v8.14.5...v8.14.6`](https://github.com/c0rejs/vue-ext/compare/v8.14.5...v8.14.6)

### 8.14.5 (2025-01-08)

Other changes:

- chore: update package metadata

[Compare with the previous release: v8.14.4 ... v8.14.5](https://github.com/c0rejs/vue-ext/compare/v8.14.4...v8.14.5)

### 8.14.4 (2024-12-07)

Other changes:

- chore: set yaml indent to 4 spaces

[Compare with the previous release: v8.14.3 ... v8.14.4](https://github.com/c0rejs/vue-ext/compare/v8.14.3...v8.14.4)

### 8.14.3 (2024-11-29)

Other changes:

- chore: remove browser_major

[Compare with the previous release: v8.14.2 ... v8.14.3](https://github.com/c0rejs/vue-ext/compare/v8.14.2...v8.14.3)

### 8.14.2 (2024-11-27)

Other changes:

- chore: update package metadata

[Compare with the previous release: v8.14.1 ... v8.14.2](https://github.com/c0rejs/vue-ext/compare/v8.14.1...v8.14.2)

### 8.14.1 (2024-11-27)

Other changes:

- chore: update package metadata

[Compare with the previous release: v8.14.0 ... v8.14.1](https://github.com/c0rejs/vue-ext/compare/v8.14.0...v8.14.1)

### 8.14.0 (2024-11-25)

Features:

- feat: refactor user-agent

[Compare with the previous release: v8.13.8 ... v8.14.0](https://github.com/c0rejs/vue-ext/compare/v8.13.8...v8.14.0)

### 8.13.8 (2024-11-07)

Other changes:

- chore: update package metadata

[Compare with the previous release: v8.13.7 ... v8.13.8](https://github.com/c0rejs/vue-ext/compare/v8.13.7...v8.13.8)

### 8.13.7 (2024-10-29)

Other changes:

- chore: update docs

[Compare with the previous release: v8.13.6 ... v8.13.7](https://github.com/c0rejs/vue-ext/compare/v8.13.6...v8.13.7)

### 8.13.6 (2024-10-20)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/vue-ext/compare/v8.13.5...v8.13.6)

### 8.13.5 (2024-10-16)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/vue-ext/compare/v8.13.4...v8.13.5)

### 8.13.4 (2024-10-11)

No notable changes since the previous release.

[Full list of the changes](https://github.com/c0rejs/vue-ext/compare/v8.13.3...v8.13.4)

### 8.13.3 (2024-10-06)

Fixes:

- fix: dependabot

### 8.13.2 (2024-10-06)

No notable changes since the previous release.

### 8.13.1 (2024-09-16)

Fixes:

- fix: app

### 8.13.0 (2024-09-14)

Features:

- feat: app

### 8.12.30 (2024-09-13)

No notable changes since the previous release.

### 8.12.29 (2024-09-11)

No notable changes since the previous release.

### 8.12.28 (2024-09-07)

Fixes:

- fix: editor config

### 8.12.27 (2024-09-02)

Fixes:

- fix: docs config

### 8.12.26 (2024-09-01)

Fixes:

- fix: cron panel
- fix: monitoring panel

### 8.12.25 (2024-08-31)

Fixes:

- fix: prop defaults

### 8.12.24 (2024-08-14)

No notable changes since the previous release.

### 8.12.23 (2024-08-10)

Fixes:

- fix: .softvisio-cli.yaml renamed to .cli.yaml

### 8.12.22 (2024-08-04)

Fixes:

- fix: peer deps

### 8.12.21 (2024-07-28)

Fixes:

- fix: telegram user enabled
- fix: telegram user enabled button
- fix: translations

### 8.12.20 (2024-07-25)

Fixes:

- fix: exports
- fix: import

### 8.12.19 (2024-07-22)

Fixes:

- fix: user isAuthenticated

### 8.12.18 (2024-07-19)

Fixes:

- fix: telegram app

### 8.12.17 (2024-07-14)

Fixes:

- fix: router moved
- fix: telegram app
- fix: telegramBotId type

### 8.12.16 (2024-06-29)

Fixes:

- fix: telegram default panel

### 8.12.15 (2024-06-29)

Fixes:

- fix: telegram bot component

### 8.12.14 (2024-06-24)

Fixes:

- fix: translations

### 8.12.13 (2024-06-24)

Fixes:

- fix: bots panel
- fix: translations

### 8.12.12 (2024-06-18)

Fixes:

- fix: translations

### 8.12.11 (2024-06-18)

Fixes:

- fix: translations

### 8.12.10 (2024-06-16)

Fixes:

- fix: translations

### 8.12.9 (2024-06-10)

Fixes:

- fix: translations

### 8.12.8 (2024-05-30)

Fixes:

- fix: email token parser
- fix: google oauth

### 8.12.7 (2024-05-29)

Fixes:

- fix: email address

### 8.12.6 (2024-05-18)

Fixes:

- fix: telegram bot stats percent

### 8.12.5 (2024-05-17)

Fixes:

- fix: telegram bot stats percent

### 8.12.4 (2024-05-10)

Fixes:

- fix: trash icon

### 8.12.3 (2024-05-10)

Fixes:

- fix: trash icon

### 8.12.2 (2024-05-10)

Fixes:

- fix: fa-copy

### 8.12.1 (2024-05-08)

Fixes:

- fix: sign in reload

### 8.12.0 (2024-05-08)

Features:

- feat: sessions gepip

### 8.11.15 (2024-05-06)

Fixes:

- fix: locale

### 8.11.14 (2024-05-06)

Fixes:

- fix: locale

### 8.11.13 (2024-04-21)

Fixes:

- fix: telegram

### 8.11.12 (2024-04-15)

Fixes:

- fix: docs

### 8.11.11 (2024-02-29)

Fixes:

- fix: telegram

### 8.11.10 (2024-02-28)

Fixes:

- fix: telegram

### 8.11.9 (2024-02-18)

Fixes:

- fix: app global locale

### 8.11.8 (2024-02-18)

Fixes:

- fix: translations

### 8.11.7 (2024-02-18)

Fixes:

- fix: translations

### 8.11.6 (2024-02-18)

Fixes:

- fix: translations

### 8.11.5 (2024-02-17)

Fixes:

- fix: translations

### 8.11.4 (2024-02-17)

Fixes:

- fix: translations

### 8.11.3 (2024-02-16)

Fixes:

- fix: translations

### 8.11.2 (2024-02-14)

Fixes:

- fix: tramslations

### 8.11.1 (2024-02-13)

Fixes:

- fix: tramslations

### 8.11.0 (2024-02-13)

Features:

- feat: cloud translation

### 8.10.55 (2024-02-03)

Fixes:

- fix: sql types

### 8.10.54 (2024-01-31)

Fixes:

- fix: permissions
- fix: telegram

### 8.10.53 (2024-01-29)

Fixes:

- fix: telegram

### 8.10.52 (2024-01-27)

Fixes:

- fix: permissions

### 8.10.51 (2024-01-27)

Fixes:

- fix: permissions
- fix: root label

### 8.10.50 (2024-01-24)

Fixes:

- fix: linted

### 8.10.49 (2024-01-24)

Fixes:

- fix: linted

### 8.10.48 (2024-01-23)

Fixes:

- fix: linted

### 8.10.47 (2024-01-22)

Fixes:

- fix: app mask
- fix: app theme
- fix: exp app
- fix: extengs
- fix: telegram

### 8.10.46 (2024-01-18)

Fixes:

- fix: translations

### 8.10.45 (2023-12-06)

Fixes:

- fix: auth

### 8.10.44 (2023-12-01)

Fixes:

- fix: pdf

### 8.10.43 (2023-11-28)

Fixes:

- fix: telegram

### 8.10.42 (2023-11-28)

Fixes:

- fix: telegram

### 8.10.41 (2023-11-27)

Fixes:

- fix: telegram

### 8.10.40 (2023-11-27)

Fixes:

- fix: telegram

### 8.10.39 (2023-11-26)

Fixes:

- fix: telegram

### 8.10.38 (2023-11-24)

Fixes:

- fix: telegram

### 8.10.37 (2023-11-24)

Fixes:

- fix: telegram

### 8.10.36 (2023-11-22)

Fixes:

- fix: telegram

### 8.10.35 (2023-11-20)

Fixes:

- fix: telegram

### 8.10.34 (2023-11-18)

Fixes:

- fix: config
- fix: telegram

### 8.10.33 (2023-11-16)

Fixes:

- fix: auhth panel

### 8.10.32 (2023-11-13)

Fixes:

- fix: avatar col

### 8.10.31 (2023-11-10)

Fixes:

- fix: telegram

### 8.10.30 (2023-11-10)

Fixes:

- fix: telegram

### 8.10.29 (2023-11-10)

Fixes:

- fix: telegram

### 8.10.28 (2023-11-10)

Fixes:

- fix: telegram

### 8.10.27 (2023-11-10)

Fixes:

- fix: telegram

### 8.10.26 (2023-11-10)

Fixes:

- fix: telegram

### 8.10.25 (2023-11-10)

Fixes:

- fix: locales
- fix: telegram

### 8.10.24 (2023-11-08)

Fixes:

- fix: telegram

### 8.10.23 (2023-11-06)

Fixes:

- fix: app reload

### 8.10.22 (2023-11-06)

Fixes:

- fix: mask

### 8.10.21 (2023-11-06)

Fixes:

- fix: acl

### 8.10.20 (2023-11-04)

Fixes:

- fix: telegram link

### 8.10.19 (2023-11-04)

Fixes:

- fix: telegram link

### 8.10.18 (2023-11-04)

Fixes:

- fix: forms

### 8.10.17 (2023-11-04)

Fixes:

- fix: forms

### 8.10.16 (2023-11-03)

No notable changes since the previous release.

### 8.10.15 (2023-11-03)

Fixes:

- fix: aignout
- fix: telegram link

### 8.10.14 (2023-11-03)

Fixes:

- fix: telegram link

### 8.10.13 (2023-11-03)

Fixes:

- fix: telegram link

### 8.10.12 (2023-11-03)

Fixes:

- fix: permissions
- fix: toggle field

### 8.10.11 (2023-11-01)

Fixes:

- fix: masks
- fix: permissions
- fix: telegram link
- fix: tg notifications subject
- fix: tokens grid
- fix: translations

### 8.10.10 (2023-10-29)

Fixes:

- fix: error target
- fix: forms

### 8.10.9 (2023-10-27)

Fixes:

- fix: ui

### 8.10.8 (2023-10-27)

Fixes:

- fix: ui

### 8.10.7 (2023-10-27)

Fixes:

- fix: ui

### 8.10.6 (2023-10-27)

Fixes:

- fix: combo avatar

### 8.10.5 (2023-10-27)

Fixes:

- fix: telegram link

### 8.10.4 (2023-10-27)

Fixes:

- fix: telegram link

### 8.10.3 (2023-10-27)

Fixes:

- fix: create token dialog

### 8.10.2 (2023-10-27)

Fixes:

- fix: ,load masks
- fix: actopn token

### 8.10.1 (2023-10-25)

Fixes:

- fix: acl combo
- fix: revert toggle field value
- fix: translations

### 8.10.0 (2023-10-24)

Features:

- feat: add counter start event

Fixes:

- fix: avatar utl
- fix: components
- fix: telegram acc link

### 8.9.11 (2023-10-23)

Fixes:

- fix: api events
- fix: email confirmation

### 8.9.10 (2023-10-23)

Fixes:

- fix: telegram

### 8.9.9 (2023-10-23)

Fixes:

- fix: telegram

### 8.9.8 (2023-10-23)

Fixes:

- fix: acl selector

### 8.9.7 (2023-10-23)

Fixes:

- fix: telegram

### 8.9.6 (2023-10-23)

Fixes:

- fix: etag
- fix: telegram

### 8.9.5 (2023-10-21)

Fixes:

- fix: card panel slots

### 8.9.4 (2023-10-21)

Fixes:

- fix: api gdh events
- fix: notifications dialog init
- fix: telegram

### 8.9.3 (2023-10-20)

Fixes:

- fix: package repo url

### 8.9.2 (2023-10-20)

Fixes:

- fix: telegram avatar

### 8.9.1 (2023-10-18)

Fixes:

- fix: collapsed panel
- fix: dialog
- fix: mount cache
- fix: set store
- fix: telegram
- fix: translations

### 8.9.0 (2023-10-11)

Features:

- feat: amcharts

### 8.8.42 (2023-10-10)

Fixes:

- fix: avatar
- fix: telegram

### 8.8.41 (2023-09-25)

Fixes:

- fix: passwords

### 8.8.40 (2023-09-25)

Fixes:

- fix: telegram

### 8.8.39 (2023-09-19)

Fixes:

- fix: telegram

### 8.8.38 (2023-09-19)

Fixes:

- fix: telegram

### 8.8.37 (2023-09-18)

Fixes:

- fix: telegram

### 8.8.36 (2023-09-17)

Fixes:

- fix: formatRelativeTime
- fix: telegram

### 8.8.35 (2023-09-17)

Fixes:

- fix: api read method renamed
- fix: telegram

### 8.8.34 (2023-09-15)

Fixes:

- fix: telegram

### 8.8.33 (2023-09-12)

Fixes:

- fix: mount promise
- fix: telegram
- fix: vue $toast

### 8.8.32 (2023-09-11)

Fixes:

- fix: l10n domain removed

### 8.8.31 (2023-09-11)

Fixes:

- fix: po rel path

### 8.8.30 (2023-09-11)

Fixes:

- fix: locale domains

### 8.8.29 (2023-09-10)

Fixes:

- fix: locale domains

### 8.8.28 (2023-09-10)

Fixes:

- fix: po-message domains removed

### 8.8.27 (2023-09-10)

Fixes:

- fix: backend locale removed

### 8.8.26 (2023-09-10)

Fixes:

- fix: l10n tags

### 8.8.25 (2023-09-10)

Fixes:

- fix: l10n tags

### 8.8.24 (2023-09-09)

Fixes:

- fix: pofile extracted comments

### 8.8.23 (2023-09-07)

Fixes:

- fix: monitoring

### 8.8.22 (2023-09-07)

Fixes:

- fix: chunk names

### 8.8.21 (2023-09-07)

Fixes:

- fix: amcharts theme
- fix: store replaced with reactive
- fix: telegram

### 8.8.20 (2023-09-06)

Fixes:

- fix: monitoring

### 8.8.19 (2023-09-05)

Fixes:

- fix: engines
- fix: monitoring

### 8.8.18 (2023-09-05)

Fixes:

- fix: engines
- fix: monitoring

### 8.8.17 (2023-09-05)

Fixes:

- fix: monitoring

### 8.8.16 (2023-09-04)

Fixes:

- fix: monitoring

### 8.8.15 (2023-09-04)

Fixes:

- fix: monitoring
- fix: translations

### 8.8.14 (2023-09-03)

Fixes:

- fix: monitoring charts

### 8.8.13 (2023-09-03)

Fixes:

- fix: #app alias
- fix: defineAsyncComponent removed
- fix: loader asset
- fix: telegram

### 8.8.12 (2023-09-02)

Fixes:

- fix: icon
- fix: translations

### 8.8.11 (2023-09-02)

Fixes:

- fix: app components

### 8.8.10 (2023-09-02)

Fixes:

- fix: user permissions

### 8.8.9 (2023-09-02)

Fixes:

- fix: acl
- fix: app title padding

### 8.8.8 (2023-08-31)

Fixes:

- fix: oauth buttons

### 8.8.7 (2023-08-30)

Fixes:

- fix: telegram

### 8.8.6 (2023-08-29)

Fixes:

- fix: amcharts5LicenseKey
- fix: app locales
- fix: telegram

### 8.8.5 (2023-08-15)

Fixes:

- fix: amcharts patch removed

### 8.8.4 (2023-08-09)

Fixes:

- fix: amcharts

### 8.8.3 (2023-08-09)

Fixes:

- fix: amcharts

### 8.8.2 (2023-08-08)

Fixes:

- fix: auth form

### 8.8.1 (2023-07-30)

Fixes:

- fix: .dockerignore

### 8.8.0 (2023-07-22)

Features:

- feat: l18n -> l10n

### 8.7.1 (2023-07-22)

Fixes:

- fix: notifications profile
- fix: typo

### 8.7.0 (2023-07-22)

Features:

- feat: acl notifications

Fixes:

- fix: glob
- fix: notifications profile

### 8.6.4 (2023-07-16)

Fixes:

- fix: lib renamed to src

### 8.6.3 (2023-07-16)

Fixes:

- fix: npm files

### 8.6.2 (2023-07-06)

Fixes:

- fix: linted

### 8.6.1 (2023-07-05)

Fixes:

- fix: locales

### 8.6.0 (2023-07-05)

Features:

- feat: locales

Fixes:

- fix: cron

### 8.5.0 (2023-07-03)

Features:

- feat: cron api

### 8.4.0 (2023-07-01)

Features:

- feat: instance monitoring

Fixes:

- fix: data location

### 8.3.2 (2023-06-26)

Fixes:

- fix: .pot remplates

### 8.3.1 (2023-06-25)

Fixes:

- fix: package localization'

### 8.3.0 (2023-06-25)

Features:

- feat: package localization'

Fixes:

- fix: telegram

### 8.2.34 (2023-06-15)

Fixes:

- fix: migrate to the new glob

### 8.2.33 (2023-06-08)

Fixes:

- fix: translations

### 8.2.32 (2023-06-06)

Fixes:

- fix: config schema

### 8.2.31 (2023-06-06)

Fixes:

- fix: component config validator

### 8.2.30 (2023-06-05)

Fixes:

- fix: localization

### 8.2.29 (2023-06-04)

Fixes:

- fix: localizayion

### 8.2.28 (2023-06-01)

Fixes:

- fix: ssqitch user locale

### 8.2.27 (2023-06-01)

Fixes:

- fix: events

### 8.2.26 (2023-05-31)

Fixes:

- fix: locales

### 8.2.25 (2023-05-31)

Fixes:

- fix: locales

### 8.2.24 (2023-05-26)

Fixes:

- fix: notifications
- fix: telegram

### 8.2.23 (2023-05-23)

Fixes:

- fix: components moved

### 8.2.22 (2023-05-21)

Fixes:

- fix: authentication import
- fix: translations

### 8.2.21 (2023-05-20)

Fixes:

- fix: notifications

### 8.2.20 (2023-05-20)

Fixes:

- fix: notifications

### 8.2.19 (2023-05-19)

Fixes:

- fix: notifications layout

### 8.2.18 (2023-05-19)

Fixes:

- fix: notifications layout

### 8.2.17 (2023-05-19)

Fixes:

- fix: translations

### 8.2.16 (2023-05-19)

Fixes:

- fix: app settings
- fix: translations

### 8.2.15 (2023-05-18)

Fixes:

- fix: notifications

### 8.2.14 (2023-05-15)

Fixes:

- fix: notifications api'

### 8.2.13 (2023-05-15)

Fixes:

- fix: notifications

### 8.2.12 (2023-05-14)

Fixes:

- fix: notifications

### 8.2.11 (2023-05-13)

Fixes:

- fix: translations

### 8.2.10 (2023-05-13)

Fixes:

- fix: development panel

### 8.2.9 (2023-05-13)

Fixes:

- fix: notifications
- fix: session store integrated to app

### 8.2.8 (2023-05-12)

Fixes:

- fix: fontawesome

### 8.2.7 (2023-05-12)

Fixes:

- fix: icon

### 8.2.6 (2023-05-12)

Fixes:

- fix: webpack compoent validator

### 8.2.5 (2023-05-12)

Fixes:

- fix: fontawesome

### 8.2.4 (2023-05-12)

Fixes:

- fix: app refactored

### 8.2.3 (2023-05-11)

Fixes:

- fix: amcharts theme
- fix: amchats
- fix: autoMask prop removed
- fix: darkmode button
- fix: theme

### 8.2.2 (2023-05-01)

Fixes:

- fix: api status active calls removed

### 8.2.1 (2023-04-30)

Fixes:

- fix: reload -> refresh
- fix: translation

### 8.2.0 (2023-04-30)

Features:

- feat: administration component
- feat: api-status
- feat: health

Fixes:

- fix: account templates renamed
- fix: amcharts theme
- fix: api admin namespace
- fix: api clear exceptions method added
- fix: api status
- fix: api status period
- fix: menu admin dialog
- fix: notifications
- fix: theme events
- fix: translation
- fix: translations

### 8.1.3 (2023-04-07)

Fixes:

- fix: tramslations

### 8.1.2 (2023-03-26)

Fixes:

- fix: stores renamed
- fix: theme store

### 8.1.1 (2023-03-26)

Fixes:

- fix: load theme

### 8.1.0 (2023-03-25)

Features:

- feat: store refactored

### 8.0.11 (2023-02-04)

Fixes:

- fix: webpack config options

### 8.0.10 (2023-01-29)

Fixes:

- fix: webpack components
- fix: webpack config options

### 8.0.9 (2023-01-27)

Fixes:

- fix: webpack config options

### 8.0.8 (2023-01-24)

Fixes:

- fix: git repo relocated

### 8.0.7 (2023-01-24)

Fixes:

- fix: git repo relocated

### 8.0.6 (2023-01-18)

Fixes:

- fix: webpack configs

### 8.0.5 (2023-01-18)

Fixes:

- fix: app module
- fix: dialog close
- fix: init viewport
- fix: mount cache
- fix: src location
- fix: webpack configs

### 8.0.4 (2023-01-07)

Fixes:

- fix: acl roles panel
- fix: create user roles

### 8.0.3 (2023-01-07)

Fixes:

- fix: webpack config refactored

### 8.0.2 (2022-12-23)

Fixes:

- fix: roles filter

### 8.0.1 (2022-12-22)

Fixes:

- fix: acl permissions load
- fix: app constants
- fix: root label
- fix: translations

### 8.0.0 (2022-12-21)

Breaking changes:

- feat!: app refactored

Features:

- feat: acl refactored
- feat: app components

Fixes:

- fix: vue link

Migration:

### 7.12.1 (2022-11-07)

Fixes:

- fix: notifications model
- fix: pdfjs update
- fix: telegram username api
- fix: translations

### 7.12.0 (2022-09-30)

Features:

- feat: app config
- feat: firebase auth
- feat: oauth

Fixes:

- fix: card error panel
- fix: card panel
- fix: cards panel
- fix: forms
- fix: translations
- fix: unmask on sugnup
- fix: webpack log

### 7.11.9 (2022-09-23)

Fixes:

- fix: account locale
- fix: password
- fix: revealable password
- fix: translations

### 7.11.8 (2022-09-20)

Fixes:

- fix: account avatar

### 7.11.7 (2022-09-19)

Fixes:

- fix: check authorization
- fix: user account
- fix: username is email

### 7.11.6 (2022-09-16)

Fixes:

- fix: translations

### 7.11.5 (2022-09-16)

Fixes:

- fix: translations

### 7.11.4 (2022-09-16)

Fixes:

- fix: translations

### 7.11.3 (2022-09-16)

Fixes:

- fix: users menu

### 7.11.2 (2022-09-16)

Fixes:

- fix: trusted user session

### 7.11.1 (2022-09-16)

Fixes:

- fix: trusted user session

### 7.11.0 (2022-09-13)

Features:

- feat: user locale

Fixes:

- fix: api account sessions

### 7.10.6 (2022-09-12)

Fixes:

- fix: user sessions

### 7.10.5 (2022-09-11)

Fixes:

- fix: roles text

### 7.10.4 (2022-09-11)

Fixes:

- fix: translations

### 7.10.3 (2022-09-11)

Fixes:

- fix: user sessions refactored
- fix: users roles filter
- fix: users sessions api

### 7.10.2 (2022-09-07)

Fixes:

- fix: sessions panel

### 7.10.1 (2022-09-06)

Fixes:

- fix: api key changed to token

### 7.10.0 (2022-09-06)

Features:

- feat: webpack preprocessor

Fixes:

- fix: firebase worker
- fix: pdf chunk
- fix: webpack config
- fix: webpack preprocessor

### 7.9.0 (2022-08-31)

Features:

- feat: oauth

Fixes:

- fix: password recovery

### 7.8.2 (2022-08-31)

Fixes:

- fix: translations

### 7.8.1 (2022-08-31)

Fixes:

- fix: users panel props

### 7.8.0 (2022-08-30)

Features:

- feat: sessions panel

Fixes:

- fix: api keys last activity sort
- fix: user last activity

### 7.7.2 (2022-08-30)

Fixes:

- fix: labelError function
- fix: translations

### 7.7.1 (2022-08-30)

Fixes:

- fix: alert icon size smaller

### 7.7.0 (2022-08-30)

Features:

- feat: webpack config refactored

Fixes:

- fix: app info
- fix: git status

### 7.6.10 (2022-08-29)

No notable changes since the previous release.

### 7.6.9 (2022-08-29)

Fixes:

- fix: aler icon
- fix: app signupEnabled option
- fix: session signupEnabled option

### 7.6.8 (2022-08-29)

Fixes:

- fix: round avatar

### 7.6.7 (2022-08-26)

Fixes:

- fix: account icon

### 7.6.6 (2022-08-25)

Fixes:

- fix: padding

### 7.6.5 (2022-08-25)

Fixes:

- fix: api methods

### 7.6.4 (2022-08-25)

Fixes:

- fix: alert max width

### 7.6.3 (2022-08-25)

Fixes:

- fix: alert max width
- fix: api keys
- fix: app title props
- fix: ctx properties
- fix: token renamed to key

### 7.6.2 (2022-08-24)

Fixes:

- fix: app env schema

### 7.6.1 (2022-08-24)

Fixes:

- fix: app env schema
- fix: dark mode env

### 7.6.0 (2022-08-23)

Features:

- feat: push notifications

Fixes:

- fix: account panel
- fix: dark mode button refactored
- fix: dark mode button renamed
- fix: firebase
- fix: locale button renamed
- fix: push notifications button
- fix: webpack config

### 7.5.16 (2022-08-20)

Fixes:

- fix: app signout mask

### 7.5.15 (2022-08-20)

Fixes:

- fix: route dispatcher

### 7.5.14 (2022-08-20)

Fixes:

- fix: typo

### 7.5.13 (2022-08-20)

Fixes:

- fix: app title props
- fix: pdfjs loader

### 7.5.12 (2022-08-17)

Fixes:

- fix: sorter

### 7.5.11 (2022-08-17)

Fixes:

- fix: acl roles layout

### 7.5.10 (2022-08-17)

Fixes:

- fix: acl get users

### 7.5.9 (2022-08-17)

Fixes:

- fix: acl user model

### 7.5.8 (2022-08-17)

Fixes:

- fix: acl refactored

### 7.5.7 (2022-08-17)

Fixes:

- fix: acl refactored

### 7.5.6 (2022-08-13)

Fixes:

- fix: account form
- fix: tokens panel

### 7.5.5 (2022-08-12)

Fixes:

- fix: users component

### 7.5.4 (2022-08-12)

Fixes:

- fix: translations

### 7.5.3 (2022-08-12)

Fixes:

- fix: ext format label removed

### 7.5.2 (2022-08-08)

Fixes:

- fix: store refactored

### 7.5.1 (2022-08-08)

Fixes:

- fix: acl
- fix: store refactored
- fix: toggle field revert

### 7.5.0 (2022-08-07)

Features:

- feat: permissions renamed to roles

Fixes:

- fix: admi toggle removed
- fix: admin toggle removed
- fix: frontend permissions renamed to roles
- fix: object-user renamed to acl
- fix: user auth

### 7.4.32 (2022-08-06)

Fixes:

- fix: typo

### 7.4.31 (2022-08-06)

Fixes:

- fix: api refactored
- fix: object user component refactored
- fix: object users list

### 7.4.30 (2022-08-03)

Fixes:

- fix: utils prompt

### 7.4.29 (2022-07-28)

Fixes:

- fix: package imports removed

### 7.4.28 (2022-07-28)

Fixes:

- fix: lint

### 7.4.27 (2022-07-24)

Fixes:

- fix: alert prevent default action on esc
- fix: auto signout

### 7.4.26 (2022-07-02)

Fixes:

- fix: locale formatters

### 7.4.25 (2022-06-21)

Fixes:

- fix: floating locale button
- fix: theme registry refactored

### 7.4.24 (2022-06-20)

Fixes:

- fix: auth form
- fix: locale nutton menu

### 7.4.23 (2022-06-20)

Fixes:

- fix: locale button

### 7.4.22 (2022-06-20)

Fixes:

- fix: fa chunk

### 7.4.21 (2022-06-20)

Fixes:

- fix: fa chunk

### 7.4.20 (2022-06-20)

Fixes:

- fix: fa chunk

### 7.4.19 (2022-06-19)

Fixes:

- fix: locale refactored

### 7.4.18 (2022-06-19)

Fixes:

- fix: fa loader

### 7.4.17 (2022-06-19)

Fixes:

- fix: fa loader

### 7.4.16 (2022-06-19)

Fixes:

- fix: locale chunk name

### 7.4.15 (2022-06-19)

Fixes:

- fix: webpack chunks

### 7.4.14 (2022-06-18)

Fixes:

- fix: alert dialog refactored
- fix: api token create dialog
- fix: configmation dialog redesigned
- fix: create user dialog
- fix: dialogs focus
- fix: token permissions dialog

### 7.4.13 (2022-06-17)

Fixes:

- fix: create user form

### 7.4.12 (2022-06-15)

Fixes:

- fix: confirm dialog localization

### 7.4.11 (2022-06-15)

Fixes:

- fix: account form
- fix: date format
- fix: locales
- fix: profile renamed to account
- fix: props
- fix: translations

### 7.4.10 (2022-06-13)

Fixes:

- fix: linted
- fix: translations

### 7.4.9 (2022-06-09)

Fixes:

- fix: electron updated removed
- fix: locales

### 7.4.8 (2022-06-06)

Fixes:

- fix: locale domains
- fix: translation

### 7.4.7 (2022-06-06)

Fixes:

- fix: dark mode button
- fix: locale

### 7.4.6 (2022-06-05)

Fixes:

- fix: locale

### 7.4.5 (2022-06-05)

Fixes:

- fix: locale

### 7.4.4 (2022-06-05)

Fixes:

- fix: po template

### 7.4.3 (2022-06-04)

Fixes:

- fix: translations

### 7.4.2 (2022-06-04)

Fixes:

- fix: menu locale button auto hide
- fix: translations

### 7.4.1 (2022-06-03)

Fixes:

- fix: menu locale button
- fix: translations

### 7.4.0 (2022-06-03)

Features:

- feat: localization

### 7.3.8 (2022-05-19)

Fixes:

- fix: app title component renamed

### 7.3.7 (2022-05-18)

Fixes:

- fix: reserved names
- fix: viewport template layout

### 7.3.6 (2022-05-13)

Fixes:

- fix: google maps api lang

### 7.3.5 (2022-05-10)

Fixes:

- fix: app env validation schema

### 7.3.4 (2022-05-02)

Fixes:

- fix: amcharts5 import

### 7.3.3 (2022-04-25)

Fixes:

- fix: amcharts data event removed

### 7.3.2 (2022-04-24)

Fixes:

- fix: amcharts4 removed
- fix: amcharts5 migration

### 7.3.1 (2022-04-20)

Fixes:

- fix: amcharts5

### 7.3.0 (2022-04-19)

Features:

- feat: amcharts5

Fixes:

- fix: am4charts component renamed
- fix: amcharts4
- fix: amcharts5

### 7.2.0 (2022-04-10)

Features:

- feat: amcharts 5
- feat: titlebar props

### 7.1.4 (2022-03-05)

Fixes:

- fix: autoLoadOnFilter removed

### 7.1.3 (2022-02-21)

Fixes:

- fix: bell icon

### 7.1.2 (2022-02-21)

Fixes:

- fix: metadata update
- fix: solid font awesome

### 7.1.1 (2022-02-12)

Fixes:

- fix: webpack config

### 7.1.0 (2022-02-11)

Features:

- feat: app env schema validator

### 7.0.0 (2022-02-09)

No notable changes since the previous release.

Migration:

### 7.0.0-alpha.0 (2022-02-09)

Breaking changes:

- feat!: font awesome 6

Migration:

### 6.7.4 (2022-02-05)

Fixes:

- fix: authentication

### 6.7.3 (2022-02-01)

Fixes:

- fix: api call log

### 6.7.2 (2022-01-30)

Fixes:

- fix: app signin

### 6.7.1 (2022-01-25)

Fixes:

- fix: api events

### 6.7.0 (2022-01-07)

Features:

- feat: ext-charts loader

Fixes:

- fix: froala renamed to froala-editor
- fix: imports

### 6.6.8 (2022-01-05)

Fixes:

- fix: typo in method name
- fix: users roles combo load

### 6.6.7 (2021-12-28)

Fixes:

- fix: amcharts loader
- fix: ext-charts
- fix: pdfjs loader
- fix: webpack chunks

### 6.6.6 (2021-12-25)

Fixes:

- fix: froala

### 6.6.5 (2021-12-24)

Fixes:

- fix: froala update

### 6.6.4 (2021-11-21)

Fixes:

- fix: viewport defer rendering disabled

### 6.6.3 (2021-11-14)

No notable changes since the previous release.

### 6.6.2 (2021-11-14)

Fixes:

- fix: ext package published

### 6.6.1 (2021-11-14)

Fixes:

- fix: api token refactored

### 6.6.0 (2021-11-13)

Features:

- feat: autopaging

Fixes:

- fix: api methods renamed
- fix: api tokens reader
- fix: object users combo filter like operator

### 6.5.0 (2021-11-08)

Features:

- feat: object users

### 6.4.2 (2021-11-02)

Fixes:

- fix: profile forms

### 6.4.1 (2021-11-02)

Fixes:

- fix: notifications animation

### 6.4.0 (2021-11-02)

Features:

- feat: new imports shortcuts
- feat: profile ui

### 6.3.1 (2021-11-01)

Fixes:

- fix: notifications buttons

### 6.3.0 (2021-11-01)

Features:

- feat: notifications settings
- feat: telegram_name renamed to telegram_username

### 6.2.4 (2021-10-27)

Fixes:

- fix: store install

### 6.2.3 (2021-10-24)

Fixes:

- fix: dialog defaults

### 6.2.2 (2021-10-18)

Fixes:

- fix: notifications eye icon

### 6.2.1 (2021-10-17)

Fixes:

- fix: notifications align

### 6.2.0 (2021-10-17)

Features:

- feat: read / unread notifications

### 6.1.0 (2021-10-15)

Features:

- feat: improved notifications
- feat: notification click
- feat: notifications refactored

### 6.0.3 (2021-10-13)

Fixes:

- fix: aliases
- fix: webpack aliases

### 6.0.2 (2021-10-11)

Fixes:

- fix: firease removed

### 6.0.1 (2021-10-07)

Fixes:

- fix: babel entry point removed

### 6.0.0 (2021-10-06)

No notable changes since the previous release.

Migration:

### 6.0.0-alpha.3 (2021-10-06)

No notable changes since the previous release.

Migration:

### 6.0.0-alpha.2 (2021-10-05)

Breaking changes:

- feat!: strict camel case

Fixes:

- fix: strict camel case

Migration:

### 6.0.0-alpha.1 (2021-10-04)

Breaking changes:

- feat!: strict camel case

Migration:

### 6.0.0-alpha.0 (2021-10-04)

Breaking changes:

- feat!: strict camel case

Migration:

### 5.1.1 (2021-09-30)

Fixes:

- fix: deps

### 5.1.0 (2021-09-30)

Features:

- feat: webpack migration

Fixes:

- fix: vue config ext settings moved to the vue ext

### 5.0.0 (2021-09-24)

Fixes:

- fix: meta property

Migration:

- Result meta property.

### 5.0.0-alpha.0 (2021-09-24)

Breaking changes:

- feat!: result meta property

Migration:

- Result meta property.

### 4.5.1 (2021-09-22)

Fixes:

- fix: boolean props

### 4.5.0 (2021-09-21)

Features:

- feat: notifications unread api

Fixes:

- fix: extjs boolean attrs binding

### 4.4.0 (2021-09-19)

Features:

- feat: api profile delete sessions
- feat: notifications

### 4.3.1 (2021-09-17)

Fixes:

- fix: notifications on be default
- fix: store init

### 4.3.0 (2021-09-17)

Features:

- feat: drop user sessions

Fixes:

- fix: viewport init

### 4.2.0 (2021-09-17)

Features:

- feat: auto signout dialog

Fixes:

- fix: app init failure dialog emits close event
- fix: close menu on signout

### 4.1.0 (2021-09-13)

Features:

- feat: auth form updated
- feat: menu changePassword
- feat: notifications panel
- feat: reload on auth change
- feat: titlebar component

Fixes:

- fix: mount noCache option renamed to cache
- fix: mount viewport to the Ext.Viewport

### 4.0.2 (2021-09-11)

Fixes:

- fix: deps

### 4.0.1 (2021-09-11)

Fixes:

- fix: deps

### 4.0.0 (2021-09-11)

Breaking changes:

- feat!: :ext-resources alias replaced with #ext
- refactor!: app

Migration:

- Replace `:softvisio` with `#vue`.
- Replace `:ext` with `#ext`.
- Replace `:ewc` with `#ewc`.
- Replace `:ext-resources` with `#ext`.
- Replace `:ewc-resources` with `#ewc`.
- Add `#vue` import to the `package.json`.
- Update `main.js`.
- Update `vue.config.js` and `babel.config.js`.
- Replace `noCache` option in the `$mount` call with the `cache`.
- Update app title to the new `title/titlebar component`.
- Update npm scripts in the `package.json`.
- Update boolean attributes binding. For static attributes use `:hidden="true"`.
- Remove `VUE_APP_PUSH_TOPIC` from config.

### 4.0.0-alpha.1 (2021-09-11)

Breaking changes:

- feat!: :softvisio alias replaced with #vue

### 4.0.0-alpha.0 (2021-09-11)

Breaking changes:

- feat!: :softvisio alias replaced with #softvisio
- feat!: webpack : aliases renamed to #

Features:

- feat: configs exports added

### 3.3.1 (2021-09-11)

Fixes:

- fix: package imports

### 3.3.0 (2021-09-09)

Features:

- feat: babel.config.cjs

### 3.2.0 (2021-09-06)

Features:

- feat: menu sheep profile property

### 3.1.0 (2021-09-05)

Features:

- feat: createApp global properties

Fixes:

- fix: pdfjs imports

### 3.0.0 (2021-09-04)

No significant changes since the previous release

### 3.0.0-rc.11 (2021-08-01)

Changed:

- viewport auth refactored

### 3.0.0-rc.10 (2021-07-31)

Changed:

- profile ui updated

### 3.0.0-rc.9 (2021-07-31)

Changed:

- charts themes mapping added

### 3.0.0-rc.8 (2021-07-30)

Changed:

- typo fixed

### 3.0.0-rc.7 (2021-07-30)

Changed:

- change password moved to profile

### 3.0.0-rc.6 (2021-07-30)

Changed:

- theme registry refactored

### 3.0.0-rc.5 (2021-07-30)

Changed:

- charts DownloadServerUrl disabled
- extjs components renamed to cjs
- charts override as cjs

### 3.0.0-rc.4 (2021-07-30)

Changed:

- theme registry updated
- charts component added

### 3.0.0-rc.3 (2021-07-29)

Changed:

- charts registry hooks fixed

### 3.0.0-rc.2 (2021-07-29)

Changed:

- charts registry added

### 3.0.0-rc.1 (2021-07-29)

Changed:

- :ext-charts alias updated

### 3.0.0-rc.0 (2021-07-29)

Changed:

- release candidate

### 3.0.0-beta.16 (2021-07-29)

Changed:

- :ext-charts alias added

### 3.0.0-beta.15 (2021-07-22)

Changed:

- docs added

### 3.0.0-beta.14 (2021-07-21)

Changed:

- env.getBoolValue removed

### 3.0.0-beta.13 (2021-07-07)

Changed:

- app settings feature removed

### 3.0.0-beta.12 (2021-06-18)

Changed:

- vue.$app events;

### 3.0.0-beta.11 (2021-06-17)

Changed:

- result .reason renamed to .statusText;
- moved to github;
- deps updated;
- froala v4;

Removed:

- lint config removed;

Fixed:

- minor code improvements;
- api classes return result parser updated;

### 3.0.0-beta.10 (2021-05-29)

Changed:

- peer deps updated;

### 3.0.0-beta.9 (2021-05-23)

Changed:

- typo;

### 3.0.0-beta.8 (2021-05-22)

Changed:

- api client signout event added;

### 3.0.0-beta.7 (2021-05-22)

Changed:

- session watch for server-side sigout;

### 3.0.0-beta.6 (2021-05-22)

Changed:

- froala patch;
- lint script removed;

### 3.0.0-beta.5 (2021-05-13)

Changed:

- env mode accessors added;
- utls/env moved to env;

### 3.0.0-beta.4 (2021-05-11)

Changed:

- :ext-resources alias restored;

### 3.0.0-beta.3 (2021-05-11)

Changed:

- :ext-resources alias removed;

### 3.0.0-beta.2 (2021-05-11)

Changed:

- imports updated;

### 3.0.0-beta.1 (2021-05-11)

Changed:

- deps updated;

### 3.0.0-beta.0 (2021-05-09)

Changed:

- imports updated;

### 3.0.0-alpha.4 (2021-05-02)

Changed:

- deps updated;
- duplicated setMultiColumnSort removed;
- ext grid attrs fixed;

### 3.0.0-alpha.3 (2021-04-28)

Changed:

- webpack aliases updated;

### 3.0.0-alpha.2 (2021-04-28)

Changed:

- require replaced with import;

### 3.0.0-alpha.1 (2021-04-28)

Changed:

- ext aliases updated;

### 3.0.0-alpha.0 (2021-04-28)

Changed:

- ported to webpack 5;
- store index updated;

### 2.3.3 (2021-04-16)

Changed:

- ported to modules;

### 2.3.2 (2021-04-06)

Changed:

- settings deferRender false;

### 2.3.1 (2021-04-04)

Changed:

- tab views titles updated;

### 2.3.0 (2021-04-04)

Changed:

- props boolean updated to strings true / false;

### 2.2.3 (2021-04-04)

Changed:

- vertical tab props added;

### 2.2.2 (2021-04-02)

Changed:

- settings updated;

### 2.2.1 (2021-04-01)

Changed:

- menu slots added;

### 2.2.0 (2021-04-01)

Changed:

- user profile tab panel;

### 2.1.0 (2021-04-01)

Changed:

- app settings dialog updated;

### 2.0.2 (2021-03-25)

Changed:

- linted;

### 2.0.1 (2021-03-14)

Changed:

- getEnvBool -> env.getBool;

### 2.0.0 (2021-03-03)

Changed:

- deps updated;

### 2.0.0-rc.1 (2021-03-02)

Changed:

- runtime vue compiler options disabled;

### 2.0.0-rc.0 (2021-03-01)

Changed:

- froala fix;

### 2.0.0-beta.16 (2021-02-22)

Changed:

- smtp settings updated;

### 2.0.0-beta.15 (2021-02-22)

Changed:

- smtp hostname;

### 2.0.0-beta.14 (2021-02-21)

Changed:

- froala;

### 2.0.0-beta.13 (2021-02-20)

Changed:

- froala editor;

### 2.0.0-beta.12 (2021-02-18)

Changed:

- use defineAsyncComponent;
- app init refactored;
- dialogs updated;
- workaround for issue with floated dialogs;
- mount main views to viewport by default;

### 2.0.0-beta.11 (2021-02-16)

Changed:

- mount plugin refactored;

### 2.0.0-beta.10 (2021-02-15)

Changed:

- mount plugin refactored;
- addVue method removed;

### 2.0.0-beta.9 (2021-02-13)

Changed:

- mount plugin refactored;
- vuex store init process refactored;

### 2.0.0-beta.8 (2021-02-13)

Changed:

- vuex store init process refactored;

### 2.0.0-beta.7 (2021-02-13)

Changed:

- vuex store init process refactored;

### 2.0.0-beta.6 (2021-02-13)

Changed:

- vue3 plugins;

### 2.0.0-beta.5 (2021-02-12)

Changed:

- utils resolution updated;

### 2.0.0-beta.4 (2021-02-12)

Changed:

- util renamed to utils;

### 2.0.0-beta.3 (2021-02-11)

Changed:

- migrated to vue v3;

### 2.0.0-beta.2 (2021-02-11)

Changed:

- migrated to vue v3;
- deps updated;

### 2.0.0-beta.1 (2021-02-09)

Changed:

- use getEnvBool function;

### 2.0.0-beta.0 (2021-02-09)

Changed:

- softvisio/vue update to v2;

### 1.1.0 (2021-02-01)

- settings dialog props added

### 1.0.3 (2021-01-31)

- package-lock disabled

### 1.0.2 (2021-01-31)

- deps updated

### 1.0.1 (2021-01-31)

- deps updated

### 1.0.0 (2021-01-31)

- deps updated

### 0.48.2 (2021-01-27)

- deps updated

### 0.48.1 (2021-01-27)

- deps updated

### 0.48.0 (2021-01-26)

- migrated to node v15

### 0.47.2 (2021-01-25)

- menu avatar align removed

### 0.47.1 (2021-01-22)

- linted

### 0.47.0 (2021-01-21)

- system theme integrated

### 0.46.0 (2021-01-06)

- api token align center

### 0.45.0 (2021-01-05)

- user model fields updated

### 0.44.0 (2021-01-02)

- token permissions

### 0.43.0 (2020-12-24)

- app permissions

### 0.42.0 (2020-12-19)

- default stores refactored

### 0.41.0 (2020-12-17)

- default stores refactored

### 0.40.0 (2020-12-14)

- main store updated

### 0.39.0 (2020-12-13)

- export default from reverted
- re-export store

### 0.38.0 (2020-12-12)

- vuew store refactored

### 0.37.0 (2020-12-04)

- menu sheet refactored

### 0.36.0 (2020-12-01)

- ext store refactored

### 0.35.0 (2020-11-30)

- vuex store refactored

### 0.34.0 (2020-11-29)

- settings panel
- theme store refactored
- profile panel

### 0.33.0 (2020-11-27)

- .$ext property renamed to .ext
- code cleanup

### 0.32.0 (2020-11-27)

- profile component

### 0.31.0 (2020-11-25)

- components moved

### 0.30.0 (2020-11-23)

- api call log

### 0.29.1 (2020-11-16)

- linted

### 0.29.0 (2020-11-09)

- qtips enabled

### 0.28.2 (2020-11-08)

- gmaps loader typo fixed

### 0.28.1 (2020-10-23)

- trash icon changed

### 0.28.0 (2020-10-23)

- google maps loaded

### 0.27.1 (2020-10-22)

- npm 7 reverted to 6
- deps updated

### 0.27.0 (2020-10-15)

- webpack aliases from ext resources created

### 0.26.3 (2020-10-15)

- linted

### 0.26.2 (2020-09-19)

- css linted

### 0.26.1 (2020-09-18)

- pdfjs import updated

### 0.26.0 (2020-09-11)

- conditional store modules config

### 0.25.1 (2020-09-05)

- settings smtp tooltip updated

### 0.25.0 (2020-08-28)

- settings dialog default size updated

### 0.24.1 (2020-08-19)

- menu sheet props

### 0.24.0 (2020-08-19)

- menu sheet props

### 0.23.0 (2020-08-19)

- users store

### 0.22.0 (2020-08-19)

- api tokens

### 0.21.0 (2020-08-19)

- loader.gif moved to assets

### 0.20.1 (2020-08-07)

- .eslintrc.yaml removed

### 0.20.0 (2020-08-06)

- electron updates

### 0.19.2 (2020-08-03)

- npm-shrinkwrap.json version updated

### 0.19.1 (2020-08-03)

- shrinkwrap added

### 0.19.0 (2020-07-30)

- session store action changePassword renamed to setPassword

### 0.18.2 (2020-07-24)

- npm git links changed to git+https

### 0.18.1 (2020-07-22)

- reset password form adopted for mobile

### 0.18.0 (2020-07-22)

- settings smtp from field added

### 0.17.0 (2020-07-21)

- session signin statuses added

### 0.16.2 (2020-07-21)

- double pdf rendering bug fixed

### 0.16.1 (2020-07-18)

- require syntax fixed

### 0.16.0 (2020-07-17)

- userName -> username

### 0.15.5 (2020-07-17)

- softvisio-ext.git#master -> #latest

### 0.15.4 (2020-07-17)

- lint patterns updated

### 0.15.3 (2020-07-16)

- user profile disabled in menu

### 0.15.2 (2020-07-12)

- changelog format updated

### 0.15.1 (2020-07-12)

- .eslintrc.yaml updated

### 0.15.0 (2020-07-10)

- lint config added to package.json
