---
title: "Pokka 1.0: Local speech streaming in 25 languages"
pubDatetime: 2026-12-27T14:28:09+09:00
description: "Pokka 1.0 streams speech as it generates it on your device. See how Pokka and Pokka Mini compare on speed, quality, and language support."
tags:
  - new models
  - Hugging Face
---

## Summary
- Pokka 1.0 is a text-to-speech family that streams audio as it generates it, without cloud calls during speech generation.
- The full model covers 25 languages and includes 40 built-in voices. Pokka Mini covers 15 languages and runs faster in the developer’s tests.
- The speed figures below come from an Apple M4 Pro. The slim web bundle can use voice presets but cannot clone a voice directly from a recording.

This post summarizes the maker's [model card](https://huggingface.co/bgub/pokka). I have not run the model or reproduced its numbers. It entered the Hugging Face trending list at #90 in my 2026-12-26 snapshot; trending measures current attention, not quality. The post was written with AI, and its numbers were checked against the card automatically.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/R5CCKsolfX4" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

The Short above is narrated in Korean.

## Read text aloud or use a reference voice
The developer positions Pokka for reading articles and books, accessibility, and voice assistants. The standard bundles can imitate a voice from five seconds of reference audio without training on that voice, even when the output is in a different language.

## Mini is faster, but quality depends on the test
The developer tested the Q8 bundles, which use 8-bit compression, against Kokoro-82M running in MLX with the BF16 number format. First audio measures the wait before audio starts coming out in a three-sentence test. Speed is relative to playback. In the 50-sample English studio test, WER is word error rate, where lower is better, and UTMOS estimates perceived speech quality, where higher is better.

| Model | Disk size | First audio | Metal / CPU speed | English WER / UTMOS |
|---|---:|---:|---:|---:|
| Pokka | 497 MB | 37.0 ms | 24.6× / 9.7× | 1.32% / 4.325 |
| Pokka Mini | 162 MB | 8.7 ms | 75.4× / 39.7× | 1.20% / 4.061 |
| Kokoro-82M (MLX BF16) | 355 MB | 532.8 ms | 32.5× / 13.6× | 0.84% / 4.398 |

Kokoro did better on both English metrics but took longer to produce its first audio. Its size excludes external text-processing components and MLX or PyTorch.

## Before you install
Prebuilt packages require Python 3.12 or later. The runtime tries Apple Silicon’s Metal GPU backend, then hardware WebGPU, then CPU. Japanese needs an optional package. The 143 MB web bundle accepts presets or previously encoded voices.

Pokka does not follow acting cues or sing. Long text should be split at sentence boundaries, which the standard generation and streaming APIs do automatically. Naturalness varies by language. The source code and model weights are released under the Apache License 2.0; third-party components and voice presets keep their own licenses.
