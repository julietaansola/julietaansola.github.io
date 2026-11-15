---
key: factura-de-la-nube-analizada-sola
title: 'The cloud bill, analyzed automatically every month'
description: 'A monthly serverless process that pulls the bill, analyzes it with an LLM and posts the summary to the team channel.'
category: 'FinOps'
readingTime: 4
order: 10
draft: false
color: signal
ficha:
  rol: 'Design and implementation'
  contexto: 'Reviewing the bill by hand every month took time and kept getting postponed'
  usuarios: 'Platform team and technical leadership'
  piezas: 'Scheduled serverless function, LLM, team messaging'
tags: ['FinOps', 'Serverless', 'LLM', 'Automation']
---

Reviewing costs isn't hard; doing it every month is. When it depended on someone remembering, it got postponed precisely in the months when it mattered most. The fix wasn't a more sophisticated tool, but taking people out of the "remembering" step.

## The process

1. A scheduled function pulls the month's bill.
2. Code groups it and compares it with the previous month: which services went up, which went down, what's new.
3. An LLM writes the analysis from those numbers: what changed, possible causes and what's worth a look.
4. The summary is posted to the team channel.

All serverless: nothing to keep running for something that executes once a month.

## What I ask the model for, and what I don't

The model writes, but the math is done by code. Language models are good at explaining and bad at adding up: if you ask them to calculate, they sometimes make things up with total confidence. By separating calculation from writing, every number in the summary is verifiable and the model only adds context.

## What went wrong

The first summaries were long and nobody read them. They listed every variation, even ones worth a few cents. We limited them to what crossed a threshold and to a maximum number of points, with the detail available for whoever wants it.

## What I would do differently

I would tag resources by team and project before automating the analysis. Knowing that a service went up is of little use if you don't know whose it is.
