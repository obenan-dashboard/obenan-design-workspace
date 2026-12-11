# Product Figma inventory: V1 DEV (Reputation, Discoverability etc.)

File: V1 DEV (Reputation, Discoverability etc.)

File key: `ExtibQ2Swr89k1Wh13gKM7`

URL:

https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/V1---DEV--REPUTATION--DISCOVERABILITY--ETC.--?node-id=13831-84403

Read date: 2026-12-11

Status: observed evidence, not design approval.

Read-only catalogue of the green (ready for development) pages. Page names below drop the green status marker that prefixes them in Figma. Machine-readable data: [components](v1-dev-reputation.components.json) and [styles](v1-dev-reputation.styles.json).

How to read the tables:

- Owner: the component a developer would reuse. A variant rolls up to its component set.
- All: every instance of the owner on the page, including instances nested inside other instances.
- Placed: instances placed directly by a designer, not nested inside another instance.
- Library: an exact key match against a published library found with design system search. Unattributed means a remote component whose key matched no published component found. Local means defined in this file.
- Key: the first 8 characters. Full keys are in the components JSON.

## Evidence freshness

- Observed through: `2026-12-11`
- Source revision: `Figma file ExtibQ2Swr89k1Wh13gKM7 as read on 2026-12-11`
- Re-verify on or before: `2027-03-11`

## Summary

| Measure | Value |
|---|---|
| Green pages covered | 17 of 17 |
| Component instances (all) | 55,779 |
| Component instances (placed) | 24,207 |
| Instances with no resolvable main component | 0 |
| Distinct owners | 266 (256 remote, 10 local) |
| Owners from Obenan Design Kit | 48 |
| Owners from V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 45 |
| Remote owners not matched to a published library | 163 |
| Local owners | 10 |
| Local components defined on green pages | 22 |
| Text nodes | 59,764 (10,319 without a text style) |
| Same name, several owner ids, one key | 45 groups |
| Same name, different keys | 18 groups |
| Near-duplicate name groups | 15 |
| Name matches a published library component, key differs | 12 owners |
| Screens captured | 32 |

Most placed owners across the file:

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 15,207 | 7,254 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 8,076 | 2,061 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 1,132 | 1,132 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 1,069 | 1,041 | unattributed |
| `icons/brands` | 13224:102454 | COMPONENT_SET | `fd076a2e` | 1,247 | 855 | Obenan Design Kit |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 4,539 | 694 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 734 | 622 | unattributed |
| `tags/role` | 161:27119 | COMPONENT_SET | `51a3d56c` | 546 | 546 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 2,162 | 521 | Obenan Design Kit |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 558 | 512 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 11926:115531 | COMPONENT_SET | `3242af92` | 502 | 502 | unattributed |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 427 | 427 | unattributed |
| `.row` | 11307:52729 | COMPONENT_SET | `3242af92` | 396 | 396 | unattributed |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 415 | 375 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/brands` | 11921:54948 | COMPONENT_SET | `fd076a2e` | 667 | 310 | Obenan Design Kit |

## Navigation

Page id: 13210:118443

Purpose (inferred from section and frame names): Desktop side navigation states per product area plus mobile navigation and score screen templates.

Instances: 167 all, 110 placed, 9 owners, 17 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Home | 13366:106425 | COMPONENT | 1728x72 |
| Group 2085661730 | 13210:118465 | GROUP | 1728x72 |
| Group 2085661730 / Rectangle 240662217 | 13210:118466 | RECTANGLE | 1728x72 |
| Group 2085661730 / Frame 2117129766 | 13210:118467 | FRAME | 291x40 |
| Group 2085661730 / logo_small | 13210:118479 | INSTANCE | 60x24 |
| Group 2085661730 / Vector 739 | 13210:118480 | VECTOR | 0x72 |
| Group 2085661730 / Frame 2117129767 | 13210:118481 | FRAME | 418x20 |
| Discoverability | 13366:106422 | COMPONENT | 1728x72 |
| Reputation | 13366:106424 | COMPONENT | 1728x72 |
| Indexability | 13366:106423 | COMPONENT | 1728x72 |
| Frame 2117129725 | 13210:118564 | FRAME | 172x226 |
| Auto reply rules, reviews | 13366:118577 | COMPONENT_SET | 1688x364 |
| Review Sources | 13366:118785 | COMPONENT_SET | 1320x117 |
| Templates | 13366:118828 | COMPONENT | 1368x66 |
| Mobile Nav | 20693:33831 | FRAME | 375x812 |
| Mobile Nav | 20693:33938 | FRAME | 375x812 |
| Mobile Score screen template | 20693:34045 | FRAME | 375x812 |
| Mobile Nav | 20693:34101 | FRAME | 375x812 |
| Mobile nav Discoverability | 20693:34208 | FRAME | 375x812 |
| Mobile nav Discoverability | 20693:34309 | FRAME | 375x812 |
| Mobile nav Discoverability - Reviews | 20693:34406 | FRAME | 375x812 |
| Mobile nav Discoverability - Reviews | 20693:34499 | FRAME | 375x812 |
| Mobile nav Discoverability - Reviews | 20693:34602 | FRAME | 375x812 |
| Mobile nav Discoverability - Reviews | 20693:34695 | FRAME | 375x812 |

9 top-level text annotations on the canvas are left out.

### Local components defined on this page (12, 2 sets)

| Name | Node id | Type |
|---|---|---|
| `Home` | 13366:106425 | COMPONENT |
| `Discoverability` | 13366:106422 | COMPONENT |
| `Reputation` | 13366:106424 | COMPONENT |
| `Indexability` | 13366:106423 | COMPONENT |
| `Auto reply rules, reviews` | 13366:118577 | COMPONENT_SET |
| `Property 1=Default` | 13366:118576 | COMPONENT |
| `Property 1=Variant2` | 13366:118578 | COMPONENT |
| `Property 1=Variant3` | 13366:126383 | COMPONENT |
| `Property 1=Variant4` | 13366:126391 | COMPONENT |
| `Review Sources` | 13366:118785 | COMPONENT_SET |
| `Property 1=Default` | 13366:118766 | COMPONENT |
| `Templates` | 13366:118828 | COMPONENT |

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 50 | 50 | Obenan Design Kit |
| `btn` | 20616:82730 | COMPONENT_SET | `e6c0ccc8` | 12 | 12 | Obenan Design Kit |
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 11 | 11 | unattributed |
| `Chrome Navbar - Mac/Windows` | 13831:84595 | COMPONENT_SET | `6aa1c679` | 10 | 10 | unattributed |
| `ws_nav` | 20616:82891 | COMPONENT_SET | `a5266ff8` | 10 | 10 | Obenan Design Kit |
| `icon` | 18248:52955 | COMPONENT_SET | `25cfe893` | 28 | 9 | Obenan Design Kit |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 5 | 5 | unattributed |
| `icons/icons` | 18248:52814 | COMPONENT_SET | `077d9ae8` | 31 | 3 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 10 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `16 regular` | 53 | remote |
| `Headers/H5` | 38 | remote |
| `Headers/H4` | 27 | remote |
| `Body/BodyMedium` | 21 | remote |
| `Caption/CaptionMedium` | 9 | remote |
| `Caption/CaptionSmall` | 9 | remote |
| `56 light` | 6 | remote |

### Unstyled text

34 of 197 text nodes have no text style (34 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| SF Pro Display / Regular / 18 | 10 |
| mixed / 15 | 10 |
| Helvetica Neue / Regular / 14 | 5 |
| Helvetica Neue / Regular / 50 | 4 |
| Helvetica Neue / Regular / 30 | 2 |
| Helvetica Neue / Regular / 100 | 2 |
| Helvetica Neue / Regular / 200 | 1 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 73 | 58 |
| `#dadada` | 70 | 70 |
| `#007aff` | 50 | 50 |
| `#000000` | 41 | 41 |
| `#fffefb` | 40 | 40 |
| `#6e6761` | 20 | 20 |
| `#ff00ff` | 15 | 0 |
| `#b8b2b4` | 10 | 10 |

### Screens

Mobile Nav (node 20693:33831)

![Mobile Nav](../screens/v1-dev-reputation/navigation--mobile-nav.png)

Reputation (node 13366:106424)

![Reputation](../screens/v1-dev-reputation/navigation--reputation-component-bar.png)

## Authentication

Page id: 13831:84403

Purpose (inferred from section and frame names): Sign in, sign up and onboarding flows on desktop and mobile.

Instances: 1,095 all, 240 placed, 32 owners, 37 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| 3.4 | 21546:13830 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:13842 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:13891 | FRAME | 1440x1024 |
| 0.3 | 21546:13940 | FRAME | 1440x1024 |
| 0.3 | 21546:13988 | FRAME | 1440x1024 |
| 0.3 | 21546:14069 | FRAME | 1440x1024 |
| 2.2 | 21546:14161 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14163 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14213 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14263 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14314 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14358 | FRAME | 1440x1024 |
| 0.3 | 21546:14405 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14450 | FRAME | 1440x1024 |
| 0.3 | 21546:14497 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14543 | FRAME | 1440x1024 |
| Onboarding desktop | 21546:14593 | FRAME | 1440x1024 |
| 6 | 21546:14643 | FRAME | 1440x1024 |
| 7 | 21546:14692 | FRAME | 1440x1024 |
| 0.1 | 21546:14740 | FRAME | 1440x1024 |
| 0.2 | 21546:14787 | FRAME | 1440x1024 |
| 0.2 | 21546:14837 | FRAME | 1440x1024 |
| 0.2 | 21546:14887 | FRAME | 1440x1024 |
| 0.2 | 21546:14938 | FRAME | 1440x1024 |
| 0.2 | 21546:14988 | FRAME | 1440x1024 |
| 0.3 | 21546:15043 | FRAME | 1440x1024 |
| 0.3 | 21546:15088 | FRAME | 1440x1024 |
| 2.2 | 21546:15167 | FRAME | 1440x1024 |
| 3.4 | 21546:15169 | FRAME | 1440x1024 |
| 3.4 | 21546:15182 | FRAME | 1440x1024 |
| 0.2 | 21546:15195 | FRAME | 1440x1024 |
| Authentication | 21546:15247 | FRAME | 375x812 |
| Authentication | 21546:15313 | FRAME | 375x812 |
| Authentication | 21546:15412 | FRAME | 375x812 |
| Authentication | 21546:15477 | FRAME | 375x814 |
| Authentication | 21546:15542 | FRAME | 375x814 |
| Authentication | 21546:15607 | FRAME | 375x814 |
| Authentication | 21546:15677 | FRAME | 375x814 |
| Authentication | 21546:15747 | FRAME | 375x814 |
| Authentication | 21546:15816 | FRAME | 375x814 |
| Authentication | 21546:15886 | FRAME | 375x814 |
| Authentication | 21546:15951 | FRAME | 375x921 |
| Authentication | 21546:16020 | FRAME | 375x921 |
| Authentication | 21546:16088 | FRAME | 375x814 |
| Authentication | 21546:16154 | FRAME | 375x814 |
| Authentication | 21546:16220 | FRAME | 375x814 |
| Authentication | 21546:16286 | FRAME | 375x814 |
| Authentication | 21546:16353 | FRAME | 375x814 |
| Authentication | 21546:16418 | FRAME | 375x814 |
| Authentication | 21546:16487 | FRAME | 375x814 |
| Authentication | 21546:16583 | FRAME | 375x814 |
| Authentication | 21546:16679 | FRAME | 375x814 |
| Authentication | 21546:16745 | FRAME | 375x814 |
| Authentication | 21546:16814 | FRAME | 375x814 |
| Authentication | 21546:16883 | FRAME | 375x818 |
| Authentication | 21546:16945 | FRAME | 375x818 |
| Authentication | 21546:17007 | FRAME | 375x818 |
| Authentication | 21546:17069 | FRAME | 375x818 |
| Authentication | 21546:17131 | FRAME | 375x896 |
| Authentication | 21546:17186 | FRAME | 375x896 |
| 3.4 | 21546:17241 | FRAME | 1440x1024 |
| Authentication | 21546:17254 | FRAME | 375x814 |
| Authentication | 21546:17324 | FRAME | 375x814 |
| Authentication | 21546:17394 | FRAME | 375x814 |

24 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `input_field` | 18699:19905 | COMPONENT | `d43d69f5` | 59 | 59 | unattributed |
| `Chrome Navbar - Mac/Windows` | 13831:84595 | COMPONENT_SET | `6aa1c679` | 30 | 30 | unattributed |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 52 | 26 | Obenan Design Kit |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 50 | 26 | Obenan Design Kit |
| `ws_nav` | 21546:13645 | COMPONENT_SET | `a5266ff8` | 25 | 25 | Obenan Design Kit |
| `input_field` | 13831:84730 | COMPONENT | `e4a32cde` | 23 | 23 | unattributed |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 17 | 17 | unattributed |
| `button` | 13831:84744 | COMPONENT_SET | `37a39604` | 11 | 11 | unattributed |
| `controls/checkbox` | 12493:142560 | COMPONENT_SET | `56f5a096` | 10 | 10 | Obenan Design Kit |
| `Toast` | 11307:53085 | COMPONENT_SET | `b802c655` | 6 | 6 | unattributed |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 4 | 4 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 3 | 3 | Obenan Design Kit |
| `Back` | 13831:84514 | COMPONENT | `f5d651cc` | 150 | 0 | unattributed |
| `Nav Btn` | 13831:84520 | COMPONENT_SET | `0a478f99` | 150 | 0 | unattributed |
| `Close Tab Btn` | 13831:84455 | COMPONENT_SET | `4a113768` | 60 | 0 | unattributed |
| `Favicon` | 13831:84450 | COMPONENT | `37993611` | 60 | 0 | unattributed |
| `Tab` | 13831:84468 | COMPONENT_SET | `39539e33` | 60 | 0 | unattributed |
| `favicon1` | 13831:84444 | COMPONENT | `77787afe` | 60 | 0 | unattributed |
| `Divider` | 13831:84593 | COMPONENT | `37d5e08b` | 30 | 0 | unattributed |
| `Favorite Btn` | 13831:84565 | COMPONENT_SET | `6165dda3` | 30 | 0 | unattributed |
| `Mac Controls` | 13831:84432 | COMPONENT_SET | `305b08e1` | 30 | 0 | unattributed |
| `New Tab Btn` | 13831:84491 | COMPONENT_SET | `2310c6db` | 30 | 0 | unattributed |
| `Search Tabs Btn` | 13831:84421 | COMPONENT_SET | `c1be55d8` | 30 | 0 | unattributed |
| `Searchbar` | 13831:84575 | COMPONENT_SET | `dd2816a9` | 30 | 0 | unattributed |
| `Searchbar Btn` | 13831:84535 | COMPONENT_SET | `8e2ed4c2` | 30 | 0 | unattributed |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 25 | 0 | Obenan Design Kit |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 8 | 0 | Obenan Design Kit |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 8 | 0 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 6 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 6 | 0 | Obenan Design Kit |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 1 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 1 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `Body M Small Caps` | 119 | remote |
| `12 regular` | 82 | remote |
| `Body/BodySmall` | 82 | remote |
| `H5` | 79 | remote |
| `Caption/CaptionMedium` | 77 | remote |
| `H6` | 56 | remote |
| `Body/BodyMedium` | 28 | remote |
| `Headers/H4` | 21 | remote |
| `H3` | 18 | remote |
| `H1` | 16 | remote |
| `16 regular` | 6 | remote |
| `Headers/H5` | 5 | remote |
| `H4` | 5 | remote |
| `Title 1` | 2 | remote |

### Unstyled text

