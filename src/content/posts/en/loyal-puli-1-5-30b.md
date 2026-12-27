---
title: "Loyal Puli 1.5: A 6.9 GB model for local assistants"
pubDatetime: 2026-12-28T06:49:39+09:00
description: "A text-only assistant model that comes close to its 16-bit base on Loyal AI’s tool tests but trails it on coding and task completion."
tags:
  - new models
  - Hugging Face
---

## Summary
- Loyal Puli 1.5 is a text-only version of Meta’s Muse Glimmer 1.5 30B for local assistants, with 27.85B parameters, the values the model uses to process text.
- The packed download is 6.9 GB versus 55.7 GB for the same model at 16 bits. Most weights, the values that shape the model’s output, are stored as one of three values: −1, 0 or +1.
- Running the packed version requires an Apple silicon Mac or one CUDA GPU. The license tag is `other`; check the applicable terms before reusing or redistributing it.

This post summarizes the maker's [model card](https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B). I have not run the model or reproduced its numbers. It entered the Hugging Face trending list at #85 in my 2026-12-26 snapshot; trending measures current attention, not quality. The post was written with AI, and its numbers were checked against the card automatically.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/XgWvMSRStS8" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

The Short above is narrated in Korean.

## What it can do
The model can call tools through its chat template, which formats the conversation for the model. You can set how much reasoning it does before answering. The context, the amount of text it can handle at once, is 131,072 tokens, or pieces of text.

## Where it gains and where it falls short
Loyal AI reports that Puli 1.5 beats the original Puli on all seven tests but trails the 16-bit base on every one. Loyal AI tested Puli 1.5 and the base with the same setup, prompts and random seeds, allowing up to 64K tokens per answer. The original Puli scores come from its own card. Both tool tests are Loyal AI’s own.

| What was tested | Original Puli | Puli 1.5 | 16-bit base |
|---|---:|---:|---:|
| Making several tool calls at once | 64.0 | 91.0 | 92.0 |
| Tool calling | 78.3 | 87.5 | 91.7 |
| Following instructions | 84.3 | 88.2 | 93.7 |
| Solving user problems | 80.6 | 82.4 | 91.0 |
| Writing code | 76.2 | 82.9 | 93.9 |
| Reasoning through long stories | 61.8 | 65.5 | 79.4 |
| Completing tasks, including banking | 62.0 | 66.3 | 81.8 |

## Memory and disk space before you run it
In Loyal AI’s short packed chats, memory peaked at 9.6 GB on an M5 Max and 7.4 GB of GPU memory on an H200. The packed files need Loyal AI’s loaders. GGUF, a model file format for tools like llama.cpp, runs on CPU or GPU and uses 7.6 to 29.6 GB of disk space. Serving through vLLM requires another 56 GB of disk space beyond the download and a GPU setup that fits the 16-bit model.
