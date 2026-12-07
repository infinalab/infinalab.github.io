---
title: "Example draft: how a post is written"
description: "A format reference for future posts. It stays a draft and is never published."
publishedAt: 2026-01-01
tags: ["meta"]
draft: true
language: en
---

This file shows the supported formatting. It has `draft: true`, so it is left out of every build.

## Text and links

A paragraph with a [link](https://docs.astro.build/), *emphasis*, **strong text** and `inline code`.

> A quotation, for a sentence worth setting apart.

中文与 English 可以混排，标点和行距会自动适配。

## Code

```python
def sessionize(events, gap_seconds=1800):
    """Group ordered events into sessions separated by a gap."""
    session, last = [], None
    for e in events:
        if last is not None and e.ts - last > gap_seconds:
            yield session
            session = []
        session.append(e)
        last = e.ts
    if session:
        yield session
```

## Tables

| Join strategy | Shuffles both sides | Can spill |
| --- | --- | --- |
| Broadcast hash | no | no |
| Sort-merge | yes | yes |

## Math

Inline math such as $E[Y \mid X]$, and a display equation:

$$
\mathrm{CLV} = P(Y > 0 \mid X)\; E[Y \mid Y > 0, X]
$$

## Images

Place an image next to this file or under `src/assets/` and reference it with a relative path:
`![Alt text that describes the image](./my-figure.png)`.
