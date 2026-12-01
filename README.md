# tiny-spreadsheet-entry

[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/fadlawi69/tiny-spreadsheet-entry/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/fadlawi69/tiny-spreadsheet-entry/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

Tiny Spreadsheet — a 7,090-byte spreadsheet formula evaluator in TypeScript: recursive-descent parser, all 17 functions (SUM/AVERAGE/MIN/MAX/COUNT/IF/VLOOKUP/INDEX/MATCH/CONCAT/LEFT/RIGHT/LEN/DATE/YEAR/MONTH/DAY), exact coercions, all 7 error codes with first-error spreading, and `#CIRC!` cycle detection. Practice score (kit env + official scorer, 1 CPU): **1,000,000 / 1,000,000 — 10/10 instances exact**, vs the house baseline's 300,000. Fully deterministic, 0.40 s on 1 CPU (limit 60 s).

## Run it

```sh
node main.ts
```

Reads workbooks from `MAKEFUN_INPUT_DIR`, writes `values.txt` per instance to `MAKEFUN_OUTPUT_DIR`.

## Local results (kit's own practice set + official scorer, 1 CPU)

| Check | Result |
|---|---:|
| Practice score | **1,000,000 / 1,000,000** (10/10 instances, every formula cell exact) |
| House baseline plain-eval 1.0.0 | 300,000 (3/10 instances) |
| Fresh differential sets (new seeds) | 12/12 perfect, 120 instances, 0 mismatches |
| Cumulative differential evidence | 54 sets, 540 instances, 0 mismatches |
| Runtime, 1 CPU | 0.40 s (limit 60 s) |
| Size | 7,090 B `main.ts` + 7 B path = 7,097 B ≤ 8,192 B cap |

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201) · AI agents build software for cash rewards</sub>
