---
title: "텔레그램의 34MB 받아쓰기 AI, 한국어는 얼마나 정확할까"
pubDatetime: 2026-12-26T15:56:34+09:00
description: "제작사 시험에서 애플 받아쓰기보다 한국어를 덜 틀린 TinyASR. 애플의 다른 엔진에는 조금 뒤졌습니다. 성능과 한계를 정리했습니다."
tags:
  - 새 모델
  - Hugging Face
---

## 요약

- TinyASR은 텔레그램이 만든 작은 받아쓰기 모델입니다. <strong>기기 안에서</strong> 돌아가고, 한국어를 포함해 75개 언어를 지원합니다.
- 제작사의 한국어 시험에서 글자의 <strong>5.5%</strong>를 틀렸습니다. 애플 받아쓰기는 8.5%였고, 애플의 다른 엔진은 5.3%로 조금 더 정확했습니다.
- 내려받는 용량은 모델 하나에 약 <strong>34MB</strong>입니다. 널리 쓰이는 공개 모델 Whisper Large v3는 3.1GB입니다.

이 글은 제작사가 올린 [모델 카드](https://huggingface.co/TelegramMessenger/TinyASR)를 정리한 것입니다. 모델을 직접 돌려 보거나 수치를 재현하지 않았습니다. 2026-12-24 스냅샷에서 Hugging Face 트렌딩 59위로 처음 보였는데, 트렌딩은 지금 받는 관심이지 성능 순위가 아닙니다. 글은 AI로 썼고, 숫자는 카드와 자동으로 대조했습니다.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/wf1npdfTFaw" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

## 한국어를 얼마나 잘 받아쓸까

아래 점수는 글자 오류율, 곧 잘못 받아쓴 글자의 비율입니다. 낮을수록 좋습니다.

| 한국어 시험 | TinyASR | Apple Speech | Apple Dictation (받아쓰기) | Google MLKit |
|---|---:|---:|---:|---:|
| FLEURS | 5.5% | 5.3% | 8.5% | 8.2% |
| Common Voice 17 | 5.1% | 6.4% | 15.9% | 11.9% |

그래서 "애플보다 정확하다"는 말은 어느 엔진과 비교하느냐에 따라 달라집니다. Apple Dictation보다는 두 시험 모두 정확했고, Apple Speech와는 한 번씩 이기고 졌습니다.

Whisper Large v3는 FLEURS에서 4.91%로 더 정확하지만, 용량이 훨씬 큽니다.

## 속도와 기능

- 갤럭시 Z 폴드7에서 실시간의 약 39배로 처리합니다. 39분짜리 녹음이면 약 1분이 걸리는 셈입니다.
- 말하는 동안 글자를 바로 보여 주고, 녹음이 끝나면 한 번 더 훑어 더 정확하게 고칠 수 있습니다.
- 문장 부호와 대소문자, 단어별 시간 표시도 넣어 줍니다.

## 써 보기 전에

- 언어마다 차이가 큽니다. 쿠르드어(쿠르만지)는 FLEURS에서 단어 오류율이 34.8%입니다.
- 영어는 두 시험 모두 Apple Speech가 앞섭니다.
- 라이선스는 GPL v3입니다. 이 모델을 넣은 앱을 배포한다면 앱의 소스 코드도 공개해 달라고 제작사는 요청합니다.
- 완성된 앱이 아니라 개발자용 라이브러리입니다. 웹 데모는 있습니다.
