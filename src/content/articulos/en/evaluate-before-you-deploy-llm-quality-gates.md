---
key: evaluar-antes-de-desplegar-llms
title: 'Evaluate before you deploy: quality gates for LLMs'
description: 'Prompts versioned per environment, reference datasets, one model judging another, and alerts on errors, latency and traffic drops.'
category: 'LLMOps'
readingTime: 6
order: 5
draft: false
color: red
ficha:
  rol: 'Design of the evaluation and deployment process'
  contexto: 'Prompt changes reaching production without tests'
  usuarios: 'Teams building assistants and agents'
  piezas: 'Prompt registry, reference datasets, LLM-as-judge, alerts'
tags: ['LLMOps', 'Evaluation', 'CI/CD', 'Observability']
---

A one-line change to a prompt can break an entire product, and the worst part is that it doesn't fail: it still answers, just worse. That's why the most important mindset shift was treating the prompt as code: versioned, reviewed, tested and deployed.

## Prompts versioned and activated per environment

Every prompt has versions, and every environment activates its own. Development can be testing the new version while production stays on the previous one. Rolling back means moving a pointer, not digging through history to find what the prompt said last week.

## The gate: nothing ships without evaluation

Before promoting a version, it runs against a reference dataset: real (or representative) questions with the expected answer or, at least, the criteria a good answer has to meet.

The datasets are built and maintained by the team that knows the domain, not by the platform team. The platform provides the mechanism; the product provides the criteria. Every time an error shows up in production, that case is added to the dataset so it doesn't happen again.

## One model judging another

Reviewing hundreds of answers by hand doesn't scale, so a model evaluates another model's answers against written criteria: whether it's correct, whether it's grounded in the sources, whether it keeps the right tone. If the score doesn't clear the threshold, the version doesn't ship.

## After the deployment

The gate isn't enough. In production we alert on error rate, latency and, above all, traffic drops: they are often the first sign that something broke for users, even if everything "works".

## What went wrong

At first we trusted the judge model too much. It approved answers that sounded right but were wrong, because it was grading form more than substance. We fixed it with more concrete criteria, examples of good and bad answers in its instructions, and a periodic human review of a sample to calibrate the judge against people.

## What I would do differently

I would start with a small but well-curated dataset rather than a large, noisy one. Twenty well-chosen cases teach more than a thousand generated without judgment.
