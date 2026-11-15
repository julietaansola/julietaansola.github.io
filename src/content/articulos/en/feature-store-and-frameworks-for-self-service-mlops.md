---
key: feature-store-y-frameworks-mlops
title: 'A feature store and frameworks so data science can deploy on its own'
description: 'An entity-key-frequency naming convention, pipeline and endpoint templates, and guides that coding assistants read too.'
category: 'MLOps'
readingTime: 5
order: 9
draft: false
color: accent
ficha:
  rol: 'Design of frameworks and conventions'
  contexto: 'Models that depended on engineering to reach production'
  usuarios: 'Data science'
  piezas: 'Feature store, pipeline and endpoint templates, guides'
tags: ['MLOps', 'Feature store', 'Templates', 'Self-service']
---

A model that lives in a notebook is useless to everyone. For a long time, taking it to production depended on engineering finding a gap to rewrite it. The goal was for data science to deploy on its own, without that meaning every team inventing its own path.

## Names that explain the data

Every feature is named `entity-key-frequency`. That tells you which entity it describes, which key it joins on and how often it's refreshed, without opening any documentation. It sounds like a detail, but it's what helped most for features to be reused instead of recomputed in every project.

## Templates for the happy path

We built templates for training pipelines and inference endpoints. People fill in what is specific to their model and the rest comes included: deployment, monitoring, permissions, model registration. The happy path is the shortest one; leaving it is possible, but it takes a conversation.

## Guides for people and for assistants

We wrote the guides knowing coding assistants would read them too. That changed how we wrote them: less prose, more complete examples; explicit rules instead of assumptions; one place per topic. It turned out that what helps an assistant generate correct code also helps a person who is new to the team.

## What went wrong

The first version of the templates tried to cover every case. It had so many options that it was harder to understand than writing the pipeline from scratch. We cut it down to the most common case and left the rare ones to extensions.

## What I would do differently

I would build the templates together with a real data science team from day one, with a real model. Designing for an imaginary user produces tools nobody asked for.
