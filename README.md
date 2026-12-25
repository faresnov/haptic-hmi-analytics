# Haptic Hmi Analytics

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
