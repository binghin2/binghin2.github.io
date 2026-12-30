---
title: "ACE Music V1 Flash: Full songs on your own computer"
pubDatetime: 2026-12-30T11:50:24+09:00
description: "Generate a song from a description and listen before it’s finished. Here’s how speed, song quality, and lyric pronunciation compare."
tags:
  - new models
  - Hugging Face
---

## Summary
- ACE Music V1 Flash is a music generator designed to run on your own computer. You can listen as it writes the song.
- A description alone can produce up to 10 minutes of 48 kHz stereo audio, with vocals in one of 30 languages or as an instrumental. Lyrics are optional.
- The install guide lists about 13 GB of disk space and GPU configurations starting at 8 GB of graphics memory. The license is tagged `other`; check its terms before use.

This post summarizes the maker's [model card](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash). I have not run the model or reproduced its numbers. It was on the Hugging Face trending list at #91 in my 2026-12-30 snapshot; trending measures current attention, not quality. The post was written with AI, and its numbers were checked against the card automatically.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/Djr4n6GFsRs" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

The Short above is narrated in Korean.

## Make a song and edit its score
Flash can write the melody and chords first in ABC notation, a plain-text way to write music, then generate audio that follows your edits. It can also make a cover of a song you provide.

## How Flash works and how it compares
The Qwen3.5 2B language model runs the middle eight layers twice per token by default, using its 24 layers as 32 without adding a separate set of weights. A token is a unit of data the model processes.

The maker reports first audio after 4.4 seconds on an RTX 5090. On an Apple M5 Max with 48 GB, using a score and 4-bit weights, first audio took 10.7 ± 1.4 seconds and a 220-second song took 55.4 ± 16.4 seconds to finish. The M5 Max figures come from the maker's [results table on GitHub](https://github.com/ACE-Music/ACE-Music-V1-Flash/blob/main/docs/RESULTS.md).

| WildSongBench metric | Flash | Flash with score | YuE2 with score |
| --- | --- | --- | --- |
| SongBench mean, song quality | 6.582 | 6.517 | 6.494 |
| Q3O, how closely the song matches its description | 4.791 | 4.729 | 4.682 |
| PER, phoneme error rate for individual speech sounds. Lower is better | 0.0949 | 0.0812 | 0.0830 |

## What to know before trying it
With a score, Flash had a lower phoneme error rate but scored lower on quality and description matching than Flash without a score. The maker’s test used 192 prompts, 94 in Chinese and 98 in English. Each model received only the description and lyrics. Two songs were generated per prompt, and only the one with the lower PER was scored. These results don’t cover all 30 supported vocal languages.
