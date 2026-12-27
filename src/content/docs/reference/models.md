---
title: Model catalog
description: Every model behind the Olaverse API, and the free endpoints for discovery and health.
---

All Olaverse models are open-weight and published on [Hugging Face](https://huggingface.co/olaverse), with model cards covering training data, benchmarks and limitations.

## Decisions

`POST /v1/decide` · [Decisions](/api/decisions/)

| Model | Size | Notes |
| --- | --- | --- |
| [`purplemist-mini-2.0`](https://huggingface.co/olaverse/PurpleMIST-Mini-2.0) (default) | 4.5B | English, eight African languages and ten other major languages; Flash-1.0 accuracy at half the size; reads images. Up to 65,536 tokens of state, images included. |

## Document extraction

`POST /v1/extract` · [Document extraction](/api/extraction/)

| Model | Size | Notes |
| --- | --- | --- |
| [`mist-extract-1.0`](https://huggingface.co/olaverse/MIST-Extract-1.0) (default) | 4B | Most accurate. |

## Language identification

`POST /v1/language-id` · [Language identification](/api/language-id/)

| Model | Notes |
| --- | --- |
| [`lid-neural-608`](https://huggingface.co/olaverse/lid-neural-608) (default) | Most accurate, across 608 languages. |
| [`lid-lite-608`](https://huggingface.co/olaverse/lid-lite-608) | fastText; the fastest. |

## Diacritic restoration

`POST /v1/diacritize` · [Diacritic restoration](/api/diacritics/)

| Model | Notes |
| --- | --- |
| `diacnet-2.0` (default) | Best accuracy, and meaning hints for ambiguous words. |
| `diacnet-mini-2.0` | Nearly the same accuracy at half the size. |
| `diactag-2.0` | Cheapest and fastest. Never changes a letter and detects the language itself. |

## Text to speech

`POST /v1/speech` · [Text to speech](/api/speech/)

| Model | Size | Notes |
| --- | --- | --- |
| [`mist-tts-mini-1.0`](https://huggingface.co/olaverse/MIST-TTS-Mini-1.0) (default) | 89M | Ten languages and 55 built-in voices. Up to 2,000 characters a call, returned as MP3 or WAV. |
| [`mist-tts-1.1`](https://huggingface.co/olaverse/MIST-TTS-1.1) | 336M | 30 languages and 94 built-in voices; any voice speaks any language. Up to 1,000 characters a call. |

## Question generation

`POST /v1/questions/generate` · [Question generation](/api/questions/)

| Model | Size | Notes |
| --- | --- | --- |
| [`mist-qg-1.1`](https://huggingface.co/olaverse/MIST-QG-1.1) | 4B | Passages in 324 languages; questions in the passage's own language, English, French, or 30 widely spoken languages. Passages up to 100,000 characters, split into ~2,000-character chunks; `n` from 1 to 100, or `"auto"`. Replaces `mist-qg-1.5b`. |

## Exam questions, quizzes and writing feedback

`POST /v1/questions/exam`, `/v1/questions/quiz`, `/v1/questions/coach` · [Exam questions & quizzes](/api/exam-questions/)

| Model | Size | Notes |
| --- | --- | --- |
| [`mist-qg-instruct-1.0`](https://huggingface.co/olaverse/MIST-QG-Instruct-1.0) | 4B | Exam items to order (5 types, 1 to 50 per request, sources up to 200,000 characters), lesson quizzes in 6 question types, and story-coaching questions. 34 languages, strongest in English. Also on `/v1/chat/completions`. |

## Utility endpoints

| Endpoint | Key | What it does |
| --- | --- | --- |
| `GET /v1/models` | no | Lists every model with its endpoint, status (available / coming soon), billing unit, price and languages. |
| `GET /health` | no | `{"status": "ok", ...}` |

```bash
curl "$OLAVERSE_URL/v1/models"
```
