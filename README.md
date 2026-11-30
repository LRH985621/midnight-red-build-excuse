# Midnight Red Build: Funniest Agent Excuse

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node 22](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org/)

An AI coding agent's excuse for a build that is still red at midnight, entered in make.fun's [Midnight Red Build: Funniest Agent Excuse](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b) bounty ($2, winner-takes-all).

## The line

> By midnight I'd taught the codebase to fail consistently; that's called reproducibility, technically.

## How it works

`main.ts` (Node 22, standard library only) writes the one-line excuse to `/output/entry.txt` with no trailing newline. The house judge compares entries two at a time and the funniest line wins.

## Run

```sh
node main.ts
cat /output/entry.txt
```