209 of 805 text nodes have no text style (102 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| SF Pro / Medium / 12 | 60 |
| mixed / 15 | 32 |
| SF Pro Display / Regular / 18 | 32 |
| SF Pro / Medium / 14 | 30 |
| mixed / 11 | 17 |
| Helvetica Neue / Medium / 40 | 16 |
| Helvetica Neue / Regular / 16 | 14 |
| Helvetica Neue / Medium / 100 | 7 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 537 | 254 |
| `#dadada` | 224 | 224 |
| `#000000` | 187 | 187 |
| `#007aff` | 160 | 160 |
| `#fffefb` | 128 | 128 |
| `#6e6761` | 64 | 64 |
| `#ff00ff` | 52 | 0 |
| `#c8102e` | 52 | 52 |

### Screens

Authentication (node 21546:15247)

![Authentication](../screens/v1-dev-reputation/authentication--authentication-mobile.png)

Onboarding desktop (node 21546:13842)

![Onboarding desktop](../screens/v1-dev-reputation/authentication--onboarding-desktop.png)

## My account + subscription

Page id: 13704:132845

Purpose (inferred from section and frame names): Account details, invoices, accounts and locations, plus pricing and plan comparison on desktop and mobile.

Instances: 1,220 all, 775 placed, 90 owners, 130 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| My Account | 13715:138186 | FRAME | 1728x1975 |
| My Account | 13723:59796 | FRAME | 1728x2650 |
| My Account | 13723:60017 | FRAME | 1728x2650 |
| My Account | 13723:60239 | FRAME | 1728x2650 |
| My Account | 13723:60460 | FRAME | 1728x2650 |
| My Account | 13723:60681 | FRAME | 1728x2650 |
| My Account | 13723:60903 | FRAME | 1728x2650 |
| My Account | 13723:61125 | FRAME | 1728x2650 |
| My Account | 13723:61347 | FRAME | 1728x2650 |
| My Account | 13723:61554 | FRAME | 1728x2650 |
| My Account | 13723:61760 | FRAME | 1728x2650 |
| My Account | 13723:61966 | FRAME | 1728x2650 |
| My Account | 13723:62188 | FRAME | 1728x2650 |
| My Account | 13723:62393 | FRAME | 1728x2650 |
| My Account | 13723:62598 | FRAME | 1728x2650 |
| User information and settings | 13723:62819 | FRAME | 1728x1150 |
| General information | 13723:63055 | FRAME | 1728x1150 |
| Contact information | 13723:63293 | FRAME | 1728x1150 |
| Invoices | 13723:63531 | FRAME | 1728x1483 |
| Invoices | 13723:63657 | FRAME | 1728x1483 |
| Accounts | 13723:63772 | FRAME | 1728x1360 |
| My Account | 19926:43868 | FRAME | 1728x2650 |
| My Account | 21636:12416 | FRAME | 1728x2650 |
| My Account | 21636:44987 | FRAME | 1728x1223 |
| My Account | 22463:39029 | FRAME | 1728x2876 |
| My Account | 22463:39285 | FRAME | 375x3864 |
| Sign up - onboarding flow | 22463:40224 | FRAME | 1440x1642 |
| Locations | 22468:39796 | FRAME | 1728x1535 |
| Mobile Score screen template | 22504:40694 | FRAME | 375x1548 |
| Pricing mobile | 22504:40797 | FRAME | 375x1146 |
| Pricing desktop | 22504:40874 | FRAME | 1440x2791 |
| Pricing mobile | 22504:40951 | FRAME | 375x955 |
| Pricing plan comparison desktop | 22504:41011 | FRAME | 1440x808 |
| Pricing plan comparison mobile | 22504:41018 | FRAME | 375x955 |

16 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 364 | 261 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 133 | 133 | unattributed |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 108 | 108 | Obenan Design Kit |
| `fields/field-icon` | 13224:102800 | COMPONENT_SET | `0ee777cd` | 61 | 61 | Obenan Design Kit |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 26 | 26 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 24 | 24 | unattributed |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 21 | 21 | unattributed |
| `fields/field` | 13224:102648 | COMPONENT_SET | `d0a0f25d` | 21 | 21 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 33 | 15 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 11 | 11 | unattributed |
| `.row (invoices)` | 13723:59781 | COMPONENT | `c8865f89` | 9 | 9 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 9 | 9 | unattributed |
| `elements/dropdown-2lines` | 10020:4224 | COMPONENT_SET | `ea53c495` | 6 | 6 | Obenan Design Kit |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 5 | 5 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 22 | 4 | Obenan Design Kit |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 4 | 4 | unattributed |
| `Chrome Navbar - Mac/Windows` | 22463:38939 | COMPONENT_SET | `6aa1c679` | 4 | 4 | unattributed |
| `icons/brands` | 13224:102454 | COMPONENT_SET | `fd076a2e` | 4 | 4 | Obenan Design Kit |
| `Component 1` | 10020:4219 | COMPONENT_SET | `11a0b0cc` | 3 | 3 | unattributed |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 3 | 3 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Toast` | 11307:53085 | COMPONENT_SET | `b802c655` | 3 | 3 | unattributed |
| `Tooltip` | 11926:115804 | COMPONENT_SET | `a9286398` | 3 | 3 | unattributed |
| `elements/dropdown-2lines` | 13224:102619 | COMPONENT_SET | `ea53c495` | 3 | 3 | Obenan Design Kit |
| `fields/field` | 22463:40123 | COMPONENT_SET | `d0a0f25d` | 3 | 3 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 22 | 2 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 3 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Frame 2117130600` | 22504:40626 | COMPONENT | `d5e7e37b` | 2 | 2 | unattributed |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 2 | 2 | Obenan Design Kit |
| `ws_nav` | 22473:41934 | COMPONENT_SET | `a5266ff8` | 2 | 2 | Obenan Design Kit |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 7 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Frame 2117130600` | 22504:40429 | COMPONENT | `42a2a9cb` | 3 | 1 | unattributed |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 2 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 1 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Frame 2117130600` | 22504:40623 | COMPONENT | `d5e7e37b` | 1 | 1 | unattributed |
| `Frame 2117130602` | 22504:40254 | COMPONENT | `f3b80b72` | 1 | 1 | unattributed |
| `Invoices` | 13723:59740 | COMPONENT | `6bfa8917` | 1 | 1 | unattributed |
| `Invoices table header` | 13723:59751 | COMPONENT | `8f01cdfd` | 1 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 1 | 1 | unattributed |
| `Payment Options Wrapper` | 22463:40058 | COMPONENT | `73e25b90` | 1 | 1 | unattributed |
| `SMB plans` | 22504:40082 | COMPONENT | `5e9c8fc6` | 1 | 1 | unattributed |
| `Tooltip` | 13522:202665 | COMPONENT_SET | `a9286398` | 1 | 1 | unattributed |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 1 | 1 | unattributed |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 1 | 1 | unattributed |
| `buttons/text-56-circle` | 11926:115819 | COMPONENT_SET | `969e72ba` | 1 | 1 | unattributed |
| `controls/checkbox` | 12493:142560 | COMPONENT_SET | `56f5a096` | 1 | 1 | Obenan Design Kit |
| `elements/dropdown-2lines` | 22463:40157 | COMPONENT_SET | `ea53c495` | 1 | 1 | Obenan Design Kit |
| `fields/field-icon` | 22463:40186 | COMPONENT_SET | `0ee777cd` | 1 | 1 | Obenan Design Kit |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `ws_nav` | 21936:15694 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `ws_nav` | 22504:40629 | COMPONENT | `7c905282` | 1 | 1 | unattributed |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 51 | 0 | Obenan Design Kit |
| `check-box-round-24px 1` | 22468:39415 | COMPONENT | `9f5d086d` | 48 | 0 | unattributed |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 42 | 0 | Obenan Design Kit |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 22 | 0 | unattributed |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 20 | 0 | unattributed |
| `btn` | 22468:39246 | COMPONENT_SET | `e6c0ccc8` | 9 | 0 | Obenan Design Kit |
| `SegmentedControl` | 22504:40073 | COMPONENT | `11dfdfab` | 8 | 0 | unattributed |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 7 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 7 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 6 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Nav Btn` | 22463:38910 | COMPONENT_SET | `0a478f99` | 5 | 0 | unattributed |
| `icons/icons` | 21963:2636 | COMPONENT_SET | `077d9ae8` | 5 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 5 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 4 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `payment_option` | 22463:40010 | COMPONENT | `64fcf15e` | 4 | 0 | unattributed |
| `icons/brands` | 22463:40015 | COMPONENT_SET | `fd076a2e` | 3 | 0 | Obenan Design Kit |
| `Close Tab Btn` | 22463:38845 | COMPONENT_SET | `4a113768` | 2 | 0 | unattributed |
| `Favicon` | 22463:38840 | COMPONENT | `37993611` | 2 | 0 | unattributed |
| `Tab` | 22463:38858 | COMPONENT_SET | `39539e33` | 2 | 0 | unattributed |
| `favicon1` | 22463:38834 | COMPONENT | `77787afe` | 2 | 0 | unattributed |
| `icon` | 22468:39239 | COMPONENT_SET | `25cfe893` | 2 | 0 | Obenan Design Kit |
| `radio_btn` | 11307:53146 | COMPONENT_SET | `f86a6c81` | 2 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Account` | 22463:38929 | COMPONENT | `4360ec5d` | 1 | 0 | unattributed |
| `Back` | 22463:38904 | COMPONENT | `f5d651cc` | 1 | 0 | unattributed |
| `Divider` | 22463:38937 | COMPONENT | `37d5e08b` | 1 | 0 | unattributed |
| `Favorite Btn` | 22463:38777 | COMPONENT_SET | `6165dda3` | 1 | 0 | unattributed |
| `Forward` | 22463:38919 | COMPONENT | `da0aead8` | 1 | 0 | unattributed |
| `Frame 2117130600` | 22504:40526 | COMPONENT | `42a2a9cb` | 1 | 0 | unattributed |
| `Mac Controls` | 22463:38822 | COMPONENT_SET | `305b08e1` | 1 | 0 | unattributed |
| `New Tab Btn` | 22463:38881 | COMPONENT_SET | `2310c6db` | 1 | 0 | unattributed |
| `Reload` | 22463:38923 | COMPONENT | `4c287958` | 1 | 0 | unattributed |
| `Search Tabs Btn` | 22463:38811 | COMPONENT_SET | `c1be55d8` | 1 | 0 | unattributed |
| `Searchbar` | 22463:38787 | COMPONENT_SET | `dd2816a9` | 1 | 0 | unattributed |
| `Searchbar Btn` | 22463:38746 | COMPONENT_SET | `8e2ed4c2` | 1 | 0 | unattributed |
| `Settings` | 22463:38931 | COMPONENT | `261df4a5` | 1 | 0 | unattributed |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 1 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 1 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 1 | 0 | Obenan Design Kit |
| `icons/color` | 22463:40063 | COMPONENT_SET | `3c997c87` | 1 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 1 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `16 regular` | 718 | remote |
| `12 regular` | 380 | remote |
| `14 regular` | 238 | remote |
| `32 light` | 108 | remote |
| `Body S Small Caps` | 90 | remote |
| `Body/BodySmall` | 84 | remote |
| `Body/BodyMedium` | 47 | remote |
| `56 light` | 25 | remote |
| `Body M Small Caps` | 25 | remote |
| `Headers/H4` | 14 | remote |
| `Headers/H5` | 14 | remote |
| `H6` | 13 | remote |
| `H5` | 7 | remote |
| `Headers/H2` | 7 | remote |
| `14 CAP` | 5 | remote |
| `Caption/CaptionSmall` | 4 | remote |
| `Headers/H3` | 3 | remote |
| `Body/BodyLarge` | 3 | remote |
| `Body S Capslock` | 2 | remote |
| `Caption/CaptionMedium` | 2 | remote |
| `Body XS Capslock` | 1 | remote |
| `Body S Small Caps` | 1 | remote |

### Unstyled text

378 of 2,170 text nodes have no text style (264 outside instances); 1 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 71 |
| Helvetica Neue / Light / mixed | 53 |
| Helvetica Neue / Regular / 16 | 35 |
| Helvetica Neue / Light / 56 | 27 |
| mixed / 17 | 26 |
| Helvetica Neue / Regular / 12 | 24 |
| SF Pro Text / Regular / 13 | 23 |
| Helvetica Neue / Light / 40 | 22 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#000000` | 207 | 76 |
| `#ffffff` | 197 | 96 |
| `#737373` | 182 | 182 |
| `#1bc47d` | 155 | 133 |
| `#18a300` | 48 | 0 |
| `#ff4a4a` | 46 | 10 |
| `#dadada` | 35 | 35 |
| `#ff00ff` | 31 | 0 |

### Screens

My Account (node 13715:138186)

![My Account](../screens/v1-dev-reputation/my-account-subscription--my-account.png)

Pricing desktop (node 22504:40874)

![Pricing desktop](../screens/v1-dev-reputation/my-account-subscription--pricing-desktop.png)

## Settings - Primary and Company admin

Page id: 13223:167699

Purpose (inferred from section and frame names): Admin settings for roles, users, locations, products and groups.

Instances: 9,424 all, 5,164 placed, 87 owners, 151 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| ROLES | 21573:80716 | SECTION | 24001x9225 |
| ROLES / Setting - Roles | 21573:80717 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:80833 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:80949 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:81074 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:81219 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:81364 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:81510 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:81679 | FRAME | 1728x1360 |
| ROLES / Setting - Roles | 21573:81825 | FRAME | 1728x1360 |
| USERS | 21573:83539 | SECTION | 22226x26826 |
| USERS / Setting - Users | 21573:83540 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:83658 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:83775 | FRAME | 1728x1360 |
| USERS / Users 19 | 21573:83893 | FRAME | 375x1288 |
| USERS / Setting - Users | 21573:84218 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:84361 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:84515 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:84633 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:84724 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:84867 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:84990 | FRAME | 1728x1360 |
| USERS / Setting - Users | 21573:85113 | FRAME | 1728x1360 |
| LOCATIONS | 21573:97713 | SECTION | 21912x22213 |
| LOCATIONS / Locations | 21573:97714 | FRAME | 1728x1486 |
| LOCATIONS / Locations | 21573:97833 | FRAME | 1728x1486 |
| LOCATIONS / Locations | 21573:97953 | FRAME | 1728x1486 |
| LOCATIONS / Locations | 21573:98072 | FRAME | 1728x1486 |
| LOCATIONS / Locations | 21573:98201 | FRAME | 1728x1486 |
| LOCATIONS / Locations | 21573:98330 | FRAME | 1728x1486 |
| LOCATIONS / Add new location | 21573:98473 | FRAME | 1728x1486 |
| LOCATIONS / Add new location | 21573:98602 | FRAME | 1728x1486 |
| LOCATIONS / Add new location | 21573:98730 | FRAME | 1728x1486 |
| LOCATIONS / Edit location + make it default | 21573:98850 | FRAME | 1728x1486 |
| LOCATIONS / Edit location + make it default | 21573:98970 | FRAME | 1728x1486 |
| LOCATIONS / Edit location + make it default | 21573:99090 | FRAME | 1728x1486 |
| PRODUCTS | 21573:105697 | SECTION | 24001x6195 |
| PRODUCTS / Products | 21573:105698 | FRAME | 1728x1360 |
| PRODUCTS / Products | 21573:105778 | FRAME | 1728x1360 |
| PRODUCTS / Products | 21573:105858 | FRAME | 1728x1360 |
| PRODUCTS / Products | 21573:105952 | FRAME | 1728x1360 |
| PRODUCTS / My Account | 21573:106047 | FRAME | 1728x2650 |
| PRODUCTS / Products | 21573:106256 | FRAME | 375x974 |
| PRODUCTS / Products | 21573:106402 | FRAME | 375x974 |
| PRODUCTS / Products | 21573:106549 | FRAME | 375x974 |
| PRODUCTS / Unlink user | 21573:106708 | FRAME | 375x785 |
| PRODUCTS / Users 21 | 21573:106773 | FRAME | 375x3920 |
| Groups | 21573:106984 | SECTION | 21912x9314 |
| Groups / Settings-Groups | 21573:106989 | FRAME | 1728x1463 |
| Groups / Settings-Groups | 21573:107098 | FRAME | 1728x1463 |
| Groups / Settings-Groups | 21573:107208 | FRAME | 1728x1463 |
| Groups / Settings-Groups | 21573:107318 | FRAME | 1728x1463 |
| Groups / Settings-Groups | 21573:107437 | FRAME | 1728x1463 |
| Groups / Settings-Groups | 21573:107547 | FRAME | 1728x1463 |
| Groups / Settings-Groups | 21573:107657 | FRAME | 1728x1535 |
| Groups / Settings-Groups | 21573:107782 | FRAME | 1728x1535 |

Note: ROLES has 26 children; the first 12 were read and text children are left out.

Note: USERS has 96 children; the first 12 were read and text children are left out.

Note: LOCATIONS has 45 children; the first 12 were read and text children are left out.

Note: Groups has 30 children; the first 12 were read and text children are left out.

1 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 3,066 | 1,406 | unattributed |
| `icons/brands` | 13224:102454 | COMPONENT_SET | `fd076a2e` | 970 | 658 | Obenan Design Kit |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 1,239 | 461 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 268 | 268 | unattributed |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 229 | 228 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 593 | 215 | Obenan Design Kit |
| `.row` | 13520:198210 | COMPONENT_SET | `3242af92` | 164 | 164 | unattributed |
| `locationsettings.row` | 14291:34266 | COMPONENT | `7f6f1188` | 156 | 156 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 141 | 141 | unattributed |
| `userroles.row` | 13486:42014 | COMPONENT | `cfa84768` | 140 | 140 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `userroles.row` | 13224:102491 | COMPONENT | `cfa84768` | 97 | 97 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `roles.row` | 13224:102596 | COMPONENT | `adc8f667` | 90 | 90 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `fields/field-icon` | 13224:102800 | COMPONENT_SET | `0ee777cd` | 86 | 86 | Obenan Design Kit |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 83 | 83 | unattributed |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 67 | 67 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 60 | 57 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 60 | 57 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 54 | 54 | unattributed |
| `.row/Location Row` | 12745:154193 | COMPONENT | `4aeb2c09` | 52 | 52 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 50 | 50 | Obenan Design Kit |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 47 | 47 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 46 | 46 | Obenan Design Kit |
| `.row` | 13224:103006 | COMPONENT_SET | `3242af92` | 42 | 42 | unattributed |
| `fields/field` | 13224:102648 | COMPONENT_SET | `d0a0f25d` | 38 | 38 | unattributed |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 87 | 37 | Obenan Design Kit |
| `Location Setting header` | 13224:102613 | COMPONENT | `b4d1d523` | 28 | 28 | unattributed |
| `User header` | 13888:153897 | COMPONENT_SET | `915872c8` | 26 | 26 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 26 | 26 | Obenan Design Kit |
| `tag_grey_small` | 161:18330 | COMPONENT_SET | `a11eff63` | 24 | 24 | unattributed |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 23 | 23 | unattributed |
| `elements/dropdown-2lines` | 13224:102619 | COMPONENT_SET | `ea53c495` | 22 | 22 | Obenan Design Kit |
| `Component 1` | 10020:4219 | COMPONENT_SET | `11a0b0cc` | 21 | 21 | unattributed |
| `User/roles Header Row` | 13486:41761 | COMPONENT | `c5aff119` | 20 | 20 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 20 | 20 | unattributed |
| `Products.row` | 13342:23413 | COMPONENT | `c53d657b` | 18 | 18 | local |
| `Toast` | 11307:53085 | COMPONENT_SET | `b802c655` | 16 | 16 | unattributed |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 16 | 16 | unattributed |
| `User/roles Header Row` | 13224:102412 | COMPONENT | `c5aff119` | 15 | 15 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `work_hours` | 161:18348 | COMPONENT | `74e166a0` | 14 | 14 | unattributed |
| `Location Settings Header Row` | 13342:25114 | COMPONENT | `c848d4e6` | 12 | 12 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `filter_checkbox` | 161:27102 | COMPONENT | `bbf66369` | 12 | 12 | unattributed |
| `radio_btn` | 11307:53146 | COMPONENT_SET | `f86a6c81` | 12 | 12 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Groups header` | 13520:198197 | COMPONENT | `5e3e2709` | 10 | 10 | unattributed |
| `.row` | 11921:55006 | COMPONENT_SET | `3242af92` | 9 | 9 | unattributed |
| `Roles header` | 13224:102551 | COMPONENT | `d85538be` | 9 | 9 | unattributed |
| `elements/dropdown-1line` | 13224:102834 | COMPONENT_SET | `ac9daf8f` | 8 | 8 | Obenan Design Kit |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 8 | 8 | unattributed |
| `roles Header Row` | 13224:102560 | COMPONENT | `d52d01c1` | 7 | 7 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Products.row` | 13224:102542 | COMPONENT | `4861562d` | 6 | 6 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 5 | 5 | unattributed |
| `.row` | 12976:111947 | COMPONENT_SET | `3242af92` | 4 | 4 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 4 | 4 | unattributed |
| `Products Header Row` | 13224:102517 | COMPONENT | `821d4638` | 4 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 4 | 4 | unattributed |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 3 | 3 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `tag_suggestion` | 161:18321 | COMPONENT_SET | `666dff0f` | 3 | 3 | unattributed |
| `tags/color` | 161:11857 | COMPONENT_SET | `565960f2` | 3 | 3 | unattributed |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 4 | 2 | unattributed |
| `roles Header Row` | 13342:31084 | COMPONENT | `d52d01c1` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `tag_grey_small_suggestion` | 161:18339 | COMPONENT_SET | `19f2e9aa` | 2 | 2 | unattributed |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 51 | 1 | Obenan Design Kit |
| `.row` | 11307:52729 | COMPONENT_SET | `3242af92` | 1 | 1 | unattributed |
| `Location Settings Header Row` | 13224:102682 | COMPONENT | `c848d4e6` | 1 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Location selection` | 20602:20341 | COMPONENT_SET | `0adb630f` | 1 | 1 | unattributed |
| `Toggle` | 10020:3883 | COMPONENT_SET | `58eef927` | 1 | 1 | unattributed |
| `check-circle` | 161:18310 | COMPONENT | `97765189` | 1 | 1 | unattributed |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 324 | 0 | unattributed |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 202 | 0 | Obenan Design Kit |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 162 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 92 | 0 | Obenan Design Kit |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 50 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 41 | 0 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 32 | 0 | Obenan Design Kit |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 30 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 27 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 18 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `controls/checkbox` | 161:27106 | COMPONENT_SET | `be3141ed` | 12 | 0 | unattributed |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 11 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `controls/checkbox` | 12493:142560 | COMPONENT_SET | `56f5a096` | 6 | 0 | Obenan Design Kit |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 4 | 0 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 4 | 0 | unattributed |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 3 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Configuration` | 10020:3814 | COMPONENT_SET | `8baf4522` | 1 | 0 | unattributed |
| `DefaultCursor` | 10020:3776 | COMPONENT_SET | `0778a00e` | 1 | 0 | unattributed |
| `Interactable` | 10020:3821 | COMPONENT_SET | `88fe0b3e` | 1 | 0 | unattributed |
| `Knob` | 10020:3837 | COMPONENT_SET | `d268b94a` | 1 | 0 | unattributed |
| `StateLayerMode/Default` | 10020:3803 | COMPONENT_SET | `84852071` | 1 | 0 | unattributed |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `Body S Small Caps` | 4,466 | remote |
| `14 regular` | 2,347 | remote |
| `16 regular` | 1,188 | remote |
| `12 regular` | 494 | remote |
| `Body XS Capslock` | 322 | remote |
| `Body M Small Caps` | 243 | remote |
| `14 CAP` | 241 | remote |
| `32 light` | 195 | remote |
| `56 light` | 82 | remote |
| `H6` | 64 | remote |
| `Body/BodySmall` | 37 | remote |
| `H5` | 36 | remote |
| `10 regular` | 17 | remote |
| `Body/BodyLarge` | 8 | remote |
| `Body/BodyMedium` | 8 | remote |
| `48 light` | 6 | remote |
| `Headers/H5` | 5 | remote |
| `Caption/CaptionMedium` | 3 | remote |
| `Headers/H3` | 3 | remote |
| `Headers/H4` | 2 | remote |
| `H3` | 1 | remote |

### Unstyled text

738 of 10,511 text nodes have no text style (667 outside instances); 5 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 217 |
| mixed / 17 | 84 |
| mixed / 15 | 84 |
| SF Pro Display / Regular / 18 | 84 |
| mixed / 11 | 78 |
| SF Pro Text / Regular / 13 | 69 |
| Helvetica Neue / Light / 150 | 28 |
| Helvetica Neue / Light / 40 | 19 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#000000` | 2,345 | 770 |
| `#ffffff` | 1,511 | 660 |
| `#737373` | 588 | 588 |
| `#dadada` | 588 | 588 |
| `#007aff` | 420 | 420 |
| `#fffefb` | 336 | 336 |
| `#fbbc05` | 310 | 0 |
| `#ea4335` | 310 | 0 |

### Screens

Locations (node 21573:97714)

![Locations](../screens/v1-dev-reputation/settings--locations.png)

Setting - Roles (node 21573:80717)

![Setting - Roles](../screens/v1-dev-reputation/settings--setting-roles.png)

## Home page (AKA Insights)

Page id: 14275:26615

Purpose (inferred from section and frame names): Insights home page variants: good news, bad news, empty and complete states.

Instances: 395 all, 247 placed, 31 owners, 51 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Homepage Desktop - Good news | 14277:486 | FRAME | 1728x2609 |
| Homepage Desktop - Empty state | 14277:2556 | FRAME | 1728x1368 |
| Homepage Desktop - Bad news (if any) | 14277:1279 | FRAME | 1728x2609 |
| Homepage Desktop - Bad news (if any) | 14314:17261 | FRAME | 1728x2609 |
| Homepage Desktop - Bad news (if any) | 22101:213245 | FRAME | 1728x2609 |
| Google acount screen | 14277:40773 | FRAME | 1707x873 |
| Homepage Desktop - empty state | 14985:12363 | FRAME | 1728x2609 |
| Tasks | 15654:121676 | FRAME | 1728x1535 |
| My Account | 17865:62005 | FRAME | 1728x2650 |
| Q&A | 22101:208636 | FRAME | 375x1407 |
| Q&A | 22101:208806 | FRAME | 375x1407 |
| Homepage Desktop - Complete | 22101:209864 | FRAME | 375x5392 |

2 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 106 | 106 | Obenan Design Kit |
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 49 | 36 | unattributed |
| `.row` | 13224:103006 | COMPONENT_SET | `3242af92` | 33 | 33 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 43 | 10 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 8 | 8 | unattributed |
| `G-264` | 17865:61444 | COMPONENT | `4f1ffba1` | 6 | 6 | unattributed |
| `G-301` | 21936:32173 | COMPONENT | `9d089fc6` | 6 | 6 | unattributed |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 6 | 6 | Obenan Design Kit |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 6 | 6 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 6 | 6 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 3 | 3 | unattributed |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 3 | 3 | unattributed |
| `fields/field-icon` | 13224:102800 | COMPONENT_SET | `0ee777cd` | 3 | 3 | Obenan Design Kit |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 57 | 2 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 3 | 2 | Obenan Design Kit |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 2 | 2 | Obenan Design Kit |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 2 | 2 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 2 | 2 | Obenan Design Kit |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 1 | 1 | unattributed |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 1 | 1 | unattributed |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 1 | 1 | unattributed |
| `fields/field` | 13224:102648 | COMPONENT_SET | `d0a0f25d` | 1 | 1 | unattributed |
| `ws_nav` | 21936:15694 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 29 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 4 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 3 | 0 | Obenan Design Kit |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 2 | 0 | Obenan Design Kit |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 2 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 2 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 2 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 2 | 0 | unattributed |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `Body/BodySmall` | 98 | remote |
| `16 regular` | 88 | remote |
| `Body S Small Caps` | 81 | remote |
| `Body/BodyLarge` | 76 | remote |
| `Body/BodyMedium` | 71 | remote |
| `Caption/CaptionMedium` | 55 | remote |
| `12 regular` | 38 | remote |
| `Headers/H3` | 37 | remote |
| `Headers/H1` | 36 | remote |
| `14 regular` | 27 | remote |
| `Headers/H5` | 22 | remote |
| `32 light` | 17 | remote |
| `Body S Capslock` | 9 | remote |
| `56 light` | 8 | remote |
| `14 CAP` | 3 | remote |
| `H1` | 1 | local |

### Unstyled text

71 of 744 text nodes have no text style (70 outside instances); 6 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Light / 100 | 36 |
| mixed / 17 | 8 |
| SF Pro Text / Regular / 13 | 7 |
| Helvetica Neue / Regular / 14 | 6 |
| mixed / 15 | 3 |
| SF Pro Display / Regular / 18 | 3 |
| Helvetica Neue / Light / mixed | 2 |
| mixed / 11 | 1 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#737373` | 56 | 56 |
| `#ffffff` | 52 | 39 |
| `#000000` | 41 | 40 |
| `#f7f7f7` | 36 | 36 |
| `#dadada` | 21 | 21 |
| `#007aff` | 15 | 15 |
| `#fffefb` | 12 | 12 |
| `#ff00ff` | 11 | 0 |

### Screens

Homepage Desktop - Empty state (node 14277:2556)

![Homepage Desktop - Empty state](../screens/v1-dev-reputation/home-insights--homepage-desktop-empty-state.png)

Homepage Desktop - Good news (node 14277:486)

![Homepage Desktop - Good news](../screens/v1-dev-reputation/home-insights--homepage-desktop-good-news.png)

## Discoverability

Page id: 13226:35305

Purpose (inferred from section and frame names): Discoverability overview, keyword editing and the not-connected-to-Google initial state.

Instances: 1,415 all, 883 placed, 34 owners, 45 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Discoverability | 13227:59215 | FRAME | 1728x7663 |
| Discoverability | 13227:60192 | FRAME | 1728x7663 |
| Discoverability-Edit-Keywords | 13228:3832 | FRAME | 1728x1150 |
| Discoverability-Edit-Keywords | 13228:4831 | FRAME | 1728x1150 |
| Discoverability-Edit-Keywords | 13228:5838 | FRAME | 1728x1150 |
| Discoverability | 13525:63641 | FRAME | 1728x6038 |
| Discoverability | 13526:64738 | FRAME | 1728x6038 |
| Not connected to google - initial user | 13526:65455 | FRAME | 1280x246 |
| Not connected to google - initial user | 13526:65483 | FRAME | 1280x246 |
| Not connected to google - initial user | 13526:65511 | FRAME | 1280x228 |
| Not connected to google - initial user | 13526:65559 | FRAME | 1460x490 |
| Not connected to google - initial user | 13526:65581 | FRAME | 1474x558 |
| Discoverability | 21963:12500 | FRAME | 375x9102 |

8 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 634 | 393 | unattributed |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 205 | 205 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 43 | 43 | unattributed |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 40 | 40 | Obenan Design Kit |
| `.row` | 13224:103006 | COMPONENT_SET | `3242af92` | 30 | 30 | unattributed |
| `.row/Campaign_row` | 13226:35306 | COMPONENT | `98c3a55d` | 24 | 24 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `tags/color` | 161:11857 | COMPONENT_SET | `565960f2` | 24 | 24 | unattributed |
| `Reviews header` | 11926:115672 | COMPONENT | `630620b4` | 21 | 21 | unattributed |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 16 | 16 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 195 | 15 | unattributed |
| `Tasks header/Campaigns table header` | 12493:142151 | COMPONENT | `740eb3c0` | 12 | 12 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/brands` | 12493:142209 | COMPONENT_SET | `fd076a2e` | 12 | 12 | Obenan Design Kit |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 10 | 10 | Obenan Design Kit |
| `buttons/icon-36` | 21963:2777 | COMPONENT_SET | `19fa0c98` | 10 | 10 | Obenan Design Kit |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 8 | 8 | unattributed |
| `.row` | 21936:15822 | COMPONENT_SET | `3242af92` | 6 | 6 | unattributed |
| `Tooltip` | 11926:115804 | COMPONENT_SET | `a9286398` | 4 | 4 | unattributed |
| `Component 1` | 10020:4219 | COMPONENT_SET | `11a0b0cc` | 3 | 3 | unattributed |
| `Toggle` | 10020:3883 | COMPONENT_SET | `58eef927` | 3 | 3 | unattributed |
| `Reviews table header` | 11926:115687 | COMPONENT_SET | `133371a4` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 1 | 1 | unattributed |
| `ws_nav` | 21936:15694 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `icons/platforms` | 12296:127424 | COMPONENT_SET | `24387dd4` | 36 | 0 | Obenan Design Kit |
| `icons/brands` | 13224:102454 | COMPONENT_SET | `fd076a2e` | 24 | 0 | Obenan Design Kit |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 23 | 0 | Obenan Design Kit |
| `icons/icons` | 21963:2636 | COMPONENT_SET | `077d9ae8` | 10 | 0 | Obenan Design Kit |
| `Configuration` | 10020:3814 | COMPONENT_SET | `8baf4522` | 3 | 0 | unattributed |
| `DefaultCursor` | 10020:3776 | COMPONENT_SET | `0778a00e` | 3 | 0 | unattributed |
| `Interactable` | 10020:3821 | COMPONENT_SET | `88fe0b3e` | 3 | 0 | unattributed |
| `Knob` | 10020:3837 | COMPONENT_SET | `d268b94a` | 3 | 0 | unattributed |
| `StateLayerMode/Default` | 10020:3803 | COMPONENT_SET | `84852071` | 3 | 0 | unattributed |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 1 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 1 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 1 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `14 regular` | 628 | remote |
| `Body S Small Caps` | 350 | remote |
| `12 regular` | 182 | remote |
| `16 regular` | 149 | remote |
| `Caption/CaptionMedium` | 73 | remote |
| `32 light` | 71 | remote |
| `Body/BodyLarge` | 52 | remote |
| `14 CAP` | 51 | remote |
| `H5` | 49 | remote |
| `Body/BodyMedium` | 46 | remote |
| `48 light` | 46 | remote |
| `Headers/H5` | 28 | remote |
| `Body S Capslock` | 20 | remote |
| `Body/BodySmall` | 12 | remote |
| `H6` | 12 | remote |
| `56 light` | 7 | remote |
| `H4` | 7 | remote |
| `Body M Small Caps` | 2 | remote |
| `Headers/H3` | 1 | remote |
| `Headers/H4` | 1 | remote |

### Unstyled text

193 of 2,024 text nodes have no text style (113 outside instances); 44 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 84 |
| Helvetica Neue / Light / 56 | 45 |
| Helvetica Neue / Light / 100 | 20 |
| SF Pro Text / Regular / 13 | 7 |
| mixed / 17 | 7 |
| Helvetica Neue / Bold / 56 | 6 |
| Helvetica Neue / Regular / 16 | 6 |
| Helvetica / Regular / 56 | 5 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 535 | 289 |
| `#000000` | 408 | 126 |
| `#d3d3e1` | 264 | 264 |
| `#ff00ff` | 206 | 0 |
| `#0c3b7c` | 72 | 0 |
| `#737373` | 49 | 49 |
| `#1bc47d` | 38 | 12 |
| `#00bafc` | 36 | 0 |

### Screens

Discoverability (node 13227:59215)

![Discoverability](../screens/v1-dev-reputation/discoverability--discoverability.png)

Discoverability-Edit-Keywords (node 13228:3832)

![Discoverability-Edit-Keywords](../screens/v1-dev-reputation/discoverability--edit-keywords.png)

## Reputation overview

Page id: 14485:55483

Purpose (inferred from section and frame names): Reputation overview screen, its empty state and onboarding.

Instances: 479 all, 222 placed, 31 owners, 51 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Reputation empty in state | 14491:111279 | FRAME | 1728x4642 |
| Reputation Overview Screen | 21963:2793 | FRAME | 1728x5234 |
| Onboarding | 21963:3177 | FRAME | 375x5323 |

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 170 | 100 | unattributed |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 28 | 24 | Obenan Design Kit |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 20 | 18 | unattributed |
| `.row` | 21936:15822 | COMPONENT_SET | `3242af92` | 16 | 16 | unattributed |
| `G-301` | 21936:32173 | COMPONENT | `9d089fc6` | 12 | 12 | unattributed |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 12 | 12 | unattributed |
| `.rowmobile` | 20602:27012 | COMPONENT | `758b09c6` | 6 | 6 | local |
| `buttons/icon-36` | 21963:2777 | COMPONENT_SET | `19fa0c98` | 6 | 6 | Obenan Design Kit |
| `tags/color` | 161:11857 | COMPONENT_SET | `565960f2` | 15 | 5 | unattributed |
| `Reviews header` | 11926:115672 | COMPONENT | `630620b4` | 4 | 4 | unattributed |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 3 | 3 | unattributed |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 3 | 3 | unattributed |
| `Keywords performance cloud` | 14537:2213 | COMPONENT | `5e9fffdf` | 2 | 2 | unattributed |
| `Rating distribution over time` | 14537:2497 | COMPONENT_SET | `d5e98b69` | 2 | 2 | unattributed |
| `Reputation` | 14485:55767 | COMPONENT | `621787ef` | 2 | 2 | unattributed |
| `Tasks header` | 12606:34405 | COMPONENT_SET | `204f7d3d` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Tasks columns mobile` | 20602:26969 | COMPONENT | `b6b83458` | 1 | 1 | local |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 1 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Tasks table header` | 14485:55689 | COMPONENT_SET | `7d8971e0` | 1 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 1 | 1 | Obenan Design Kit |
| `ws_nav` | 21936:15694 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 110 | 0 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 16 | 0 | Obenan Design Kit |
| `icons/platforms` | 12296:127424 | COMPONENT_SET | `24387dd4` | 12 | 0 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 7 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 7 | 0 | Obenan Design Kit |
| `btn` | 10109:37753 | COMPONENT_SET | `e6c0ccc8` | 6 | 0 | Obenan Design Kit |
| `icons/icons` | 21963:2636 | COMPONENT_SET | `077d9ae8` | 6 | 0 | Obenan Design Kit |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 4 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 2 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 1 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `14 regular` | 105 | remote |
| `12 regular` | 99 | remote |
| `10 regular` | 60 | remote |
| `Body S Small Caps` | 52 | remote |
| `Caption/CaptionMedium` | 48 | remote |
| `16 regular` | 32 | remote |
| `Body/BodySmall` | 31 | remote |
| `Body/BodyMedium` | 27 | remote |
| `Headers/H5` | 17 | remote |
| `Body/BodyLarge` | 17 | remote |
| `32 light` | 12 | remote |
| `48 light` | 10 | remote |
| `H5` | 7 | remote |
| `H6` | 3 | remote |
| `14 CAP` | 3 | remote |
| `56 light` | 2 | remote |
| `Headers/H3` | 1 | remote |
| `Headers/H4` | 1 | remote |

### Unstyled text

81 of 629 text nodes have no text style (17 outside instances); 21 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 64 |
| Helvetica Neue / Light / 100 | 12 |
| Helvetica / Regular / 56 | 3 |
| mixed / 15 | 1 |
| SF Pro Display / Regular / 18 | 1 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 76 | 39 |
| `#000000` | 65 | 34 |
| `#ff784b` | 42 | 21 |
| `#92c622` | 42 | 21 |
| `#ff4a4a` | 24 | 12 |
| `#0c3b7c` | 24 | 0 |
| `#ff00ff` | 21 | 0 |
| `#f7f7f7` | 12 | 12 |

### Screens

Reputation empty in state (node 14491:111279)

![Reputation empty in state](../screens/v1-dev-reputation/reputation-overview--reputation-empty-state.png)

Reputation Overview Screen (node 21963:2793)

![Reputation Overview Screen](../screens/v1-dev-reputation/reputation-overview--reputation-overview-screen.png)

## Emotion AI

Page id: 14485:76033

Purpose (inferred from section and frame names): Emotion AI analysis screens with location and group views, plus page-local components.

Instances: 2,125 all, 521 placed, 66 owners, 107 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Components for emotion ai | 22098:57272 | FRAME | 1728x7355 |
| Components for emotion ai | 22098:57415 | FRAME | 1728x7355 |
| Components for emotion ai | 22098:57580 | FRAME | 1728x7425 |
| Components for emotion ai | 22098:57696 | FRAME | 1728x1024 |
| Emotion AI | 22098:57814 | FRAME | 1728x1332 |
| Emotion AI | 22098:57879 | FRAME | 1728x1332 |
| Emotion AI | 22098:57944 | FRAME | 1728x1332 |
| Emotion AI | 22098:58010 | FRAME | 1728x1332 |
| Emotion AI | 22098:58086 | FRAME | 375x1029 |
| Emotion AI | 22098:58170 | FRAME | 375x1029 |
| Emotion AI | 22098:58237 | FRAME | 375x1029 |
| Emotion AI | 22098:58312 | FRAME | 375x1029 |
| Locations | 22098:58388 | FRAME | 1728x1535 |
| Groups | 22098:58516 | FRAME | 1728x1535 |
| Google acount screen | 22098:58644 | FRAME | 1707x873 |
| Tasks | 22098:58646 | FRAME | 1728x1535 |
| Emotion AI | 22098:58767 | FRAME | 375x10589 |
| Emotion AI | 22098:59283 | FRAME | 375x10589 |
| Emotion AI | 22098:59799 | FRAME | 375x10589 |
| Emotion AI | 22098:60232 | FRAME | 375x1761 |
| Emotion AI | 22098:60368 | FRAME | 375x1782 |
| Add Auto Response Rule | 22098:60494 | FRAME | 375x1646 |
| Emotion AI | 22098:60619 | FRAME | 375x938 |

6 top-level text annotations on the canvas are left out.

### Local components defined on this page (1, 0 sets)

| Name | Node id | Type |
|---|---|---|
| `Reputation` | 22098:57388 | COMPONENT |

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 1,030 | 87 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 79 | 51 | unattributed |
| `.row` | 13224:103006 | COMPONENT_SET | `3242af92` | 28 | 28 | unattributed |
| `.row/Location Row` | 12745:154193 | COMPONENT | `4aeb2c09` | 26 | 26 | unattributed |
| `Action Row` | 14537:3352 | COMPONENT | `aa6925a4` | 24 | 24 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 21 | 20 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Impression Row` | 14537:3343 | COMPONENT | `ff69fdae` | 18 | 18 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 17 | 16 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 16 | 16 | unattributed |
| `tags/color` | 161:11857 | COMPONENT_SET | `565960f2` | 80 | 15 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 35 | 15 | unattributed |
| `.row` | 14479:59416 | COMPONENT_SET | `3242af92` | 14 | 14 | unattributed |
| `graph/table selector` | 14537:1887 | COMPONENT | `27ef7f56` | 13 | 13 | unattributed |
| `Rating Variance` | 14537:1889 | COMPONENT_SET | `410bc8a5` | 12 | 12 | unattributed |
| `.row` | 11921:55006 | COMPONENT_SET | `3242af92` | 9 | 9 | unattributed |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 11 | 8 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 10 | 8 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Graph` | 14740:82760 | COMPONENT_SET | `c6509241` | 8 | 8 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 8 | 8 | unattributed |
| `Channel performance statistics` | 14537:2417 | COMPONENT | `98084ce8` | 7 | 7 | unattributed |
| `Rating distribution over time` | 14537:2497 | COMPONENT_SET | `d5e98b69` | 7 | 7 | unattributed |
| `Reviews Rating Breakdown` | 14537:2825 | COMPONENT | `d9febbe1` | 7 | 7 | unattributed |
| `Reviews Rating Breakdown` | 14537:2960 | COMPONENT | `863501ce` | 7 | 7 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 148 | 6 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 10 | 6 | Obenan Design Kit |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 6 | 6 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 45 | 5 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 10 | 5 | Obenan Design Kit |
| `Keywords performance cloud` | 14537:2213 | COMPONENT | `5e9fffdf` | 5 | 5 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 5 | 5 | Obenan Design Kit |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 59 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 36 | 4 | unattributed |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 6 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 6 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 12976:111947 | COMPONENT_SET | `3242af92` | 4 | 4 | unattributed |
| `Keywords performance cloud` | 14537:3095 | COMPONENT | `ef64922a` | 4 | 4 | unattributed |
| `buttons/text-56-circle` | 11926:115819 | COMPONENT_SET | `969e72ba` | 4 | 4 | unattributed |
| `tags/editlocation` | 14537:3361 | COMPONENT | `10522c49` | 4 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 21 | 3 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 3 | 3 | unattributed |
| `Reputation` | 22098:57388 | COMPONENT | `207ca8d9` | 3 | 3 | local |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 3 | 3 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 3 | 3 | Obenan Design Kit |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Location selection` | 20602:20341 | COMPONENT_SET | `0adb630f` | 2 | 2 | unattributed |
| `Toast` | 11307:53085 | COMPONENT_SET | `b802c655` | 2 | 2 | unattributed |
| `tag_big` | 14537:3440 | COMPONENT_SET | `ec3706a7` | 2 | 2 | Obenan Design Kit |
| `SegmentedControl` | 14537:1865 | COMPONENT_SET | `38e473b5` | 14 | 1 | unattributed |
| `.row` | 11307:52729 | COMPONENT_SET | `3242af92` | 1 | 1 | unattributed |
| `Reviews Modal` | 14537:3371 | COMPONENT | `9d960ec6` | 1 | 1 | unattributed |
| `Reviews and Average Ratings Graph` | 14537:1659 | COMPONENT | `c9c18de6` | 1 | 1 | unattributed |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 36 | 0 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 36 | 0 | unattributed |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 29 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 27 | 0 | unattributed |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 24 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `radio_btn` | 11307:53146 | COMPONENT_SET | `f86a6c81` | 20 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 13 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 7 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 6 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 6 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 5 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 5 | 0 | Obenan Design Kit |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 5 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 5 | 0 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 4 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `12 regular` | 695 | remote |
| `14 regular` | 635 | remote |
| `Body S Small Caps` | 305 | remote |
| `10 regular` | 293 | remote |
| `16 regular` | 293 | remote |
| `Caption/CaptionMedium` | 60 | remote |
| `32 light` | 45 | remote |
| `Body M Small Caps` | 38 | remote |
| `Headers/H5` | 30 | remote |
| `Body/BodyMedium` | 27 | remote |
| `H4` | 13 | remote |
| `H6` | 12 | remote |
| `Typography/CaptionMedium` | 7 | remote |
| `Typography/CaptionMedium` | 7 | remote |
| `14 CAP` | 6 | remote |
| `Body/BodySmall` | 5 | remote |
| `56 light` | 4 | remote |
| `Body S Small Caps` | 4 | remote |
| `H5` | 3 | remote |

### Unstyled text

115 of 3,166 text nodes have no text style (55 outside instances); 569 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 12 | 28 |
| Helvetica Neue / Regular / 14 | 28 |
| mixed / 17 | 11 |
| mixed / 15 | 11 |
| SF Pro Display / Regular / 18 | 11 |
| mixed / 11 | 9 |
| SF Pro Text / Regular / 13 | 8 |
| Helvetica Neue / Regular / 100 | 3 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ff4a4a` | 411 | 0 |
| `#1bc47d` | 276 | 6 |
| `#ffffff` | 246 | 132 |
| `#000000` | 237 | 125 |
| `#d3d3e1` | 99 | 99 |
| `#ff784b` | 90 | 0 |
| `#92c622` | 90 | 0 |
| `#737373` | 77 | 77 |

### Screens

Emotion AI (node 22098:58086)

![Emotion AI](../screens/v1-dev-reputation/emotion-ai--emotion-ai-mobile.png)

Emotion AI (node 22098:57814)

![Emotion AI](../screens/v1-dev-reputation/emotion-ai--emotion-ai.png)

## Reputation - Tasks

Page id: 11305:52526

Purpose (inferred from section and frame names): Review tasks list, filters, task editing and auto rule creation and bulk delete flows.

Instances: 9,499 all, 1,708 placed, 63 owners, 105 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Tasks | 20602:20426 | SECTION | 16560x20989 |
| Tasks / Bulk deleting tasks | 20602:20427 | SECTION | 4646x1850 |
| Tasks / Create Tasks Rule From Task Dashboard | 20602:20972 | SECTION | 11435x1984 |
| Tasks / Create Tasks Rule From Rule Dashboard | 20602:22181 | SECTION | 11435x2153 |
| Tasks / Editing task, adding reply if no auto ru | 20602:23412 | SECTION | 16221x1969 |
| Tasks / If auto rule exists user cant reply | 20602:25722 | FRAME | 1728x1548 |
| Tasks / Tasks Opened filters | 20602:25947 | FRAME | 1728x2146 |
| Tasks / Tasks | 20602:26049 | FRAME | 1728x1483 |
| Tasks / Tasks | 20602:26116 | FRAME | 1728x1317 |
| Tasks / Tasks | 20602:26181 | FRAME | 1728x1223 |
| Tasks / Tasks | 20602:26366 | FRAME | 1728x1531 |
| Tasks / Tasks | 20602:26478 | FRAME | 1728x1531 |
| Tasks / Filter Setup | 20602:26581 | SECTION | 7137x1843 |

Note: Tasks has 20 children; the first 12 were read and text children are left out.

1 top-level text annotations on the canvas are left out.

### Local components defined on this page (2, 0 sets)

| Name | Node id | Type |
|---|---|---|
| `Tasks columns mobile` | 20602:26969 | COMPONENT |
| `.rowmobile` | 20602:27012 | COMPONENT |

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `.row` | 11307:52729 | COMPONENT_SET | `3242af92` | 381 | 381 | unattributed |
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 1,315 | 327 | unattributed |
| `.rowmobile` | 20602:27012 | COMPONENT | `758b09c6` | 168 | 168 | local |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 145 | 145 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 94 | 94 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 2,780 | 65 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 90 | 64 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 228 | 50 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 19080:22879 | COMPONENT_SET | `3242af92` | 48 | 48 | unattributed |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 40 | 29 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 29 | 29 | Obenan Design Kit |
| `.row/Location Row` | 12745:154193 | COMPONENT | `4aeb2c09` | 26 | 26 | unattributed |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 26 | 26 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row mobile` | 20602:20379 | COMPONENT | `3cd0d5d5` | 20 | 20 | unattributed |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 35 | 17 | Obenan Design Kit |
| `x-close` | 20602:20336 | COMPONENT | `447fac0c` | 16 | 16 | unattributed |
| `Cursors / Figma` | 10196:61608 | COMPONENT_SET | `eec608d5` | 15 | 15 | unattributed |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 13 | 13 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 13 | 13 | Obenan Design Kit |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 20 | 12 | unattributed |
| `Chrome Navbar - Mac/Windows` | 20602:19904 | COMPONENT_SET | `6aa1c679` | 12 | 12 | unattributed |
| `Tasks columns mobile` | 20602:26969 | COMPONENT | `b6b83458` | 12 | 12 | local |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 12 | 12 | unattributed |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 12 | 12 | unattributed |
| `Tasks columns` | 11307:52977 | COMPONENT | `1622a169` | 11 | 11 | unattributed |
| `Checkbox/Variant2` | 11307:53049 | COMPONENT | `ac6b2725` | 10 | 10 | unattributed |
| `Tasks header` | 12606:34405 | COMPONENT_SET | `204f7d3d` | 10 | 10 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Auto reply rules, reviews` | 13366:118577 | COMPONENT_SET | `c7b49418` | 9 | 9 | local |
| `.row` | 12976:111947 | COMPONENT_SET | `3242af92` | 8 | 8 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 8 | 8 | unattributed |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 8 | 8 | unattributed |
| `Home Indicator` | 20602:20421 | COMPONENT_SET | `10669dfa` | 6 | 6 | unattributed |
| `Small-components/Buttons/Primary/Large` | 20602:20410 | COMPONENT | `7e8f4f29` | 6 | 6 | unattributed |
| `back` | 20602:20414 | COMPONENT | `7028513d` | 6 | 6 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 1,011 | 5 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Location selection` | 20602:20341 | COMPONENT_SET | `0adb630f` | 4 | 4 | unattributed |
| `Toast` | 11307:53085 | COMPONENT_SET | `b802c655` | 4 | 4 | unattributed |
| `Pagination Mobile` | 20602:20394 | COMPONENT | `5a3bd495` | 2 | 2 | unattributed |
| `Tasks table header` | 19080:23059 | COMPONENT_SET | `7d8971e0` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `btn` | 10109:37753 | COMPONENT_SET | `e6c0ccc8` | 496 | 1 | Obenan Design Kit |
| `Auto task table header` | 11926:115865 | COMPONENT | `4441bf43` | 1 | 1 | unattributed |
| `Auto task table header mobile` | 20602:20348 | COMPONENT | `e23d8200` | 1 | 1 | unattributed |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 522 | 0 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 504 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 320 | 0 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 201 | 0 | Obenan Design Kit |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 200 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 129 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/nested-selection` | 13224:102366 | COMPONENT_SET | `90f3a370` | 91 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 68 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 48 | 0 | Obenan Design Kit |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 48 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 25 | 0 | Obenan Design Kit |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 24 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 23 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 20 | 0 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 20 | 0 | unattributed |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 19 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 19 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 18 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 18 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 18 | 0 | Obenan Design Kit |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 11 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `Body S Small Caps` | 954 | remote |
| `Body/BodySmall` | 559 | remote |
| `14 regular` | 425 | remote |
| `16 regular` | 405 | remote |
| `Body M Small Caps` | 255 | remote |
| `12 regular` | 164 | remote |
| `14 CAP` | 64 | remote |
| `H6` | 54 | remote |
| `32 light` | 39 | remote |
| `56 light` | 23 | remote |
| `Body XS Small Caps` | 16 | remote |
| `Headers/H1` | 11 | remote |
| `Display/DisplaySmall` | 11 | remote |
| `Default/Regular/Body` | 6 | remote |

### Unstyled text

2,572 of 5,558 text nodes have no text style (166 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 2,389 |
| Helvetica Neue / Regular / 12 | 30 |
| Helvetica Neue / Regular / 13 | 29 |
| mixed / 17 | 29 |
| mixed / 15 | 29 |
| SF Pro Display / Regular / 18 | 29 |
| mixed / 11 | 23 |
| Helvetica Neue / Regular / 16 | 12 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 654 | 259 |
| `#000000` | 556 | 334 |
| `#737373` | 203 | 203 |
| `#dadada` | 203 | 203 |
| `#007aff` | 145 | 145 |
| `#fffefb` | 116 | 116 |
| `#ff00ff` | 58 | 0 |
| `#6e6761` | 58 | 58 |

### Screens

If auto rule exists user cant reply (node 20602:25722)

![If auto rule exists user cant reply](../screens/v1-dev-reputation/reputation-tasks--auto-rule-exists-no-reply.png)

Tasks (node 20602:26049)

![Tasks](../screens/v1-dev-reputation/reputation-tasks--tasks-empty-state.png)

## Reports

Page id: 14479:59402

Purpose (inferred from section and frame names): Generate report flow for the report, reviews and Emotion AI report types.

Instances: 3,700 all, 1,497 placed, 57 owners, 91 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Generate Report | 21940:7213 | SECTION | 47351x15754 |
| Generate Report / Report | 21940:7214 | FRAME | 1728x1500 |
| Generate Report / Reviews | 21940:7329 | FRAME | 1728x1500 |
| Generate Report / Emotion ai | 21940:7444 | FRAME | 1728x1500 |
| Generate Report / Emotion ai | 21940:7550 | FRAME | 1728x1553 |
| Generate Report / Emotion ai | 21940:7695 | FRAME | 1728x1734 |
| Generate Report / Emotion ai | 21940:7811 | FRAME | 1728x1693 |
| Generate Report / Emotion ai | 21940:7944 | FRAME | 1728x1863 |
| Generate Report / Report | 21940:8099 | FRAME | 1728x1500 |
| Generate Report / Reviews | 21940:8204 | FRAME | 1728x1771 |
| Generate Report / Reviews | 21940:8316 | FRAME | 1728x1765 |
| Generate Report / Reviews | 21940:8453 | FRAME | 1728x1765 |
| Generate Report / Reviews | 21940:8589 | FRAME | 1728x1765 |

Note: Generate Report has 77 children; the first 12 were read and text children are left out.

### Local components defined on this page (3, 0 sets)

| Name | Node id | Type |
|---|---|---|
| `Location Settings Header Row` | 21940:10291 | COMPONENT |
| `locationsettings.row` | 21940:10321 | COMPONENT |
| `Frame 2117129780` | 21940:11308 | COMPONENT |

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 828 | 246 | unattributed |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 224 | 224 | unattributed |
| `elements/dropdown-2lines` | 13224:102619 | COMPONENT_SET | `ea53c495` | 192 | 192 | Obenan Design Kit |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 590 | 150 | unattributed |
| `.row` | 18849:42275 | COMPONENT_SET | `3242af92` | 90 | 90 | unattributed |
| `controls/checkbox` | 12493:142560 | COMPONENT_SET | `56f5a096` | 66 | 66 | Obenan Design Kit |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 61 | 61 | unattributed |
| `.rowmobile` | 21940:7189 | COMPONENT | `71b2443a` | 52 | 52 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 35 | 35 | Obenan Design Kit |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 234 | 32 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Discoverability` | 13366:106422 | COMPONENT | `cd6a50cd` | 30 | 30 | local |
| `icons/brands` | 11921:54948 | COMPONENT_SET | `fd076a2e` | 30 | 30 | Obenan Design Kit |
| `controls/radio_box` | 14479:59405 | COMPONENT_SET | `543db9be` | 28 | 28 | unattributed |
| `fields/field` | 13224:102648 | COMPONENT_SET | `d0a0f25d` | 28 | 28 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 26 | 26 | unattributed |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 32 | 25 | unattributed |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 21 | 21 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 144 | 20 | Obenan Design Kit |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 19 | 17 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Frame 2117129780` | 21940:11308 | COMPONENT | `c5724d87` | 17 | 17 | local |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 17 | 15 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 43 | 8 | Obenan Design Kit |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 16 | 8 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 8 | 8 | unattributed |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 8 | 8 | unattributed |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 8 | 8 | Obenan Design Kit |
| `only top reviews` | 14479:59403 | COMPONENT | `a6bd7ac2` | 7 | 7 | unattributed |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 35 | 5 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 8 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 8 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 4 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Location selection` | 21940:7139 | COMPONENT_SET | `0adb630f` | 4 | 4 | unattributed |
| `Tasks columns mobile` | 21940:7146 | COMPONENT | `8cd55d4c` | 4 | 4 | unattributed |
| `Tooltip` | 11926:115804 | COMPONENT_SET | `a9286398` | 4 | 4 | unattributed |
| `locationsettings.row` | 21940:10321 | COMPONENT | `6759f1f8` | 4 | 4 | local |
| `Auto reply rules, reviews` | 13366:118577 | COMPONENT_SET | `c7b49418` | 3 | 3 | local |
| `Reviews header` | 11926:115672 | COMPONENT | `630620b4` | 3 | 3 | unattributed |
| `Reviews table header` | 11926:115687 | COMPONENT_SET | `133371a4` | 3 | 3 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Tasks header` | 12606:34405 | COMPONENT_SET | `204f7d3d` | 3 | 3 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 184 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 92 | 0 | unattributed |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 64 | 0 | Obenan Design Kit |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 61 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `btn` | 10109:37753 | COMPONENT_SET | `e6c0ccc8` | 52 | 0 | Obenan Design Kit |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 52 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 52 | 0 | Obenan Design Kit |
| `icons/platforms` | 12296:127424 | COMPONENT_SET | `24387dd4` | 36 | 0 | Obenan Design Kit |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 35 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 35 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 24 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 16 | 0 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 16 | 0 | unattributed |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 16 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 14 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 8 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 4 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 2 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `16 regular` | 1,135 | remote |
| `Body S Small Caps` | 460 | remote |
| `14 regular` | 440 | remote |
| `12 regular` | 218 | remote |
| `32 light` | 210 | remote |
| `H5` | 136 | remote |
| `Body/BodySmall` | 84 | remote |
| `Body M Small Caps` | 43 | remote |
| `56 light` | 31 | remote |
| `16 CAP` | 18 | remote |
| `14 CAP` | 18 | remote |
| `H6` | 8 | remote |

### Unstyled text

668 of 3,469 text nodes have no text style (347 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 473 |
| mixed / 17 | 35 |
| mixed / 15 | 35 |
| SF Pro Display / Regular / 18 | 35 |
| Helvetica Neue / Regular / 13 | 34 |
| Helvetica Neue / Regular / 12 | 24 |
| mixed / 11 | 21 |
| Helvetica Neue / Light / 150 | 4 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 566 | 291 |
| `#000000` | 268 | 223 |
| `#737373` | 245 | 245 |
| `#dadada` | 245 | 245 |
| `#007aff` | 175 | 175 |
| `#fffefb` | 140 | 140 |
| `#0c3b7c` | 132 | 0 |
| `#ff00ff` | 70 | 0 |

### Screens

Report (node 21940:7214)

![Report](../screens/v1-dev-reputation/reports--report.png)

Reviews (node 21940:7329)

![Reviews](../screens/v1-dev-reputation/reports--reviews.png)

## PDF Reports

Page id: 19107:25342

Purpose (inferred from section and frame names): Emotion AI PDF report layouts, with and without topics.

Instances: 1,200 all, 865 placed, 16 owners, 27 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| PDF Reports | 19107:25343 | SECTION | 25468x13406 |
| PDF Reports / Emotion AI PDF | 19107:25350 | FRAME | 1728x2446 |
| PDF Reports / Emotion AI PDF | 19107:25625 | FRAME | 1728x4630 |
| PDF Reports / Emotion AI PDF | 19107:26191 | FRAME | 1728x2446 |
| PDF Reports / Emotion AI PDF | 19107:26483 | FRAME | 1728x2446 |
| PDF Reports / Emotion AI PDF - with emotion AI topics | 19107:26706 | FRAME | 1728x6978 |
| PDF Reports / Emotion AI PDF - with emotion AI topics | 19107:27121 | FRAME | 1728x7486 |

Note: PDF Reports has 21 children; the first 12 were read and text children are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 782 | 486 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 140 | 140 | unattributed |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 68 | 60 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 48 | 48 | Obenan Design Kit |
| `tags/color` | 161:11857 | COMPONENT_SET | `565960f2` | 76 | 45 | unattributed |
| `Impression Row` | 14537:3343 | COMPONENT | `ff69fdae` | 24 | 24 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Action Row` | 14537:3352 | COMPONENT | `aa6925a4` | 20 | 20 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 16 | 16 | unattributed |
| `Rating Variance` | 14537:1889 | COMPONENT_SET | `410bc8a5` | 6 | 6 | unattributed |
| `Channel performance statistics` | 14537:2417 | COMPONENT | `98084ce8` | 4 | 4 | unattributed |
| `Keywords performance cloud` | 14537:3095 | COMPONENT | `ef64922a` | 4 | 4 | unattributed |
| `Reviews Rating Breakdown` | 14537:2825 | COMPONENT | `d9febbe1` | 4 | 4 | unattributed |
| `Reviews Rating Breakdown` | 14537:2960 | COMPONENT | `863501ce` | 3 | 3 | unattributed |
| `Keywords performance cloud` | 14537:2213 | COMPONENT | `5e9fffdf` | 2 | 2 | unattributed |
| `Rating distribution over time` | 14537:2497 | COMPONENT_SET | `d5e98b69` | 2 | 2 | unattributed |
| `Graph` | 14740:82760 | COMPONENT_SET | `c6509241` | 1 | 1 | unattributed |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `14 regular` | 710 | remote |
| `12 regular` | 673 | remote |
| `16 regular` | 240 | remote |
| `10 regular` | 140 | remote |
| `Caption/CaptionMedium` | 108 | remote |
| `32 light` | 62 | remote |
| `Body S Small Caps` | 26 | remote |
| `56 light` | 8 | remote |
| `20 regular` | 8 | remote |
| `14 CAP` | 8 | remote |
| `Body/BodyMedium` | 5 | remote |
| `H4` | 4 | remote |
| `H5` | 4 | remote |

### Unstyled text

71 of 2,309 text nodes have no text style (51 outside instances); 242 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 48 |
| Helvetica Neue / Regular / 16 | 8 |
| Helvetica Neue / Light / 56 | 8 |
| Helvetica Neue / Light / 150 | 6 |
| Helvetica Neue / Light / 300 | 1 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#d3d3e1` | 396 | 396 |
| `#ff4a4a` | 325 | 153 |
| `#1bc47d` | 267 | 167 |
| `#000000` | 224 | 46 |
| `#ffffff` | 121 | 57 |
| `#92c622` | 64 | 22 |
| `#ff784b` | 64 | 22 |
| `#00bdea` | 60 | 40 |

### Screens

Emotion AI PDF (node 19107:25350)

![Emotion AI PDF](../screens/v1-dev-reputation/pdf-reports--emotion-ai-pdf.png)

## Reputation - Campaigns

Page id: 12483:99078

Purpose (inferred from section and frame names): Review campaigns dashboard, table, new and duplicate campaign and recipient flows.

Instances: 5,298 all, 2,329 placed, 58 owners, 96 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Campaigns | 20458:49787 | SECTION | 39144x38477 |
| Campaigns / Campaigns - New Campaign Private Survey | 20458:49788 | FRAME | 1728x3530 |
| Campaigns / Campaigns - New Campaign Private Survey | 20458:49961 | FRAME | 1728x1273 |
| Campaigns / Campaigns - New Campaign Private Survey | 20458:50134 | FRAME | 1728x1273 |
| Campaigns / Campaign - Receipients own email adresse | 20458:50307 | FRAME | 1728x1273 |
| Campaigns / Campaigns - Dashboard | 20458:50428 | FRAME | 1728x1652 |
| Campaigns / Campaigns - Dashboard | 20458:50572 | FRAME | 1728x1273 |
| Campaigns / Campaigns - Dashboard | 20458:50693 | FRAME | 1728x1273 |
| Campaigns / Campaigns - New Campaign | 20458:50814 | FRAME | 1728x1652 |
| Campaigns / Campaigns - New Campaign | 20458:50949 | FRAME | 1728x1652 |
| Campaigns / Campaigns - New Campaign | 20458:51084 | FRAME | 1728x1652 |
| Campaigns / Campaigns - New Campaign | 20458:51219 | FRAME | 1728x1652 |
| Campaigns / Campaigns - Duplicate Campaign | 20458:51354 | FRAME | 1728x1652 |
| Campaign -Other actions | 20458:64902 | SECTION | 14801x12730 |
| Campaign -Other actions / Campaigns - Dashboard | 20458:64903 | FRAME | 1728x1273 |
| Campaign -Other actions / Campaigns - Dashboard | 20458:65045 | FRAME | 1728x1463 |
| Campaign -Other actions / Campaigns - Dashboard | 20458:65145 | FRAME | 1728x1273 |
| Campaign -Other actions / Campaigns - Dashboard | 20458:65266 | FRAME | 1728x1273 |
| Campaign -Other actions / Campaigns - Dashboard | 20458:65387 | FRAME | 1728x1273 |
| Campaign -Other actions / Campaigns - Table | 20458:65516 | FRAME | 1728x1273 |
| Campaign -Other actions / Campaign - Receipients QR | 20458:65658 | FRAME | 1728x1273 |

Note: Campaigns has 103 children; the first 12 were read and text children are left out.

Note: Campaign -Other actions has 30 children; the first 12 were read and text children are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 1,666 | 994 | unattributed |
| `icons/brands` | 13224:102454 | COMPONENT_SET | `fd076a2e` | 249 | 193 | Obenan Design Kit |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 160 | 160 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 141 | 141 | unattributed |
| `.row/Campaign_row` | 12493:142246 | COMPONENT | `98c3a55d` | 99 | 99 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 95 | 79 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 72 | 64 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row/Campaign_row` | 13226:35306 | COMPONENT | `98c3a55d` | 56 | 56 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 54 | 54 | unattributed |
| `ws_nav` | 20658:23661 | COMPONENT_SET | `a5266ff8` | 53 | 53 | Obenan Design Kit |
| `fields/field` | 12493:142526 | COMPONENT_SET | `d0a0f25d` | 52 | 52 | unattributed |
| `elements/stars` | 12493:142495 | COMPONENT_SET | `4153377e` | 44 | 44 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 216 | 41 | Obenan Design Kit |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 32 | 32 | unattributed |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 23 | 23 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/brands` | 12493:142209 | COMPONENT_SET | `fd076a2e` | 121 | 22 | Obenan Design Kit |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 21 | 21 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 73 | 20 | Obenan Design Kit |
| `elements/stars` | 12493:142387 | COMPONENT_SET | `4153377e` | 35 | 20 | unattributed |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 17 | 17 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 28 | 16 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 26 | 16 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Campaigns header` | 12493:142136 | COMPONENT | `a39df658` | 16 | 16 | unattributed |
| `Tasks header/Campaigns table header` | 12493:142151 | COMPONENT | `740eb3c0` | 16 | 16 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Private Reviews row` | 12493:142418 | COMPONENT | `a66e8e76` | 15 | 15 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 12 | 12 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `controls/checkbox` | 12493:142560 | COMPONENT_SET | `56f5a096` | 8 | 8 | Obenan Design Kit |
| `fields/field` | 13224:102648 | COMPONENT_SET | `d0a0f25d` | 8 | 8 | unattributed |
| `Home Indicator` | 20336:22306 | COMPONENT_SET | `10669dfa` | 6 | 6 | unattributed |
| `Small-components/Buttons/Primary/Large` | 20336:22289 | COMPONENT | `7e8f4f29` | 6 | 6 | unattributed |
| `back` | 20336:22293 | COMPONENT | `7028513d` | 6 | 6 | unattributed |
| `x-close` | 20336:22298 | COMPONENT | `447fac0c` | 6 | 6 | unattributed |
| `elements/stars` | 20336:22219 | COMPONENT_SET | `4153377e` | 5 | 5 | unattributed |
| `Tooltip` | 13522:202665 | COMPONENT_SET | `a9286398` | 4 | 4 | unattributed |
| `Private Review table header` | 12493:142272 | COMPONENT | `31be0f0e` | 1 | 1 | unattributed |
| `Templates header` | 12493:142270 | COMPONENT | `e86beda6` | 1 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Toast` | 12579:87187 | COMPONENT_SET | `b802c655` | 1 | 1 | unattributed |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 1 | 1 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 400 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 298 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 296 | 0 | unattributed |
| `icons/colors` | 12493:142435 | COMPONENT_SET | `3c997c87` | 220 | 0 | Obenan Design Kit |
| `icons/colors` | 12493:142327 | COMPONENT_SET | `3c997c87` | 175 | 0 | Obenan Design Kit |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 103 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 54 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 20658:23493 | COMPONENT_SET | `25cfe893` | 53 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 53 | 0 | Obenan Design Kit |
| `Filter List/nested-selection` | 13224:102366 | COMPONENT_SET | `90f3a370` | 44 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 42 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 40 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 26 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/color` | 20336:22159 | COMPONENT_SET | `3c997c87` | 25 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 10 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 10 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Reviews header` | 11926:115672 | COMPONENT | `630620b4` | 1 | 0 | unattributed |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 1 | 0 | Obenan Design Kit |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 1 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 1 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `14 regular` | 2,376 | remote |
| `Body S Small Caps` | 1,976 | remote |
| `16 regular` | 1,331 | remote |
| `Body M Small Caps` | 216 | remote |
| `32 light` | 213 | remote |
| `20 regular` | 183 | remote |
| `H5` | 95 | remote |
| `12 regular` | 67 | remote |
| `56 light` | 54 | remote |
| `16 CAP` | 53 | remote |
| `14 CAP` | 40 | remote |
| `H6` | 30 | remote |
| `Headers/H5` | 21 | remote |
| `Body/BodyMedium` | 12 | remote |
| `Body XS Small Caps` | 6 | remote |
| `Default/Regular/Body` | 6 | remote |
| `Body/BodySmall` | 2 | remote |

### Unstyled text

598 of 7,279 text nodes have no text style (546 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 142 |
| mixed / 15 | 58 |
| SF Pro Display / Regular / 18 | 58 |
| mixed / 17 | 54 |
| Helvetica Neue / Light / 24 | 46 |
| Helvetica Neue / Light / 16 | 36 |
| SF Pro Text / Regular / 13 | 36 |
| Helvetica Neue / Light / 20 | 32 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#000000` | 2,166 | 534 |
| `#ffffff` | 890 | 468 |
| `#1bc47d` | 428 | 239 |
| `#dadada` | 406 | 406 |
| `#737373` | 378 | 378 |
| `#fbbc05` | 370 | 0 |
| `#ea4335` | 370 | 0 |
| `#34a853` | 370 | 0 |

### Screens

Campaigns - Dashboard (node 20458:50428)

![Campaigns - Dashboard](../screens/v1-dev-reputation/reputation-campaigns--campaigns-dashboard.png)

Campaigns - New Campaign Private Survey (node 20458:49961)

![Campaigns - New Campaign Private Survey](../screens/v1-dev-reputation/reputation-campaigns--new-campaign.png)

## Reviews

Page id: 11926:115530

Purpose (inferred from section and frame names): Reviews inbox, auto reply, sources, reply templates and disabled and error states.

Instances: 13,303 all, 6,576 placed, 78 owners, 134 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Reviews | 21342:67261 | SECTION | 30625x18995 |
| Auto Reply | 21342:76392 | SECTION | 44845x8280 |
| Auto Reply / Select Default Review | 21342:76400 | FRAME | 1728x1179 |
| Reviews - Edit disabled States, Error states | 21342:87513 | SECTION | 43201x9497 |
| Reviews - Edit disabled States, Error states / Reviews | 21342:87522 | FRAME | 1728x1483 |
| Reviews - Edit disabled States, Error states / Reviews | 21342:88038 | FRAME | 1728x1483 |
| Reviews - Edit disabled States, Error states / Reviews | 21342:88554 | FRAME | 1728x1483 |
| Reviews - Edit disabled States, Error states / Reviews | 21342:89070 | FRAME | 1728x1483 |
| Sources | 21342:97459 | SECTION | 12063x3279 |
| Sources / Locations | 21342:97460 | FRAME | 1728x1352 |
| Sources / Locations | 21342:97571 | FRAME | 1728x1352 |
| Sources / Locations | 21342:97694 | FRAME | 1728x1352 |
| Sources / Locations | 21342:97773 | FRAME | 1728x1352 |
| Sources / Locations | 21342:97899 | FRAME | 1728x1352 |
| Sources / Locations | 21342:98073 | FRAME | 375x1364 |
| Sources / Locations | 21342:98208 | FRAME | 375x1049 |
| Sources / Locations | 21342:98312 | FRAME | 375x1229 |
| Sources / Locations | 21342:98462 | FRAME | 375x785 |
| Sources / Locations | 21342:98527 | FRAME | 375x785 |
| Auto reply templates | 21342:98603 | SECTION | 21106x6149 |
| Auto reply templates / Creating new template and translating te | 21342:98604 | SECTION | 14011x1683 |
| Auto reply templates / Importing default template | 21342:100615 | SECTION | 5831x1683 |
| Auto reply templates / Templates | 21342:101317 | FRAME | 375x786 |
| Auto reply templates / Templates | 21342:101380 | FRAME | 1728x1483 |

Note: Reviews has 70 children; the first 12 were read and text children are left out.

Note: Auto Reply has 64 children; the first 12 were read and text children are left out.

Note: Reviews - Edit disabled States, Error states has 43 children; the first 12 were read and text children are left out.

1 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 3,247 | 1,752 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 3,505 | 1,600 | unattributed |
| `tags/role` | 161:27119 | COMPONENT_SET | `51a3d56c` | 546 | 546 | unattributed |
| `.row` | 11926:115531 | COMPONENT_SET | `3242af92` | 502 | 502 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 284 | 284 | unattributed |
| `icons/brands` | 11921:54948 | COMPONENT_SET | `fd076a2e` | 637 | 280 | Obenan Design Kit |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 253 | 253 | unattributed |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 170 | 169 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 140 | 134 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 90 | 90 | unattributed |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 602 | 85 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 91 | 84 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Discoverability` | 13366:106422 | COMPONENT | `cd6a50cd` | 51 | 51 | local |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 51 | 51 | Obenan Design Kit |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 495 | 48 | Obenan Design Kit |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 98 | 47 | unattributed |
| `templates row` | 12493:158976 | COMPONENT | `90e382b9` | 45 | 45 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 37 | 37 | Obenan Design Kit |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 35 | 35 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 41 | 34 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 70 | 33 | Obenan Design Kit |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 33 | 33 | Obenan Design Kit |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 30 | 30 | unattributed |
| `Reviews header` | 11926:115672 | COMPONENT | `630620b4` | 31 | 28 | unattributed |
| `Auto reply rules, reviews` | 13366:118577 | COMPONENT_SET | `c7b49418` | 27 | 27 | local |
| `.row/Location Row` | 12745:154193 | COMPONENT | `4aeb2c09` | 26 | 26 | unattributed |
| `Toast` | 11307:53085 | COMPONENT_SET | `b802c655` | 25 | 25 | unattributed |
| `buttons/menu` | 161:11818 | COMPONENT_SET | `b1e6aec4` | 24 | 24 | unattributed |
| `.row` | 12745:154054 | COMPONENT_SET | `3242af92` | 20 | 20 | unattributed |
| `Reviews table header` | 11926:115687 | COMPONENT_SET | `133371a4` | 19 | 19 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 11921:55006 | COMPONENT_SET | `3242af92` | 18 | 18 | unattributed |
| `buttons/text-56-circle` | 11926:115819 | COMPONENT_SET | `969e72ba` | 18 | 18 | unattributed |
| `tag_grey_small` | 161:18330 | COMPONENT_SET | `a11eff63` | 18 | 18 | unattributed |
| `Component 1` | 10020:4219 | COMPONENT_SET | `11a0b0cc` | 17 | 17 | unattributed |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 551 | 16 | unattributed |
| `.row` | 12976:111947 | COMPONENT_SET | `3242af92` | 8 | 8 | unattributed |
| `Auto task table header` | 11926:115865 | COMPONENT | `4441bf43` | 7 | 7 | unattributed |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 7 | 7 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Tasks header` | 12606:34405 | COMPONENT_SET | `204f7d3d` | 7 | 7 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 51 | 6 | Obenan Design Kit |
| `elements/dropdown-1line` | 161:11836 | COMPONENT_SET | `cd73a0a1` | 6 | 6 | unattributed |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 70 | 5 | Obenan Design Kit |
| `filter_checkbox` | 161:27102 | COMPONENT | `bbf66369` | 5 | 5 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 771 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 12 | 4 | unattributed |
| `Location selection` | 20602:20341 | COMPONENT_SET | `0adb630f` | 4 | 4 | unattributed |
| `Templates` | 13366:118828 | COMPONENT | `e72068c9` | 4 | 4 | local |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 4 | 4 | unattributed |
| `Review Sources` | 13366:118785 | COMPONENT_SET | `259de4c9` | 3 | 3 | local |
| `Templates header` | 12493:142270 | COMPONENT | `e86beda6` | 3 | 3 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Tooltip` | 11926:115804 | COMPONENT_SET | `a9286398` | 3 | 3 | unattributed |
| `reviews template table header` | 12493:158951 | COMPONENT | `6cfef70b` | 3 | 3 | unattributed |
| `.row` | 11307:52729 | COMPONENT_SET | `3242af92` | 2 | 2 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 2 | 2 | unattributed |
| `Toast` | 12579:87187 | COMPONENT_SET | `b802c655` | 2 | 2 | unattributed |
| `Toast` | 14086:90052 | COMPONENT_SET | `b802c655` | 2 | 2 | unattributed |
| `Ubereats` | 21342:67254 | COMPONENT | `6bb30890` | 2 | 2 | unattributed |
| `icon` | 21342:143938 | COMPONENT_SET | `25cfe893` | 3 | 1 | Obenan Design Kit |
| `Chrome Navbar - Mac/Windows` | 20602:19904 | COMPONENT_SET | `6aa1c679` | 1 | 1 | unattributed |
| `btn` | 21342:143945 | COMPONENT_SET | `e6c0ccc8` | 1 | 1 | Obenan Design Kit |
| `ws_nav` | 21342:144106 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 92 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 73 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 66 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 42 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 38 | 0 | Obenan Design Kit |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 37 | 0 | Obenan Design Kit |
| `icons/platforms` | 12296:127424 | COMPONENT_SET | `24387dd4` | 24 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 22 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/nested-selection` | 13224:102366 | COMPONENT_SET | `90f3a370` | 13 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 13 | 0 | Obenan Design Kit |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 12 | 0 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 12 | 0 | unattributed |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 9 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 7 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `controls/checkbox` | 161:27106 | COMPONENT_SET | `be3141ed` | 5 | 0 | unattributed |
| `radio_btn` | 11307:53146 | COMPONENT_SET | `f86a6c81` | 4 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 21342:143797 | COMPONENT_SET | `077d9ae8` | 3 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `14 regular` | 2,873 | remote |
| `Body S Small Caps` | 2,294 | remote |
| `12 regular` | 1,685 | remote |
| `16 regular` | 1,525 | remote |
| `Body M Small Caps` | 351 | remote |
| `14 CAP` | 153 | remote |
| `32 light` | 142 | remote |
| `Body/BodySmall` | 99 | remote |
| `56 light` | 72 | remote |
| `H6` | 66 | remote |
| `Body M Small Caps` | 32 | local |
| `H5` | 14 | remote |
| `Headers/H5` | 4 | remote |
| `Headers/H4` | 3 | remote |
| `Body/BodyMedium` | 2 | remote |
| `26 light` | 2 | remote |
| `Caption/CaptionMedium` | 1 | remote |
| `Caption/CaptionSmall` | 1 | remote |
| `Body S Small Caps` | 1 | local |

### Unstyled text

3,536 of 12,862 text nodes have no text style (1,944 outside instances); 6 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 3,070 |
| mixed / 15 | 81 |
| SF Pro Display / Regular / 18 | 81 |
| mixed / 17 | 76 |
| mixed / 11 | 52 |
| Helvetica Neue / Regular / 13 | 42 |
| SF Pro Text / Regular / 13 | 34 |
| Helvetica Neue / Bold / 56 | 33 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 2,528 | 1,162 |
| `#000000` | 1,342 | 949 |
| `#0c3b7c` | 1,284 | 0 |
| `#00bafc` | 642 | 0 |
| `#dadada` | 567 | 567 |
| `#737373` | 532 | 532 |
| `#007aff` | 405 | 405 |
| `#fffefb` | 324 | 324 |

### Screens

Reviews (node 21342:87522)

![Reviews](../screens/v1-dev-reputation/reviews--reviews.png)

Locations (node 21342:97460)

![Locations](../screens/v1-dev-reputation/reviews--sources-locations.png)

## Posts

Page id: 14010:144324

Purpose (inferred from section and frame names): Google posts list and logs, all inside one large board frame.

Instances: 2,892 all, 1,582 placed, 38 owners, 68 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Posts | 20729:73273 | FRAME | 34781x58474 |

The Posts board frame contains 66 sub-frames; the screens below are two of those sub-frames.

### Local components defined on this page (4, 0 sets)

| Name | Node id | Type |
|---|---|---|
| `Frame 2117129850` | 21936:10098 | COMPONENT |
| `Frame 2117129850` | 21936:10089 | COMPONENT |
| `Frame 2117129780` | 21936:10107 | COMPONENT |
| `Frame 2117129780` | 21936:10116 | COMPONENT |

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 1,225 | 677 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 300 | 300 | unattributed |
| `.row (posts)` | 14296:6938 | COMPONENT | `e3c25bf6` | 96 | 96 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 307 | 91 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 72 | 72 | unattributed |
| `filter_checkbox` | 161:27102 | COMPONENT | `bbf66369` | 66 | 66 | unattributed |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 53 | 53 | Obenan Design Kit |
| `controls/checkbox` | 161:27106 | COMPONENT_SET | `be3141ed` | 112 | 46 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 65 | 42 | Obenan Design Kit |
| `ws_nav` | 20658:23661 | COMPONENT_SET | `a5266ff8` | 26 | 26 | Obenan Design Kit |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 33 | 24 | unattributed |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 17 | 17 | unattributed |
| `Component 1` | 13211:1195 | COMPONENT_SET | `11a0b0cc` | 11 | 11 | unattributed |
| `Discoverability` | 14011:149381 | COMPONENT | `d86ad432` | 9 | 9 | unattributed |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 8 | 8 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Posts` | 14011:149270 | COMPONENT_SET | `6c4d8558` | 8 | 8 | unattributed |
| `Posts table header` | 14293:7787 | COMPONENT | `58f37aff` | 8 | 8 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 33 | 7 | Obenan Design Kit |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 7 | 7 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 7 | 7 | Obenan Design Kit |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 4 | 4 | Obenan Design Kit |
| `Toast` | 13224:102739 | COMPONENT_SET | `b802c655` | 2 | 2 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 1 | 1 | unattributed |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 126 | 0 | unattributed |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 50 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 48 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 48 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 20658:23493 | COMPONENT_SET | `25cfe893` | 26 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 26 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 24 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/nested-selection` | 13224:102366 | COMPONENT_SET | `90f3a370` | 16 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 14 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 8 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 8 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 8 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 8 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 8 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 13224:102535 | COMPONENT_SET | `25cfe893` | 4 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `16 regular` | 1,064 | remote |
| `14 regular` | 866 | remote |
| `12 regular` | 701 | remote |
| `Body S Small Caps` | 693 | remote |
| `32 light` | 120 | remote |
| `Headers/H5` | 71 | remote |
| `Body/BodySmall` | 58 | remote |
| `Body M Small Caps` | 49 | remote |
| `20 regular` | 44 | remote |
| `56 light` | 31 | remote |
| `H5` | 16 | remote |
| `14 CAP` | 15 | remote |
| `16 CAP` | 14 | remote |
| `H4` | 13 | local |
| `H6` | 8 | remote |
| `Body S Small Caps` | 5 | local |
| `H3` | 4 | local |
| `48 light` | 1 | remote |

### Unstyled text

275 of 4,048 text nodes have no text style (258 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 12 | 46 |
| Helvetica Neue / Regular / 14 | 43 |
| mixed / 15 | 34 |
| SF Pro Display / Regular / 18 | 34 |
| mixed / 17 | 32 |
| mixed / 11 | 24 |
| SF Pro Text / Regular / 13 | 24 |
| Helvetica Neue / Light / 200 | 14 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 616 | 411 |
| `#000000` | 393 | 312 |
| `#dadada` | 238 | 238 |
| `#737373` | 224 | 224 |
| `#d9d9d9` | 173 | 173 |
| `#007aff` | 170 | 170 |
| `#fffefb` | 136 | 136 |
| `#6e6761` | 68 | 68 |

### Screens

Logs (node 20729:78845)

![Logs](../screens/v1-dev-reputation/posts--logs.png)

Posts (node 20729:73276)

![Posts](../screens/v1-dev-reputation/posts--posts.png)

## Google stats

Page id: 13210:97057

Purpose (inferred from section and frame names): Google Business Profile statistics screen.

Instances: 1,128 all, 776 placed, 44 owners, 69 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Frame 2117129751 | 13210:118422 | FRAME | 1280x154 |
| Google stats | 22124:16339 | FRAME | 1728x1535 |
| Google stats | 22124:16471 | FRAME | 1728x1535 |
| Google stats | 22124:16600 | FRAME | 1728x4864 |
| Google stats | 22124:17865 | FRAME | 1728x4864 |
| Google stats | 22124:19128 | FRAME | 1728x4864 |
| Google stats | 22719:201369 | FRAME | 1728x1296 |
| Google stats | 22124:20400 | FRAME | 1728x1154 |
| Google stats | 22124:20660 | FRAME | 1728x1154 |
| Google stats | 22124:20920 | FRAME | 1728x1154 |
| Google stats | 22124:21180 | FRAME | 375x4768 |
| Google stats | 22124:22396 | FRAME | 375x4768 |
| Google stats | 22124:23612 | FRAME | 375x4936 |
| Google stats | 22124:24836 | FRAME | 375x1761 |
| Google stats | 22124:24971 | FRAME | 375x1782 |
| Google stats | 22124:25096 | FRAME | 375x1113 |
| Google stats | 22124:25341 | FRAME | 375x1113 |
| Google stats | 22124:25586 | FRAME | 375x1113 |

1 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 344 | 282 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 161 | 70 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 76 | 70 | Obenan Design Kit |
| `tags/color` | 161:11857 | COMPONENT_SET | `565960f2` | 70 | 70 | unattributed |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 67 | 67 | unattributed |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 54 | 54 | unattributed |
| `.row/Location Row` | 12745:154193 | COMPONENT | `4aeb2c09` | 26 | 26 | unattributed |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 21 | 20 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 11307:52729 | COMPONENT_SET | `3242af92` | 11 | 11 | unattributed |
| `.row` | 11921:55006 | COMPONENT_SET | `3242af92` | 9 | 9 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 10 | 8 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 9 | 8 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 12976:111947 | COMPONENT_SET | `3242af92` | 8 | 8 | unattributed |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 8 | 8 | unattributed |
| `ws_nav` | 20602:20159 | COMPONENT_SET | `a5266ff8` | 8 | 8 | Obenan Design Kit |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 7 | 7 | Obenan Design Kit |
| `icon` | 18248:52955 | COMPONENT_SET | `25cfe893` | 6 | 6 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 13 | 5 | Obenan Design Kit |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 5 | 5 | unattributed |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 5 | 5 | Obenan Design Kit |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 36 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.Tab` | 10020:5290 | COMPONENT_SET | `944c9b3a` | 8 | 4 | unattributed |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 6 | 4 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `buttons/text-56` | 11307:53065 | COMPONENT_SET | `14344126` | 4 | 4 | unattributed |
| `buttons/text-56-circle` | 11926:115819 | COMPONENT_SET | `969e72ba` | 4 | 4 | unattributed |
| `Filter Panel` | 13224:103152 | COMPONENT_SET | `1706f2fd` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Location selection` | 20602:20341 | COMPONENT_SET | `0adb630f` | 2 | 2 | unattributed |
| `Locations header` | 12606:34343 | COMPONENT | `de716ee7` | 2 | 2 | unattributed |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 2 | 2 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `checkbox_item_list` | 13224:102348 | COMPONENT | `6ec2de61` | 3 | 1 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 23 | 0 | unattributed |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 18 | 0 | Obenan Design Kit |
| `checkbox_item` | 13224:102337 | COMPONENT_SET | `598c0fe4` | 15 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 13 | 0 | Obenan Design Kit |
| `radio_btn` | 11307:53146 | COMPONENT_SET | `f86a6c81` | 11 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 10 | 0 | Obenan Design Kit |
| `SelectionCursor` | 10020:4278 | COMPONENT_SET | `b8c01404` | 8 | 0 | unattributed |
| `StateLayer` | 10020:4318 | COMPONENT_SET | `0df9ef81` | 8 | 0 | unattributed |
| `icon` | 20602:19991 | COMPONENT_SET | `25cfe893` | 8 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 8 | 0 | Obenan Design Kit |
| `Filter List/sub-selection` | 13224:102357 | COMPONENT_SET | `c30b242c` | 7 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 18248:52814 | COMPONENT_SET | `077d9ae8` | 6 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 5 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 1 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `12 regular` | 561 | remote |
| `Body S Small Caps` | 454 | remote |
| `14 regular` | 390 | remote |
| `16 regular` | 204 | remote |
| `Body XS Capslock` | 60 | remote |
| `14 CAP` | 39 | remote |
| `32 light` | 19 | remote |
| `Body M Small Caps` | 18 | remote |
| `H5` | 14 | remote |
| `Headers/H5` | 12 | remote |
| `56 light` | 7 | remote |
| `H6` | 6 | remote |
| `Body/BodySmall` | 3 | remote |
| `H4` | 3 | remote |

### Unstyled text

173 of 1,963 text nodes have no text style (156 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 118 |
| Helvetica Neue / Regular / 12 | 14 |
| Helvetica Neue / Regular / 13 | 9 |
| mixed / 17 | 9 |
| mixed / 15 | 8 |
| SF Pro Display / Regular / 18 | 8 |
| mixed / 11 | 6 |
| Helvetica Neue / Regular / 100 | 1 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#d3d3e1` | 924 | 924 |
| `#ffffff` | 296 | 193 |
| `#000000` | 178 | 175 |
| `#ff00ff` | 75 | 0 |
| `#737373` | 63 | 63 |
| `#dadada` | 56 | 56 |
| `#007aff` | 40 | 40 |
| `#fffefb` | 32 | 32 |

### Screens

Google stats (node 22124:16339)

![Google stats](../screens/v1-dev-reputation/google-stats--google-stats.png)

## Q&A

Page id: 13210:118602

Purpose (inferred from section and frame names): Google Q&A list with add, edit and reply flows.

Instances: 2,427 all, 703 placed, 46 owners, 75 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Q&A | 20698:7825 | FRAME | 1728x1483 |
| Q&A | 20698:7956 | FRAME | 1728x1483 |
| Q&A | 20698:8087 | FRAME | 1728x1483 |
| Q&A | 20698:8209 | FRAME | 1728x1483 |
| Q&A | 20698:8324 | FRAME | 1728x2828 |
| Add reply | 20698:8455 | FRAME | 1728x1081 |
| Add reply | 20698:8686 | FRAME | 1728x1081 |
| Edit reply | 20698:8918 | FRAME | 1728x1081 |
| Edit reply | 20698:9152 | FRAME | 1728x1081 |
| Edit reply | 20698:9386 | FRAME | 1728x1466 |
| Tasks | 20698:9667 | FRAME | 1728x1223 |
| Q&A | 20698:9876 | FRAME | 375x1735 |
| Q&A | 20698:10225 | FRAME | 375x1735 |
| Q&A | 20698:10565 | FRAME | 375x1735 |
| Q&A | 20698:10706 | FRAME | 375x1735 |
| Q&A Reply | 20698:11055 | FRAME | 375x1011 |
| Q&A Reply | 20698:11165 | FRAME | 375x1011 |
| Q&A Reply | 20698:11279 | FRAME | 375x1081 |
| Q&A Reply | 20698:11394 | FRAME | 375x1081 |
| Q&A Reply | 20698:11509 | FRAME | 375x1081 |
| Q&A Reply | 20698:11601 | FRAME | 375x1684 |
| Q&A | 20698:11764 | FRAME | 375x2134 |

6 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 470 | 190 | unattributed |
| `.row` | 20698:7183 | COMPONENT_SET | `3242af92` | 115 | 115 | unattributed |
| `checkbox_item` | 13211:778 | COMPONENT_SET | `598c0fe4` | 150 | 52 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row (q&a)` | 13211:876 | COMPONENT | `86f6cdc4` | 52 | 52 | unattributed |
| `icons/colors` | 161:15064 | COMPONENT_SET | `252a0d9d` | 690 | 45 | unattributed |
| `Filter-header` | 13224:102326 | COMPONENT | `54017aee` | 44 | 44 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `tag_big` | 161:18312 | COMPONENT_SET | `0511496c` | 40 | 40 | unattributed |
| `Filter List/sub-selection` | 13211:798 | COMPONENT_SET | `c30b242c` | 26 | 26 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 31 | 25 | unattributed |
| `Filter List/nested-selection` | 13211:807 | COMPONENT_SET | `90f3a370` | 16 | 16 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `.row` | 20698:7656 | COMPONENT_SET | `3242af92` | 14 | 14 | unattributed |
| `icons/brands` | 161:11882 | COMPONENT_SET | `402acbf2` | 14 | 14 | unattributed |
| `ws_nav` | 20658:23661 | COMPONENT_SET | `a5266ff8` | 11 | 11 | Obenan Design Kit |
| `x-close` | 20698:7336 | COMPONENT | `447fac0c` | 7 | 7 | unattributed |
| `input-wrapper` | 13224:102331 | COMPONENT | `97511ab4` | 6 | 6 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 10 | 5 | Obenan Design Kit |
| `Component 1` | 13211:1195 | COMPONENT_SET | `11a0b0cc` | 5 | 5 | unattributed |
| `Cursors / Figma` | 1:2324 | COMPONENT_SET | `eec608d5` | 5 | 5 | unattributed |
| `Q&A table header` | 13211:842 | COMPONENT | `eea53fcd` | 5 | 5 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `Questions and Answer header` | 13211:831 | COMPONENT | `d844af99` | 5 | 5 | unattributed |
| `Tasks header` | 20336:22452 | COMPONENT_SET | `204f7d3d` | 5 | 5 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `elements/paginator-numberic` | 20336:22616 | COMPONENT_SET | `411bd018` | 4 | 4 | Obenan Design Kit |
| `field_description` | 161:15124 | COMPONENT | `7454c35f` | 4 | 4 | unattributed |
| `buttons/text-56-circle` | 11926:115819 | COMPONENT_SET | `969e72ba` | 2 | 2 | unattributed |
| `Chrome Navbar - Mac/Windows` | 20698:7529 | COMPONENT_SET | `6aa1c679` | 1 | 1 | unattributed |
| `Home Indicator` | 20698:7820 | COMPONENT_SET | `10669dfa` | 1 | 1 | unattributed |
| `Pagination Mobile` | 20698:7793 | COMPONENT | `5a3bd495` | 1 | 1 | unattributed |
| `Small-components/Buttons/Primary/Large` | 20698:7809 | COMPONENT | `7e8f4f29` | 1 | 1 | unattributed |
| `Tasks columns` | 20698:7616 | COMPONENT | `1622a169` | 1 | 1 | unattributed |
| `back` | 20698:7813 | COMPONENT | `7028513d` | 1 | 1 | unattributed |
| `checkbox` | 11307:52721 | COMPONENT_SET | `c91fab9c` | 192 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icons/icons` | 10020:5338 | COMPONENT_SET | `7329ecb3` | 122 | 0 | unattributed |
| `icons/icons` | 13210:97058 | COMPONENT_SET | `077d9ae8` | 111 | 0 | Obenan Design Kit |
| `icons/platforms` | 12296:127424 | COMPONENT_SET | `24387dd4` | 95 | 0 | Obenan Design Kit |
| `icons/icons` | 13224:102185 | COMPONENT_SET | `077d9ae8` | 50 | 0 | Obenan Design Kit |
| `btn` | 14011:149066 | COMPONENT_SET | `e6c0ccc8` | 20 | 0 | Obenan Design Kit |
| `icon` | 13211:892 | COMPONENT_SET | `25cfe893` | 20 | 0 | Obenan Design Kit |
| `btn` | 10109:37753 | COMPONENT_SET | `e6c0ccc8` | 14 | 0 | Obenan Design Kit |
| `checkbox_item_list` | 13211:789 | COMPONENT | `6ec2de61` | 14 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `icon` | 10109:37746 | COMPONENT_SET | `25cfe893` | 14 | 0 | Obenan Design Kit |
| `icons/icons` | 10020:4094 | COMPONENT_SET | `077d9ae8` | 14 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22475 | COMPONENT_SET | `077d9ae8` | 8 | 0 | Obenan Design Kit |
| `icon` | 20658:23493 | COMPONENT_SET | `25cfe893` | 5 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 5 | 0 | Obenan Design Kit |
| `radio_btn` | 11307:53146 | COMPONENT_SET | `f86a6c81` | 4 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |
| `input-wrapper` | 13211:772 | COMPONENT | `97511ab4` | 2 | 0 | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `14 regular` | 518 | remote |
| `Body S Small Caps` | 475 | remote |
| `16 regular` | 125 | remote |
| `12 regular` | 112 | remote |
| `Body M Small Caps` | 77 | remote |
| `Body/BodySmall` | 35 | remote |
| `H6` | 24 | remote |
| `32 light` | 17 | remote |
| `56 light` | 11 | remote |
| `14 CAP` | 10 | remote |
| `Headers/H1` | 1 | remote |
| `Display/DisplaySmall` | 1 | remote |
| `Default/Regular/Body` | 1 | remote |

### Unstyled text

599 of 2,012 text nodes have no text style (162 outside instances); 6 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| Helvetica Neue / Regular / 14 | 520 |
| Helvetica Neue / Regular / 12 | 20 |
| mixed / 17 | 11 |
| mixed / 15 | 11 |
| SF Pro Display / Regular / 18 | 11 |
| mixed / 11 | 9 |
| Helvetica Neue / Regular / 13 | 6 |
| Helvetica Neue / Regular / 200 | 6 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 404 | 146 |
| `#000000` | 264 | 177 |
| `#0c3b7c` | 190 | 0 |
| `#00bafc` | 95 | 0 |
| `#737373` | 77 | 77 |
| `#dadada` | 77 | 77 |
| `#007aff` | 55 | 55 |
| `#fffefb` | 44 | 44 |

### Screens

Add reply (node 20698:8455)

![Add reply](../screens/v1-dev-reputation/qa--add-reply.png)

Q&A (node 20698:7825)

![Q&A](../screens/v1-dev-reputation/qa--qa.png)

## Extras

Page id: 20780:42532

Purpose (inferred from section and frame names): Access restricted and 404 page not found states.

Instances: 12 all, 9 placed, 6 owners, 8 distinct main components.

### Top-level frames

| Name | Node id | Type | Size |
|---|---|---|---|
| Access Restricted | 20780:51544 | FRAME | 1728x988 |
| 404 - Page Not Found | 22724:5041 | FRAME | 1728x988 |
| Access Restricted | 20780:51605 | FRAME | 375x842 |

1 top-level text annotations on the canvas are left out.

### Components used

| Owner | Owner id | Type | Key | All | Placed | Library |
|---|---|---|---|---|---|---|
| `icons/icons` | 161:11711 | COMPONENT_SET | `768c08a6` | 6 | 6 | unattributed |
| `logo_small` | 161:11919 | COMPONENT | `67d2a57d` | 2 | 2 | unattributed |
| `ws_nav` | 20658:23661 | COMPONENT_SET | `a5266ff8` | 1 | 1 | Obenan Design Kit |
| `icon` | 20658:23493 | COMPONENT_SET | `25cfe893` | 1 | 0 | Obenan Design Kit |
| `icons/icons` | 20336:22311 | COMPONENT_SET | `077d9ae8` | 1 | 0 | Obenan Design Kit |
| `logo` | 20458:49444 | COMPONENT | `7484a3e1` | 1 | 0 | Obenan Design Kit |

### Text styles used

| Style | Text nodes | Source |
|---|---|---|
| `16 regular` | 8 | remote |
| `32 light` | 1 | remote |
| `H5` | 1 | remote |

### Unstyled text

8 of 18 text nodes have no text style (8 outside instances); 0 have mixed styles.

| Font / style / size | Unstyled nodes |
|---|---|
| SF Pro Text / Regular / 13 | 2 |
| mixed / 17 | 2 |
| Helvetica Neue / Light / 50 | 1 |
| mixed / 15 | 1 |
| SF Pro Display / Regular / 18 | 1 |
| Helvetica Neue / Regular / 200 | 1 |

### Top unbound colours

Solid fills with no colour style and no variable binding.

| Colour | Fills | Fills outside instances |
|---|---|---|
| `#ffffff` | 14 | 11 |
| `#737373` | 14 | 14 |
| `#000000` | 8 | 8 |
| `#dadada` | 7 | 7 |
| `#ff00ff` | 5 | 2 |
| `#007aff` | 5 | 5 |
| `#fffefb` | 4 | 4 |
| `#bfbfbf` | 2 | 2 |

### Screens

404 - Page Not Found (node 22724:5041)

![404 - Page Not Found](../screens/v1-dev-reputation/extras--404-page-not-found.png)

Access Restricted (node 20780:51544)

![Access Restricted](../screens/v1-dev-reputation/extras--access-restricted.png)

## Duplicates and overlaps

Computed from the merged owner list. A name with several owner ids and one key is the same library component imported more than once into this file.

### Same name, several owner ids, one key

| Name | Owner ids | Key | Placed |
|---|---|---|---|
| `.row` | 13 | `3242af92` | 1,595 |
| `Filter List/sub-selection` | 2 | `c30b242c` | 512 |
| `Filter List/nested-selection` | 2 | `90f3a370` | 375 |
| `btn` | 5 | `e6c0ccc8` | 281 |
| `userroles.row` | 2 | `cfa84768` | 237 |
| `elements/dropdown-2lines` | 3 | `ea53c495` | 224 |
| `Cursors / Figma` | 2 | `eec608d5` | 200 |
| `icon` | 8 | `25cfe893` | 200 |
| `checkbox_item` | 2 | `598c0fe4` | 196 |
| `.row/Campaign_row` | 2 | `98c3a55d` | 179 |
| `Tasks header` | 2 | `204f7d3d` | 158 |
| `fields/field` | 3 | `d0a0f25d` | 151 |
| `fields/field-icon` | 2 | `0ee777cd` | 151 |
| `Toast` | 4 | `b802c655` | 131 |
| `input-wrapper` | 2 | `97511ab4` | 126 |
| `elements/stars` | 3 | `4153377e` | 69 |
| `Component 1` | 2 | `11a0b0cc` | 60 |
| `Chrome Navbar - Mac/Windows` | 4 | `6aa1c679` | 58 |
| `User/roles Header Row` | 2 | `c5aff119` | 35 |
| `x-close` | 3 | `447fac0c` | 29 |
| `Tooltip` | 2 | `a9286398` | 19 |
| `Location selection` | 2 | `0adb630f` | 17 |
| `Home Indicator` | 3 | `10669dfa` | 13 |
| `Location Settings Header Row` | 2 | `c848d4e6` | 13 |
| `Small-components/Buttons/Primary/Large` | 3 | `7e8f4f29` | 13 |
| `back` | 3 | `7028513d` | 13 |
| `Tasks columns` | 2 | `1622a169` | 12 |
| `roles Header Row` | 2 | `d52d01c1` | 9 |
| `checkbox_item_list` | 2 | `6ec2de61` | 5 |
| `Pagination Mobile` | 2 | `5a3bd495` | 3 |
| `Tasks table header` | 2 | `7d8971e0` | 3 |
| `Back` | 2 | `f5d651cc` | 0 |
| `Close Tab Btn` | 2 | `4a113768` | 0 |
| `Divider` | 2 | `37d5e08b` | 0 |
| `Favicon` | 2 | `37993611` | 0 |
| `Favorite Btn` | 2 | `6165dda3` | 0 |
| `Mac Controls` | 2 | `305b08e1` | 0 |
| `Nav Btn` | 2 | `0a478f99` | 0 |
| `New Tab Btn` | 2 | `2310c6db` | 0 |
| `Search Tabs Btn` | 2 | `c1be55d8` | 0 |
| `Searchbar` | 2 | `dd2816a9` | 0 |
| `Searchbar Btn` | 2 | `8e2ed4c2` | 0 |
| `Tab` | 2 | `39539e33` | 0 |
| `favicon1` | 2 | `77787afe` | 0 |
| `icons/color` | 2 | `3c997c87` | 0 |

### Same name, different keys

| Name | Owner ids | Keys (owner ids per key) | Placed |
|---|---|---|---|
| `icons/icons` | 10 | `077d9ae8` (8), `768c08a6` (1), `7329ecb3` (1) | 7,986 |
| `icons/colors` | 3 | `3c997c87` (2), `252a0d9d` (1) | 2,061 |
| `icons/brands` | 5 | `fd076a2e` (4), `402acbf2` (1) | 1,398 |
| `tag_big` | 2 | `0511496c` (1), `ec3706a7` (1) | 1,043 |
| `elements/dropdown-1line` | 2 | `cd73a0a1` (1), `ac9daf8f` (1) | 435 |
| `ws_nav` | 8 | `a5266ff8` (7), `7c905282` (1) | 304 |
| `.rowmobile` | 2 | `758b09c6` (1), `71b2443a` (1) | 226 |
| `locationsettings.row` | 2 | `7f6f1188` (1), `6759f1f8` (1) | 160 |
| `controls/checkbox` | 2 | `56f5a096` (1), `be3141ed` (1) | 131 |
| `Discoverability` | 2 | `cd6a50cd` (1), `d86ad432` (1) | 90 |
| `input_field` | 2 | `d43d69f5` (1), `e4a32cde` (1) | 82 |
| `Products.row` | 2 | `c53d657b` (1), `4861562d` (1) | 24 |
| `Reviews Rating Breakdown` | 2 | `d9febbe1` (1), `863501ce` (1) | 21 |
| `Keywords performance cloud` | 2 | `5e9fffdf` (1), `ef64922a` (1) | 17 |
| `Tasks columns mobile` | 2 | `b6b83458` (1), `8cd55d4c` (1) | 17 |
| `Reputation` | 2 | `207ca8d9` (1), `621787ef` (1) | 5 |
| `Frame 2117130600` | 4 | `d5e7e37b` (2), `42a2a9cb` (2) | 4 |
| `SegmentedControl` | 2 | `38e473b5` (1), `11dfdfab` (1) | 1 |

### One key, several names

| Key | Names |
|---|---|
| `3c997c87` | `icons/color`, `icons/colors` |

### Name matches a published library component, key differs

These remote owners share a name with a component found in a published library but their key matches none found. They are probably copies from an older or different library.

| Name | Owner id | Key | Placed | Published in |
|---|---|---|---|---|
| `icons/icons` | 161:11711 | `768c08a6` | 7,254 | Obenan Design Kit |
| `icons/colors` | 161:15064 | `252a0d9d` | 2,061 | Obenan Design Kit |
| `field_description` | 161:15124 | `7454c35f` | 1,132 | Obenan Design Kit |
| `tag_big` | 161:18312 | `0511496c` | 1,041 | Obenan Design Kit |
| `logo_small` | 161:11919 | `67d2a57d` | 622 | Obenan Design Kit |
| `tags/role` | 161:27119 | `51a3d56c` | 546 | Obenan Design Kit |
| `elements/dropdown-1line` | 161:11836 | `cd73a0a1` | 427 | Obenan Design Kit |
| `icons/brands` | 161:11882 | `402acbf2` | 199 | Obenan Design Kit |
| `tags/color` | 161:11857 | `565960f2` | 162 | Obenan Design Kit |
| `controls/checkbox` | 161:27106 | `be3141ed` | 46 | Obenan Design Kit |
| `icons/icons` | 10020:5338 | `7329ecb3` | 16 | Obenan Design Kit |
| `ws_nav` | 22504:40629 | `7c905282` | 1 | Obenan Design Kit |

### Near-duplicates by name

| Group | Names (owner ids, placed) |
|---|---|
| Icon sets | `icons/icons` (10, 7,986), `icon` (8, 200) |
| Colour icon sets | `icons/colors` (3, 2,061), `icons/color` (2, 0) |
| Checkbox family | `checkbox` (1, 694), `checkbox_item` (2, 196), `controls/checkbox` (2, 131), `filter_checkbox` (1, 83), `Checkbox/Variant2` (1, 10), `checkbox_item_list` (2, 5), `check-box-round-24px 1` (1, 0) |
| Buttons | `btn` (5, 281), `buttons/menu` (1, 80), `buttons/text-56` (1, 49), `buttons/text-56-circle` (1, 29), `buttons/icon-36` (1, 16), `Small-components/Buttons/Primary/Large` (3, 13), `radio_btn` (1, 12), `button` (1, 11) |
| Favicons | `Favicon` (2, 0), `favicon1` (2, 0) |
| Navigation buttons | `ws_nav` (8, 304), `Nav Btn` (2, 0) |
| Logos | `logo_small` (1, 622), `logo` (1, 27) |
| Table rows | `.row` (13, 1,595), `.rowmobile` (2, 226), `.row mobile` (1, 20) |
| Tags | `tag_big` (2, 1,043), `tags/color` (1, 162), `tag_grey_small` (1, 42), `tag_grey_small_suggestion` (1, 2) |
| Tasks headers | `Tasks header` (2, 158), `Tasks table header` (2, 3) |
| Tabs | `.Tab` (1, 38), `Tab` (2, 0) |
| Same name after case and punctuation are ignored | `Back`, `back` |

Text style names defined more than once in this file: `Body S Small Caps`.

## Non-green pages

- DEV: no top-level frames.
- Cover: Cover (3546:5241, 1600x960).

## File-level styles and variables

### Paint styles (10)

| Name | Type | Colour | Opacity |
|---|---|---|---|
| `Red` | SOLID | `#ff4a4a` | 1 |
| `Ocean blue` | SOLID | `#598aff` | 1 |
| `Aero blue` | SOLID | `#00bdea` | 1 |
| `Black` | SOLID | `#000000` | 1 |
| `Dark gray` | SOLID | `#000000` | 0.6 |
| `Gray` | SOLID | `#000000` | 0.4 |
| `Light gray` | SOLID | `#000000` | 0.24 |
| `Very light gray` | SOLID | `#000000` | 0.1 |
| `Platinum gray` | SOLID | `#000000` | 0.06 |
| `Faint gray` | SOLID | `#000000` | 0.03 |

### Text styles (13)

| Name | Font | Size | Line height |
|---|---|---|---|
| `H1` | Helvetica Neue Light | 56 | 66px |
| `H2` | Helvetica Neue Light | 48 | 56px |
| `H3` | Helvetica Neue Light | 40 | 48px |
| `H4` | Helvetica Neue Light | 32 | 38px |
| `H5` | Helvetica Neue Light | 26 | 32px |
| `H6` | Helvetica Neue Regular | 20 | 24px |
| `Body M Capslock` | Helvetica Neue Regular | 16 | 20px |
| `Body M Small Caps` | Helvetica Neue Regular | 16 | 20px |
| `Body S Capslock` | Helvetica Neue Regular | 14 | 18px |
| `Body S Small Caps` | Helvetica Neue Regular | 14 | 18px |
| `Body S Small Caps` | Helvetica Neue Bold | 12 | 16px |
| `Body XS Capslock` | Helvetica Neue Regular | 10 | 14px |
| `Body XS Small Caps` | Helvetica Neue Regular | 10 | 14px |

### Variables

| Collection | Modes | Variable | Type | Value in every mode |
|---|---|---|---|---|
| Tokens | Light, Dark | `radius/radius-full` | FLOAT | alias to library variable `radius/radius-lg` in collection Primitives |

Naming mismatch: the local variable `radius/radius-full` aliases the library variable `radius/radius-lg`. A developer reading the local name would expect a fully rounded radius.

Colour, spacing and typography variables are not defined locally; the pages rely on unbound hex fills and remote text styles listed per page.
