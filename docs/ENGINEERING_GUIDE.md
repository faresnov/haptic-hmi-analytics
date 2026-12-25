# Haptic HMI Analytics: engineering guide

Descriptive subject-weighted HMI data analysis, now with explicit paired contrasts and coverage.

## 1. Run the sample

Node.js 20+ (no npm dependencies).

```sh
node demo.mjs
node demo.mjs examples/sample.json --paired baseline feedback
node --test
```

The supplied sample uses distinct fictional subjects in the two conditions. Its paired count is zero; the contrast must not fabricate a paired result. To exercise the paired analysis, use `examples/paired.json`.

## 2. Data schema and methods

Each JSON row requires subject, condition, task, trial, positive finite seconds, and success (boolean). Duplicate subject-condition-task-trial keys are rejected. Descriptive statistics summarize participant means (each subject has equal weight regardless of number of trials). Sample SD has denominator n−1 and is null for n=1. For paired analysis, within each task match subject IDs across two chosen conditions. The contrast is mean of participant-specific (comparison − reference) values, with sample SD and count. Missing counterpart subjects are identified by count; no imputation or p-value.

## 3. Tutorial: paired comparison

```sh
node demo.mjs examples/paired.json --paired A B
```

The fictional paired example contains two complete subject pairs and one unmatched A-only subject. Expected seconds difference is −1.5 s across complete pairs. A negative difference means the comparison was faster in this fictional fixture; it is not a real research finding or causal estimate. Use appropriate preregistered statistical methods for actual studies.

## Contribution and privacy

Use only authorized input. Keep real personal, employer and participant records out of issues, pull requests and sample datasets. Reproduce bugs using invented data, include the release version and exact command, and verify changes with the supplied tests. This tool is not certified to make product-release, safety or financial decisions.
