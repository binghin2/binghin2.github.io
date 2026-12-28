---
title: "FLiTo: From one image to 3D in a single step"
pubDatetime: 2026-12-28T13:59:57+09:00
description: "FLiTo turns an image into 3D. Here’s how its speed compares with LiTo, what the timings cover, and what you need to run it."
tags:
  - new models
  - Hugging Face
---

## Summary
- Apple’s FLiTo turns a 518 x 518 image into a 3D object in one generation step.
- On a MacBook with M5 Max, the one-step model took 3.2 s to produce 3D Gaussians, or soft 3D blobs, versus 188 s for its LiTo teacher.
- That timing excludes background removal and saving. The demo runs on a Mac or on Linux with an NVIDIA GPU, and the physically based mesh option is still a work in progress.

This post summarizes the maker's [model card](https://huggingface.co/apple/FLiTo). I have not run the model or reproduced its numbers. It was on the Hugging Face trending list at #17 in my 2026-12-28 snapshot; trending measures current attention, not quality. The post was written with AI, and its numbers were checked against the card automatically.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/kdXA22c2rcI" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

The Short above is narrated in Korean.

## From an image to a 3D object
FLiTo predicts latent tokens, a compact set of codes that LiTo decodes into either 3D Gaussians whose appearance changes with the viewing angle or meshes, which represent surfaces with connected polygons. Apple says its training objectives help preserve LiTo’s output quality during distillation, a technique in which a faster model learns from a teacher model.

## How the runtimes compare
The table measures the time from input image to 3D Gaussians, including token generation and decoding, averaged over 50 Objaverse objects. It does not measure mesh generation. The LiTo teacher uses 25 Heun steps, or numerical update steps, with guidance set to 3.0 to steer generation toward the input image.

| Model | Model file size | B200 | H100 | M5 Max |
|---|---|---|---|---|
| FLiTo one-step | 4.1 GB | 0.2 s | 0.2 s | 3.2 s |
| FLiTo four-step, DMD variant | 3.6 GB | 0.3 s | 0.4 s | 8.5 s |
| FLiTo four-step, MF variant | 4.1 GB | 0.4 s | 0.5 s | 9 s |
| LiTo teacher | 3.6 GB | 5.1 s | 6.5 s | 188 s |

## What to know before running it
The one-step model is faster on all the listed devices, but its file is larger than the DMD variant’s or the teacher’s. The demo downloads the model files it needs, and the code separately fetches DINOv2, which converts the input image into features the model can use. The optional PBR mesh, which uses physically based rendering to depict materials, requires an extra 0.33 GB model file. Review the `apple-amlr` license terms before using or redistributing the model.
