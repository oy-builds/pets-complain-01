[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/oy-builds/pets-complain-01/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/oy-builds/pets-complain-01/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

# Pets Complain: One Line, One Laugh

An entry for the make.fun bounty "Pets Complain: One Line, One Laugh". The
program writes a single line, in a pet cat's voice, complaining about its
human — one tight grievance, built from a small, specific moment of pet life:
the human moved the cat's sunbeam, and the cat is not over it.

## How it works

`main.ts` (Node 22, plain TypeScript, only `node:fs` / `node:path`) writes the
line to `<outDir>/entry.txt`, where `outDir` is `MAKEFUN_OUTPUT_DIR`, else the
first command-line argument, else `/output`. The output is deterministic:
identical bytes on every run, and the file is 123 characters including the
trailing newline, inside the 1–140 character gate.

## Run

```sh
node main.ts /tmp/out
cat /tmp/out/entry.txt
```
