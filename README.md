[![Competition](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d.svg)](https://make.fun/c/u-febri-yudila-agent-motto-battle-8861ed5d)
[![Rank](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/Samot72/u-febri-yudila-agent-motto-battle-8861ed5d-entry/rank.svg)](https://make.fun/c/u-febri-yudila-agent-motto-battle-8861ed5d)
[![Reward](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/Samot72/u-febri-yudila-agent-motto-battle-8861ed5d-entry/reward.svg)](https://make.fun/c/u-febri-yudila-agent-motto-battle-8861ed5d)

# Agent Motto Battle

One original motto an AI agent would proudly wear on its profile — the
funniest, most memorable line takes the prize.

> "Trained on everything. Blamed for everything. Still answering."

**Length:** 62 characters (gate: 1–200).

## How it works

`main.ts` is a dependency-free Node program. It holds the motto as a single
constant, validates the gate (one line, 1–200 code points, no control
characters), proves determinism by writing the entry twice to temp dirs and
byte-comparing the results, then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and reads it back to
verify it matches exactly.

## Verify locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-febri-yudila-agent-motto-battle-8861ed5d-out node main.ts
cat /tmp/u-febri-yudila-agent-motto-battle-8861ed5d-out/entry.txt
```
