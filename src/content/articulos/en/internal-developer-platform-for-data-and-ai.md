---
key: internal-developer-platform-datos-ia
title: 'An Internal Developer Platform for data and AI'
description: 'How I designed a self-service portal where infrastructure is requested through a form, deployed through a pull request and, when something fails, says so.'
category: 'Platform engineering'
readingTime: 6
order: 1
draft: false
color: accent
ficha:
  rol: 'Platform design and technical leadership'
  contexto: 'Data and AI teams waiting on another team for infrastructure'
  usuarios: 'Data engineering, data science and product teams'
  piezas: 'Portal, IaC blueprints, GitOps repository, permissions engine'
tags: ['Platform engineering', 'IaC', 'GitOps', 'Self-service', 'Permissions']
---

For a long time, requesting infrastructure for a data project meant opening a ticket and waiting. The platform team was the bottleneck, and not for lack of effort: every request was slightly different, and every difference needed a conversation. When we started designing an Internal Developer Platform, the goal wasn't "to have a portal". It was to make the right path also the shortest one.

These are the decisions that mattered most. The tools came later.

## The blueprint is the contract

The first thing I decided was that the portal would not have hand-written forms. Each infrastructure blueprint (a versioned module with its variables file) is the contract: the portal reads that file and builds the form from the types, descriptions and validations that are already there.

It sounds like a detail, but it changed the conversation. If someone wants a new field, they don't ask for "a portal change": the blueprint changes, gets reviewed like any other code, and the form updates itself. There is a single source of truth, and it lives next to the infrastructure.

## Three layers of values

The classic problem with infrastructure forms is that they ask too much. I split the values into three layers:

1. **What the user edits.** Project name, size, whether it needs a GPU. Few things, all of them meaningful to the person asking.
2. **What depends on the ecosystem.** Networks, accounts, domain conventions. The platform resolves them based on where things are deployed; nobody types them.
3. **What the infrastructure discovers on its own.** Identifiers that only exist after something is created, endpoints, versions. They are read at deploy time.

The rule was: if a value can be inferred, don't ask for it. Every field we removed from the form is one less possible mistake.

## Everything ships through a pull request

No deployment goes out "directly" from the portal. The portal opens a pull request against a repository with a fixed structure: `domain/project/environment`. The values from all three layers land there, already resolved.

I chose this path because it gave us three things for free that I would otherwise have had to build: history, review and the ability to roll back. On top of that, the folder tree says exactly what exists and where, without querying any database. For audits, it was the best decision we made.

## Permissions as user + role + scope

Permissions are modeled as a tuple: **user + role + scope**, where the scope can be global, a domain or a project. Roles are cumulative: a role in a domain gives you that role in all its projects, and adding another role on a specific project takes nothing away.

I first tried a model with fixed roles per team, and it broke as soon as the first person working across two domains showed up. Thinking in scopes instead of teams made it much simpler to reason about and to audit.

## "Needs intervention" is a state, not a failure

This is what I would do differently from the start. In the first version, when a deployment failed, the platform retried. Sometimes that worked; often it didn't, and the request kept spinning without anyone knowing why.

We replaced that with an explicit state: **needs intervention**. If something fails in a way a retry won't fix (a missing permission, a quota, an invalid value), the request stops, shows the error in plain language and notifies whoever has to act. Silent retries hide problems; a visible state turns them into work someone can do.

It was hard to accept because it looks "worse" on a dashboard: red requests show up. But that red is honest, and trust in the platform grew precisely because of it.

## What I take away

- Design the contract before the interface. If the form comes from the code, it never drifts.
- Every field that can be inferred is a field you don't need to ask for.
- Git already solved history and review: use it.
- Think about permissions by scope, not by org chart.
- Failing visibly beats retrying blindly.

The result I care about most: requesting infrastructure went from taking days to taking minutes.
