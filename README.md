# Haptic HMI Analytics

**Reproducible haptic HMI research analysis.** Independent tools for task outcomes, paired observations and synthetic experimental data.

[![Automated release](https://github.com/faresnov/haptic-hmi-analytics/actions/workflows/release.yml/badge.svg)](https://github.com/faresnov/haptic-hmi-analytics/actions/workflows/release.yml) [![Releases](https://img.shields.io/github/v/release/faresnov/haptic-hmi-analytics?include_prereleases)](https://github.com/faresnov/haptic-hmi-analytics/releases)

## Start here

[Product overview and worked example](https://faresnov.com/software/haptic-hmi-analytics) · [Versioned release v0.2.0](https://github.com/faresnov/haptic-hmi-analytics/releases/tag/v0.2.0) · [Technical guide](docs/ENGINEERING_GUIDE.md)

**Documented fictional example:** Complete fictional pairs: **2** · Unmatched A-only subject: **1** · Mean B minus A time: **−1.5 s**.

The supplied paired fixture has a negative time contrast, meaning B was faster in this synthetic example only. No causal or real haptic-device conclusion follows.

Compare experiment conditions using per-subject aggregation before group summaries. Reports descriptive statistics of performance and task duration, without inferring statistical significance.

An independently written, MIT-licensed portfolio project by [Fares Al-Shubeilat](https://faresnov.com). This repository contains only original code and synthetic examples; no employer or research participant records.

## Quick start

Node.js 20+; no package installation required.

```sh
node demo.mjs
node --test
```

The demo reads the supplied synthetic example. Adapt the exported functions to your own authorized data. This is an educational analysis tool, not a certified inspection, validation or release system.

## Input

JSON records: `subject`, `condition`, `task`, `trial`, `seconds` (positive), `success` (boolean). Group results weight each subject equally. Standard deviation is the sample SD across subject means; it is null for one subject. No claims about actual haptic device efficacy are made.

## License

MIT. Contributions and issue reports welcome.

## Versioned release & technical guide

- [Download source releases](https://github.com/faresnov/haptic-hmi-analytics/releases)
- [Engineering tutorial and input/output reference](docs/ENGINEERING_GUIDE.md)
- [Changelog](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md)

Current source version: **v0.2.0**.

## Explore related projects

- [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) — Local-first engineering analytics
- [Battery Test Insights](https://github.com/faresnov/battery-test-insights) — Time-series investigation

[All ten software projects and worked examples](https://faresnov.com/engineering#catalog) · [Report an issue](https://github.com/faresnov/haptic-hmi-analytics/issues) · [Contribution guide](CONTRIBUTING.md). Please use only fictional reproductions when filing issues.

## Faresnov Engineering ecosystem

Part of [Faresnov Engineering](https://faresnov.com/engineering). Reproducible HMI measurements remain a research-specific workflow; [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) is the independent manufacturing analytics flagship. See the [software hub](https://faresnov.com/engineering) for related tools and documentation.

## Cite this software

Al-Shubeilat, F. (2026). *Haptic HMI Analytics* (v0.2.0) [Computer software]. [Versioned source release](https://github.com/faresnov/haptic-hmi-analytics/releases/tag/v0.2.0). Use [CITATION.cff](CITATION.cff) and [ORCID 0009-0005-3147-0691](https://orcid.org/0009-0005-3147-0691) to identify the author and exact version. No DOI is asserted for this release.
