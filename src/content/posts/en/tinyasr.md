---
title: "TinyASR: Telegram's 34 MB speech recognizer, tested on Korean"
pubDatetime: 2026-12-26T15:56:34+09:00
description: "It made fewer Korean errors than Apple Dictation in the maker's test, but not fewer than every Apple engine. What it does and where it falls short."
tags:
  - new models
  - Hugging Face
---

## Summary

- TinyASR is a small speech-to-text model from Telegram that runs <strong>on the device itself</strong>, with models for 75 languages, including Korean.
- In the maker's Korean test it got <strong>5.5%</strong> of characters wrong, against 8.5% for Apple Dictation. Another Apple engine did slightly better, at 5.3%.
- A model is about <strong>34 MB</strong> to download. Whisper Large v3, a well-known open model, is 3.1 GB.

This post summarizes the maker's [model card](https://huggingface.co/TelegramMessenger/TinyASR). I have not run the model or reproduced its numbers. It entered the Hugging Face trending list at #59 in my 2026-12-24 snapshot; trending measures current attention, not quality. The post was written with AI, and its numbers were checked against the card automatically.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/wf1npdfTFaw" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

The Short above is narrated in Korean.

## How well does it handle Korean?

The score is the character error rate: the share of characters that come out wrong. Lower is better.

| Korean test | TinyASR | Apple Speech | Apple Dictation | Google MLKit |
|---|---:|---:|---:|---:|
| FLEURS | 5.5% | 5.3% | 8.5% | 8.2% |
| Common Voice 17 | 5.1% | 6.4% | 15.9% | 11.9% |

"Better than Apple" therefore depends on which Apple engine you mean. TinyASR beats Apple Dictation in both tests, while Apple Speech wins one and loses one.

Whisper Large v3 is more accurate on FLEURS, with 4.91% errors, but its download is far larger.

## Speed and features

- On a Samsung Galaxy Z Fold7 it runs at about 39 times real time, so a 39-minute recording would take about one minute.
- It shows text live while you speak, then can make a second, more accurate pass over the finished recording.
- Punctuation, capitalization, and word timestamps are included.

## Before you use it

- Quality varies a lot by language. Kurdish (Kurmanji) has a word error rate of 34.8% on FLEURS.
- In English, Apple Speech is ahead in both tests.
- The license is GPL v3. If you distribute an app that includes it, the maker asks you to release your app's source code.
- It is a library for developers, not a finished app, although the project has a web demo.
