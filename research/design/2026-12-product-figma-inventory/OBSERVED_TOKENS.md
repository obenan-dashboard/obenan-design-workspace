# Observed tokens across the product Figma files

- Date: 2026-12-11
- Run state: `OBSERVED_EVIDENCE / NOT_DESIGN_APPROVAL`
- Run README: [README.md](README.md)
- Generated from: `inventory/*.styles.json` (one file per Figma file)

## Evidence freshness

- Observed through: `2026-12-11`
- Source revision: `Figma files ExtibQ2Swr89k1Wh13gKM7, uhgpvEa6S1GHJDVdZLIPC5, H3KZZ7qkFhFQLcCxBGtw1j, 377qtnKhMwwDn41NxGz8mA, zXNtlYotBEYKpqCJG1isn1, 0PRWwSXWoOaL2GKFxrx5U6 as read on 2026-12-11`
- Re-verify on or before: `2027-03-11`

These are the captured styles and variables, plus raw values used without a
style. **Coverage limit:** 89 of 90 variables have no captured mode values
([Onboarding](inventory/onboarding-dec-2025.md#file-level-styles-and-variables)).
The remaining variable is an alias. Missing captures do not establish that
the source values are empty. Under the token contract a value that exists only in a
Figma flow file is a candidate, never a token. Product tokens are decided through the open decisions
listed at the end of this file.

## Findings

- Figma greys are black at reduced opacity (Dark gray is black at 60%, Gray at 40%, Light gray at 24%, Very light gray at 10%, Platinum gray at 6%, Faint gray at 3%). The live dashboard renders solid greys such as #757575, #666666, and #6B7280 instead. See [LIVE_COMPARISON.md](LIVE_COMPARISON.md).
- The only blues defined as paint styles in the V1 file are Ocean blue #598AFF and Aero blue #00BDEA. The live links and buttons use #4470DC and #3B82F6, which have no paint style in this file.
- The V1 text scale (H1 56, H2 48, H3 40, H4 32, H5 26, H6 20, all Helvetica Neue Light except H6 Regular) matches the live page titles: Home and Reputation use H1, Indexability and Discoverability use H2, ObiGEO uses H3. Location Intelligence uses 30/400, which is not in the scale.
- The text style name Body S Small Caps is defined twice in the V1 file: once at 14/18 Regular and once at 12/16 Bold.
- The V1 file has one local variable, radius/radius-full, and it aliases radius/radius-lg from a remote Primitives collection in both Light and Dark modes. A token named full that resolves to large is a naming conflict to settle under DR-D08.
- Most colour in the V1 file is unbound: fills carry a raw hex instead of a paint style or variable. The unbound colour table per file shows which raw values recur.

## Counts per file

| File | Paint styles | Text styles | Effect styles | Variable collections | Variables | Text nodes | Unstyled text nodes |
|---|---|---|---|---|---|---|---|
| [V1 DEV (Reputation, Discoverability etc.)](inventory/v1-dev-reputation.md) | 10 | 13 | not read | 1 | 1 | 59764 | 10319 |
| [V1 DEV (Indexability)](inventory/v1-dev-indexability.md) | 0 | 0 | 0 | 0 | 0 | 77037 | 3811 |
| [Brand](inventory/brand.md) | 0 | 0 | 0 | 1 | 0 | 478 | 53 |
| [Obenan emails](inventory/emails.md) | 0 | 0 | 0 | 0 | 0 | 1805 | 531 |
| [Omnipulse Onboarding Dec 2025](inventory/onboarding-dec-2025.md) | 0 | 0 | 0 | 3 | 89 | 14469 | 2718 |
| [Starter user flow](inventory/starter-user-flow.md) | 0 | 0 | 0 | 0 | 0 | 10413 | 1123 |

## V1 DEV (Reputation, Discoverability etc.)

File key `ExtibQ2Swr89k1Wh13gKM7`. Per-file detail: [inventory/v1-dev-reputation.md](inventory/v1-dev-reputation.md).

### Paint styles

| Name | Key | Paints |
|---|---|---|
| Red | `1cb3c163` | #FF4A4A |
| Ocean blue | `c22c7ab9` | #598AFF |
| Aero blue | `df5e8b9c` | #00BDEA |
| Black | `3db40228` | #000000 |
| Dark gray | `68bed8f2` | #000000 at 60% |
| Gray | `55a218d0` | #000000 at 40% |
| Light gray | `feaab3ab` | #000000 at 24% |
| Very light gray | `ab0ebf58` | #000000 at 10% |
| Platinum gray | `93b6be02` | #000000 at 6% |
| Faint gray | `66fbe26e` | #000000 at 3% |

### Text styles

| Name | Family | Style | Size | Line height | Letter spacing |
|---|---|---|---|---|---|
| H1 | Helvetica Neue | Light | 56 | 66 | 0.0 |
| H2 | Helvetica Neue | Light | 48 | 56 | 0.0 |
| H3 | Helvetica Neue | Light | 40 | 48 | 0.0 |
| H4 | Helvetica Neue | Light | 32 | 38 | 0.0 |
| H5 | Helvetica Neue | Light | 26 | 32 | 0.0 |
| H6 | Helvetica Neue | Regular | 20 | 24 | 0.0 |
| Body M Capslock | Helvetica Neue | Regular | 16 | 20 | 0.5 |
| Body M Small Caps | Helvetica Neue | Regular | 16 | 20 | 0.0 |
| Body S Capslock | Helvetica Neue | Regular | 14 | 18 | 0.5 |
| Body S Small Caps (name defined twice) | Helvetica Neue | Regular | 14 | 18 | 0.0 |
| Body S Small Caps (name defined twice) | Helvetica Neue | Bold | 12 | 16 | 0.0 |
| Body XS Capslock | Helvetica Neue | Regular | 10 | 14 | 0.5 |
| Body XS Small Caps | Helvetica Neue | Regular | 10 | 14 | 0.0 |

### Variables

| Collection | Modes | Variable | Type | Value per mode |
|---|---|---|---|---|
| Tokens | Light, Dark | radius/radius-full | FLOAT | Light: alias radius/radius-lg in Primitives (remote); Dark: alias radius/radius-lg in Primitives (remote) |

### Unbound colours (top 15 by fills)

| Hex | Fills | Outside instances | Pages | Matches a paint style in this file |
|---|---|---|---|---|
| #FFFFFF | 9316 | 4565 | 17 | no |
| #000000 | 8930 | 4157 | 17 | yes |
| #DADADA | 2821 | 2821 | 15 | no |
| #737373 | 2688 | 2688 | 13 | no |
| #007AFF | 1990 | 1990 | 14 | no |
| #0C3B7C | 1702 | 0 | 5 | no |
| #D3D3E1 | 1683 | 1683 | 4 | no |
| #1BC47D | 1656 | 715 | 14 | no |
| #FFFEFB | 1592 | 1592 | 14 | no |
| #FF4A4A | 1212 | 402 | 6 | yes |
| #FF00FF | 1032 | 2 | 16 | no |
| #00BAFC | 851 | 0 | 5 | no |
| #6E6761 | 788 | 788 | 12 | no |
| #FBBC05 | 765 | 0 | 6 | no |
| #EA4335 | 762 | 0 | 5 | no |

### Text without a text style (top 10 font combinations)

| Font / weight / size | Count in sampled top combinations |
|---|---|
| Helvetica Neue / Regular / 14 | 7278 |
| SF Pro Display / Regular / 18 | 398 |
| mixed / 15 | 398 |
| mixed / 17 | 384 |
| mixed / 11 | 280 |
| Helvetica Neue / Regular / 12 | 216 |
| SF Pro Text / Regular / 13 | 215 |
| Helvetica Neue / Regular / 13 | 147 |
| Helvetica Neue / Regular / 16 | 102 |
| Helvetica Neue / Light / 56 | 80 |

## V1 DEV (Indexability)

File key `uhgpvEa6S1GHJDVdZLIPC5`. Per-file detail: [inventory/v1-dev-indexability.md](inventory/v1-dev-indexability.md).

### Paint styles

None defined.

### Text styles

None defined.

### Effect styles

None defined.

### Variables

None defined.

### Unbound colours (top 15 by fills)

| Hex | Fills | Outside instances | Pages | Matches a paint style in this file |
|---|---|---|---|---|
| #000000 | 4600 | 0 | 3 | no |
| #FFFFFF | 4396 | 0 | 4 | no |
| #D9D9D9 | 4056 | 0 | 3 | no |
| #D3D3E1 | 3465 | 0 | 2 | no |
| #737373 | 1246 | 0 | 3 | no |
| #DADADA | 1232 | 0 | 3 | no |
| #FF00FF | 1119 | 0 | 3 | no |
| #1BC47D | 1087 | 0 | 3 | no |
| #007AFF | 880 | 0 | 3 | no |
| #FF4A4A | 819 | 0 | 2 | no |
| #FFFEFB | 704 | 0 | 3 | no |
| #FBBC05 | 392 | 0 | 3 | no |
| #EA4335 | 392 | 0 | 3 | no |
| #34A853 | 392 | 0 | 3 | no |
| #4285F4 | 392 | 0 | 3 | no |

### Text without a text style (top 10 font combinations)

| Font / weight / size | Count in sampled top combinations |
|---|---|
| Helvetica Neue / Regular / 12 | 1062 |
| Helvetica Neue / Regular / 14 | 686 |
| Helvetica Neue / Regular / 16 | 663 |
| Helvetica Neue / Light / 56 | 210 |
| Helvetica Neue / Regular / 20 | 180 |
| mixed / 17 | 178 |
| Helvetica Neue / Regular / 13 | 177 |
| mixed / 15 | 176 |
| SF Pro Display / Regular / 18 | 176 |
| Helvetica / Regular / 56 | 59 |

## Brand

File key `H3KZZ7qkFhFQLcCxBGtw1j`. Per-file detail: [inventory/brand.md](inventory/brand.md).

### Paint styles

None defined.

### Text styles

None defined.

### Effect styles

None defined.

### Variables

| Collection | Modes | Variable | Type | Value per mode |
|---|---|---|---|---|

### Unbound colours (top 15 by fills)

| Hex | Fills | Outside instances | Pages | Matches a paint style in this file |
|---|---|---|---|---|
| #FFFFFF | 66 | 0 | 1 | no |
| #FF00FF | 27 | 0 | 1 | no |
| #000000 | 13 | 0 | 1 | no |
| #67696D | 12 | 0 | 1 | no |
| #E7E7E7 | 11 | 0 | 1 | no |
| #727783 | 4 | 0 | 1 | no |
| #0F0F14 | 3 | 0 | 1 | no |
| #598AFF | 3 | 0 | 1 | no |
| #9BECFF | 2 | 0 | 1 | no |
| #FFC885 | 2 | 0 | 1 | no |
| #D9D9D9 | 2 | 0 | 1 | no |
| #FFDAAD | 2 | 0 | 1 | no |
| #9289F9 | 2 | 0 | 1 | no |
| #ABAEBC | 2 | 0 | 1 | no |
| #7F858F | 1 | 0 | 1 | no |

### Text without a text style (top 10 font combinations)

| Font / weight / size | Count in sampled top combinations |
|---|---|
| Helvetica Neue / Light / 20 | 10 |
| Helvetica Neue / Light / 120 | 5 |
| Helvetica Neue / Light / 22 | 5 |
| Helvetica Neue / Regular / 26 | 4 |
| Helvetica Neue / Regular / 104 | 4 |
| Helvetica Neue / Light / 80 | 2 |
| Helvetica / Bold / 125.076171875 | 2 |
| SF Compact / Regular / 9.560798645019531 | 2 |
| SF Compact / Regular / 14.7089204788208 | 2 |
| SF Compact / Regular / 9.558247566223145 | 2 |

## Obenan emails

File key `377qtnKhMwwDn41NxGz8mA`. Per-file detail: [inventory/emails.md](inventory/emails.md).

### Paint styles

None defined.

### Text styles

None defined.

### Effect styles

None defined.

### Variables

None defined.

### Unbound colours (top 15 by fills)

| Hex | Fills | Outside instances | Pages | Matches a paint style in this file |
|---|---|---|---|---|
| #FFFFFF | 459 | 0 | 3 | no |
| #000000 | 343 | 0 | 3 | no |
| #FF00FF | 109 | 0 | 3 | no |
| #1F1F1F | 24 | 0 | 2 | no |
| #F8F8F8 | 16 | 0 | 2 | no |
| #242424 | 14 | 0 | 2 | no |
| #F7F7F7 | 14 | 0 | 1 | no |
| #DADADA | 14 | 0 | 2 | no |
| #E3E3E3 | 12 | 0 | 2 | no |
| #818181 | 12 | 0 | 2 | no |
| #007AFF | 10 | 0 | 2 | no |
| #FFFEFB | 8 | 0 | 2 | no |
| #B9E6FF | 5 | 0 | 1 | no |
| #04BD76 | 5 | 0 | 1 | no |
| #D9D9D9 | 4 | 0 | 1 | no |

### Text without a text style (top 10 font combinations)

| Font / weight / size | Count in sampled top combinations |
|---|---|
| Helvetica Neue / Regular / 16 | 148 |
| Helvetica Neue / Regular / 28 | 141 |
| Helvetica Neue / Regular / 22 | 50 |
| Helvetica Neue / Light / 200 | 34 |
| Helvetica Neue / Regular / 18 | 33 |
| Inter / Regular / 16 | 24 |
| mixed / 28 | 20 |
| Helvetica Neue / Light / 100 | 19 |
| Helvetica Neue / Regular / 60 | 15 |
| Helvetica Neue / Light / 400 | 10 |

## Omnipulse Onboarding Dec 2025

File key `zXNtlYotBEYKpqCJG1isn1`. Per-file detail: [inventory/onboarding-dec-2025.md](inventory/onboarding-dec-2025.md).

### Paint styles

None defined.

### Text styles

None defined.

### Effect styles

None defined.

### Variables

| Collection | Modes | Variable | Type | Value per mode |
|---|---|---|---|---|
| 3. Mode | Dark | base/muted | COLOR |  |
| 3. Mode | Dark | base/destructive-foreground | COLOR |  |
| 3. Mode | Dark | base/secondary | COLOR |  |
| 3. Mode | Dark | base/border | COLOR |  |
| 3. Mode | Dark | base/destructive | COLOR |  |
| 3. Mode | Dark | custom/destructive dark:destructive\90 | COLOR |  |
| 3. Mode | Dark | base/background | COLOR |  |
| 3. Mode | Dark | base/primary-foreground | COLOR |  |
| 3. Mode | Dark | custom/accent dark:input\50 | COLOR |  |
| 3. Mode | Dark | custom/input dark:input\80 | COLOR |  |
| 3. Mode | Dark | custom/blue-500 dark:blue-600 | COLOR |  |
| 3. Mode | Dark | base/input | COLOR |  |
| 3. Mode | Dark | base/muted-foreground | COLOR |  |
| 3. Mode | Dark | base/primary | COLOR |  |
| 3. Mode | Dark | alpha/80 | COLOR |  |
| 3. Mode | Dark | base/ring-offset | COLOR |  |
| 3. Mode | Dark | base/accent-foreground | COLOR |  |
| 3. Mode | Dark | base/popover-foreground | COLOR |  |
| 3. Mode | Dark | alpha/90 | COLOR |  |
| 3. Mode | Dark | custom/destructive\20 dark:destructive\40 | COLOR |  |
| 3. Mode | Dark | base/foreground | COLOR |  |
| 3. Mode | Dark | alpha/20 | COLOR |  |
| 3. Mode | Dark | base/accent | COLOR |  |
| 3. Mode | Dark | custom/destructive dark:destructive\60 | COLOR |  |
| 3. Mode | Dark | base/popover | COLOR |  |
| 3. Mode | Dark | custom/background dark:input\30 | COLOR |  |
| 3. Mode | Dark | base/secondary-foreground | COLOR |  |
| 3. Mode | Dark | alpha/50 | COLOR |  |
| 3. Mode | Dark | custom/outline | COLOR |  |
| 3. Mode | Dark | base/ring | COLOR |  |
| 1. TailwindCSS | Default | spacing/2-5 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-12 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-4 | FLOAT |  |
| 1. TailwindCSS | Default | spacing/0-5 | FLOAT |  |
| 1. TailwindCSS | Default | tailwind colors/base/transparent | COLOR |  |
| 1. TailwindCSS | Default | height/h-3 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-6 | FLOAT |  |
| 1. TailwindCSS | Default | height/h-2 | FLOAT |  |
| 1. TailwindCSS | Default | tailwind colors/base/white | COLOR |  |
| 1. TailwindCSS | Default | spacing/1 | FLOAT |  |
| 1. TailwindCSS | Default | border-radius/rounded-full | FLOAT |  |
| 1. TailwindCSS | Default | height/h-5 | FLOAT |  |
| 1. TailwindCSS | Default | height/h-9 | FLOAT |  |
| 1. TailwindCSS | Default | border-width/border-2 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-9 | FLOAT |  |
| 1. TailwindCSS | Default | opacity/opacity-50 | FLOAT |  |
| 1. TailwindCSS | Default | spacing/8 | FLOAT |  |
| 1. TailwindCSS | Default | height/h-4 | FLOAT |  |
| 1. TailwindCSS | Default | height/h-10 | FLOAT |  |
| 1. TailwindCSS | Default | spacing/1-5 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-8 | FLOAT |  |
| 1. TailwindCSS | Default | border-radius/rounded-lg | FLOAT |  |
| 1. TailwindCSS | Default | spacing/4 | FLOAT |  |
| 1. TailwindCSS | Default | border-radius/rounded-md | FLOAT |  |
| 1. TailwindCSS | Default | width/w-10 | FLOAT |  |
| 1. TailwindCSS | Default | spacing/3 | FLOAT |  |
| 1. TailwindCSS | Default | height/h-px | FLOAT |  |
| 1. TailwindCSS | Default | spacing/2 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-5 | FLOAT |  |
| 1. TailwindCSS | Default | border-width/border | FLOAT |  |
| 1. TailwindCSS | Default | height/h-8 | FLOAT |  |
| 1. TailwindCSS | Default | opacity/opacity-60 | FLOAT |  |
| 1. TailwindCSS | Default | width/w-2 | FLOAT |  |
| 1. TailwindCSS | Default | border-radius/rounded-sm | FLOAT |  |
| 2. Theme | Default | shadow/xs/spread-radius | FLOAT |  |
| 2. Theme | Default | shadow/xs/offset-y | FLOAT |  |
| 2. Theme | Default | shadow/xs/offset-x | FLOAT |  |
| 2. Theme | Default | shadow/xs/color | COLOR |  |
| 2. Theme | Default | shadow/lg/1/offset-y | FLOAT |  |
| 2. Theme | Default | shadow/md/2/offset-x | FLOAT |  |
| 2. Theme | Default | shadow/lg/1/spread-radius | FLOAT |  |
| 2. Theme | Default | shadow/lg/2/offset-x | FLOAT |  |
| 2. Theme | Default | shadow/md/2/blur-radius | FLOAT |  |
| 2. Theme | Default | shadow/lg/1/color | COLOR |  |
| 2. Theme | Default | shadow/lg/2/offset-y | FLOAT |  |
| 2. Theme | Default | shadow/lg/1/offset-x | FLOAT |  |
| 2. Theme | Default | shadow/xs/blur-radius | FLOAT |  |
| 2. Theme | Default | shadow/md/1/spread-radius | FLOAT |  |
| 2. Theme | Default | shadow/lg/2/spread-radius | FLOAT |  |
| 2. Theme | Default | shadow/lg/2/blur-radius | FLOAT |  |
| 2. Theme | Default | shadow/md/1/offset-y | FLOAT |  |
| 2. Theme | Default | shadow/lg/1/blur-radius | FLOAT |  |
| 2. Theme | Default | shadow/lg/2/color | COLOR |  |
| 2. Theme | Default | shadow/md/2/color | COLOR |  |
| 2. Theme | Default | shadow/md/2/spread-radius | FLOAT |  |
| 2. Theme | Default | shadow/md/2/offset-y | FLOAT |  |
| 2. Theme | Default | shadow/md/1/offset-x | FLOAT |  |
| 2. Theme | Default | shadow/md/1/color | COLOR |  |
| 2. Theme | Default | shadow/md/1/blur-radius | FLOAT |  |

### Unbound colours (top 15 by fills)

| Hex | Fills | Outside instances | Pages | Matches a paint style in this file |
|---|---|---|---|---|
| #FFFFFF | 3455 | 0 | 3 | no |
| #000000 | 2301 | 0 | 3 | no |
| #DADADA | 1925 | 0 | 3 | no |
| #007AFF | 1370 | 0 | 3 | no |
| #FFFEFB | 1096 | 0 | 3 | no |
| #FF00FF | 734 | 0 | 3 | no |
| #6E6761 | 548 | 0 | 3 | no |
| #737373 | 504 | 0 | 2 | no |
| #F7F7F7 | 287 | 0 | 2 | no |
| #B8B2B4 | 274 | 0 | 3 | no |
| #FF4A4A | 218 | 0 | 2 | no |
| #18A300 | 192 | 0 | 2 | no |
| #F0F0F0 | 138 | 0 | 2 | no |
| #1BC47D | 106 | 0 | 2 | no |
| #A7C2FA | 68 | 0 | 1 | no |

### Text without a text style (top 10 font combinations)

| Font / weight / size | Count in sampled top combinations |
|---|---|
| mixed / 15 | 275 |
| SF Pro Display / Regular / 18 | 274 |
| Helvetica Neue / Regular / 12 | 235 |
| mixed / 23 | 189 |
| Helvetica Neue / Light / 100 | 180 |
| Helvetica Neue / Regular / 16 | 177 |
| Helvetica Neue / Light / 50 | 100 |
| Helvetica Neue / Regular / 14 | 95 |
| Helvetica Neue / Bold / 14 | 92 |
| mixed / 17 | 72 |

## Starter user flow

File key `0PRWwSXWoOaL2GKFxrx5U6`. Per-file detail: [inventory/starter-user-flow.md](inventory/starter-user-flow.md).

### Paint styles

None defined.

### Text styles

None defined.

### Effect styles

None defined.

### Variables

None defined.

### Unbound colours (top 15 by fills)

| Hex | Fills | Outside instances | Pages | Matches a paint style in this file |
|---|---|---|---|---|
| #FFFFFF | 1334 | 0 | 1 | no |
| #000000 | 1156 | 0 | 1 | no |
| #D3D3E1 | 330 | 0 | 1 | no |
| #FF00FF | 315 | 0 | 1 | no |
| #DADADA | 315 | 0 | 1 | no |
| #F7F7F7 | 260 | 0 | 1 | no |
| #1BC47D | 259 | 0 | 1 | no |
| #737373 | 245 | 0 | 1 | no |
| #007AFF | 225 | 0 | 1 | no |
| #0C3B7C | 220 | 0 | 1 | no |
| #FF4A4A | 218 | 0 | 1 | no |
| #FFFEFB | 180 | 0 | 1 | no |
| #FF784B | 168 | 0 | 1 | no |
| #92C622 | 168 | 0 | 1 | no |
| #00BAFC | 110 | 0 | 1 | no |

### Text without a text style (top 10 font combinations)

| Font / weight / size | Count in sampled top combinations |
|---|---|
| Helvetica Neue / Regular / 14 | 545 |
| Helvetica Neue / Light / 100 | 226 |
| SF Pro Display / Regular / 18 | 45 |
| mixed / 15 | 45 |
| mixed / 17 | 35 |
| Helvetica Neue / Light / 56 | 30 |
| mixed / 11 | 25 |
| Helvetica Neue / Regular / 12 | 21 |
| SF Pro Text / Regular / 13 | 20 |
| Helvetica Neue / Regular / 16 | 17 |

## Paint style values shared across files

None yet. This section fills in when more than one file defines paint styles.

## Decision mapping

| Topic | Open decision in STATUS.md | Evidence here |
|---|---|---|
| Ink, text, link, hairline, surface, and status colours | DR-D05 (P0, VALIDATION REQUIRED) | Paint styles and unbound colours below are inputs, not tokens. |
| Blur and elevation | DR-D06 (P1, VALIDATION REQUIRED) | Effect styles below, where a file has them. |
| Radius roles | DR-D08 (P1, VALIDATION REQUIRED) | radius/radius-full aliasing radius-lg; Figma 20 and 40 against live 24 and pill. |
| Heading scale | No open decision | V1 text styles H1 to H6 against the live H1 spread. |
| Text styles named twice | No open decision | Body S Small Caps. |

## Where updates belong

Regenerate this file from the per-file JSON after a new Figma read. Token values are decided in the
token contract and recorded in [DECISIONS_LOG.md](../../../DECISIONS_LOG.md); this file stays evidence.
