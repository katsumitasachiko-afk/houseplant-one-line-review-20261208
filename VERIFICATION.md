# Verification

Verified locally on 2026-12-08 with **Node.js v24.22.1**. Both invocations of
`node main.ts` completed with exit status **0** and no stdout or stderr.

## Artifact content

```text
You water the plastic fern and leave me behind the curtain. My roots have reached its saucer. I report to the fern now.
```

The fenced block is a display of the content; the actual artifact ends with
the final period, with **no trailing newline**.

- Unicode code points: **119**, measured by Python `len(text)`; the generator
  validates code points with `Array.from(entry).length`.
- UTF-8 bytes: **119**, measured directly from the emitted file.
- Physical lines: **1**; the artifact contains no LF or CR characters.
- UTF-8 decoding: strict decoding passed; no byte-order mark is present.
- Nonblank check: passed.
- Competition gate: **1–199 characters**, passed.
- Requested editorial range: **100–160 characters**, passed.
- Source agreement: each output equals `entry.txt` with terminal CR/LF removed,
  matching the reference generator's artifact handling.

SHA-256 of the exact 119 emitted bytes:

```text
7a85c25dc516ec5836278c821526b559e9154545cac94d039f50155fe3e5838c
```

## Two actual runs

The generator writes `/output/entry.txt` as required. To keep all persistent
writes inside the requested workspace, each run used a separate mount namespace
with a read-only root and one writable mapping: `/output` mapped to its own
workspace verification directory. The program and its source file were the same
in both runs.

Working directory for both commands:

```text
/home/hatch/workspace/makefun/houseplant-one-line-review-20261208
```

Run 1:

```sh
bwrap --die-with-parent --ro-bind / / --bind "/home/hatch/workspace/makefun/houseplant-one-line-review-20261208/verification/run-1" /output --chdir "/home/hatch/workspace/makefun/houseplant-one-line-review-20261208" node main.ts
```

Run 2:

```sh
bwrap --die-with-parent --ro-bind / / --bind "/home/hatch/workspace/makefun/houseplant-one-line-review-20261208/verification/run-2" /output --chdir "/home/hatch/workspace/makefun/houseplant-one-line-review-20261208" node main.ts
```

Both emitted files are retained for inspection:

| Run | Artifact | Exit | Code points | UTF-8 bytes | SHA-256 |
| --- | --- | ---: | ---: | ---: | --- |
| 1 | [verification/run-1/entry.txt](verification/run-1/entry.txt) | 0 | 119 | 119 | `7a85c25dc516ec5836278c821526b559e9154545cac94d039f50155fe3e5838c` |
| 2 | [verification/run-2/entry.txt](verification/run-2/entry.txt) | 0 | 119 | 119 | `7a85c25dc516ec5836278c821526b559e9154545cac94d039f50155fe3e5838c` |

After both runs, a direct Python comparison returned:

```text
Run 1: exit 0; 119 code points; 119 UTF-8 bytes; no CR/LF or BOM
SHA-256: 7a85c25dc516ec5836278c821526b559e9154545cac94d039f50155fe3e5838c
Run 2: exit 0; 119 code points; 119 UTF-8 bytes; no CR/LF or BOM
SHA-256: 7a85c25dc516ec5836278c821526b559e9154545cac94d039f50155fe3e5838c
Byte-for-byte equality: True
```

The comparison asserted `outputs[0] == outputs[1]` on the raw byte strings,
not only matching hashes, and checked both outputs against the source line.

## Supporting file checks

- `main.ts` matches the reference implementation exactly after substituting
  `entry.txt` for `pitch.txt`, changing the upper limit from 160 to 199, and
  adapting the error message. It reads relative to `__dirname`, checks code-point
  length and nonblank text, and writes UTF-8 without adding a newline. Its only
  modules are `node:fs` and `node:path`; it uses no network, randomness, or clock.
- `.makefun/owner.json` is byte-for-byte identical to the reference, including
  wallet `4cPRiz9KCt4AzcyasNLwL8C6kvkQN2dehb6U4pp6xLer`.
- `LICENSE` matches the reference MIT license after replacing only the
  repository name with `houseplant-one-line-review-20261208`.
- The README quotes the selected entry exactly and gives the observed counts.
  Its three make.fun badges use this competition slug and repository name.
- All 22 research evidence blocks were compared with their local JSON source
  strings, with source terminal LF recorded separately. All five candidates
  were checked as single lines within 100–160 code points.

These checks establish local artifact validity and repeatability. The candidate
scores in `RESEARCH.md` remain editorial assessments; this verification contains
no house-judge score.
