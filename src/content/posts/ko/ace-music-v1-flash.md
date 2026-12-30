---
title: "ACE Music V1 Flash: 내 컴퓨터에서 곡 만들기"
pubDatetime: 2026-12-30T11:50:24+09:00
description: "곡 설명만으로 음악을 만들고 완성되기 전부터 들어 볼 수 있습니다. 생성 속도와 곡 품질, 가사 발음 평가를 살펴봅니다."
tags:
  - 새 모델
  - Hugging Face
---

## 요약
- ACE Music V1 Flash는 내 컴퓨터에서 실행하도록 만든 음악 생성 모델입니다. 곡이 완성되기 전부터 들어 볼 수 있습니다.
- 곡 설명만으로도 최대 10분 길이의 48 kHz 스테레오 음원을 만들 수 있습니다. 30개 언어 중 하나로 노래를 만들거나 연주곡을 만들 수 있고, 원하면 가사를 추가할 수 있습니다.
- 설치 안내에 따르면 디스크 공간은 약 13 GB가 필요하며, GPU 구성은 그래픽 메모리 8 GB부터 지원합니다. 라이선스 태그는 `other`이므로 사용 전에 조건을 확인해야 합니다.

이 글은 제작사가 올린 [모델 카드](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash)를 정리한 것입니다. 모델을 직접 돌려 보거나 수치를 재현하지 않았습니다. 2026-12-30 스냅샷에서 Hugging Face 트렌딩 91위였는데, 트렌딩은 지금 받는 관심이지 성능 순위가 아닙니다. 글은 AI로 썼고, 숫자는 카드와 자동으로 대조했습니다.

<div style="display:flex;justify-content:center;margin:1.5rem 0"><iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/Djr4n6GFsRs" title="YouTube Short" style="border:0;border-radius:12px;max-width:100%" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div>

## 곡을 만들고 악보 고치기
Flash는 멜로디와 코드를 일반 텍스트로 적는 ABC 기보법으로 악보를 먼저 만들고, 사용자가 고친 내용을 반영해 음원을 생성할 수 있습니다. 기존 곡을 입력해 커버 버전을 만들 수도 있습니다.

## 작동 방식과 비교 성능
Qwen3.5 2B 기반 언어 모델은 기본 설정에서 토큰마다 가운데 여덟 층을 두 번 실행합니다. 별도의 가중치를 추가하지 않고 24개 층을 32개 층처럼 쓰는 방식입니다. 토큰은 모델이 데이터를 처리하는 단위입니다.

제작사 측정에서 RTX 5090은 4.4초 만에 첫 소리를 냈습니다. 메모리 48 GB인 Apple M5 Max에서 악보와 4비트 가중치를 사용했을 때는 첫 소리가 나오기까지 10.7 ± 1.4초, 220초 길이의 곡이 완성되기까지 55.4 ± 16.4초가 걸렸습니다. M5 Max 수치는 제작사의 [GitHub 결과표](https://github.com/ACE-Music/ACE-Music-V1-Flash/blob/main/docs/RESULTS.md)에서 가져왔습니다.

| WildSongBench 지표 | Flash | Flash, 악보 사용 | YuE2, 악보 사용 |
| --- | --- | --- | --- |
| SongBench 평균, 곡 품질 | 6.582 | 6.517 | 6.494 |
| Q3O, 곡 설명을 얼마나 잘 반영했는지 보는 점수 | 4.791 | 4.729 | 4.682 |
| PER, 말소리의 기본 단위인 음소의 오류율. 낮을수록 좋음 | 0.0949 | 0.0812 | 0.0830 |

## 써 보기 전에 알아둘 점
Flash는 악보를 사용했을 때 음소 오류율은 낮아졌지만, 곡 품질과 설명 반영 점수는 악보를 쓰지 않았을 때보다 낮았습니다. 제작사는 중국어 94개와 영어 98개로 구성된 프롬프트 192개로 평가했습니다. 각 모델에는 곡 설명과 가사만 줬습니다. 프롬프트마다 두 곡을 만든 뒤 음소 오류율(PER)이 더 낮은 곡만 평가했습니다. 따라서 이 결과가 지원하는 보컬 언어 30개 전체를 보여 주는 것은 아닙니다.
