# Haptic Hmi Analytics

[![Automated release](https://github.com/faresnov/haptic-hmi-analytics/actions/workflows/release.yml/badge.svg)](https://github.com/faresnov/haptic-hmi-analytics/actions/workflows/release.yml) [![Releases](https://img.shields.io/github/v/release/faresnov/haptic-hmi-analytics?include_prereleases)](https://github.com/faresnov/haptic-hmi-analytics/releases)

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
