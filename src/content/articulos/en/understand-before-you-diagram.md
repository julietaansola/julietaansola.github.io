---
key: entender-antes-de-diagramar
title: 'Understand before you diagram'
description: 'What I learned as a Solutions Architect: the best architecture starts with understanding what the customer needs, not with picking services.'
category: 'Architecture'
readingTime: 5
order: 2
draft: false
color: green
ficha:
  rol: 'Solutions Architect'
  contexto: 'Technical advisory for companies of many sizes and industries'
  usuarios: 'Technical and business teams at each customer'
  piezas: 'Interviews, requirements, diagrams, proofs of concept'
tags: ['Architecture', 'Cloud', 'Customers', 'Requirements']
---

As a Solutions Architect I worked with a huge number of companies, across very different industries and sizes. If I had to keep just one lesson from those years, it would be this: the most common mistake isn't choosing the wrong service. It's sitting down to draw a diagram before understanding what needs to be solved.

## The temptation to go straight to the technical

Technical people have a reflex: someone describes a problem and our head is already building the architecture. "We need to analyze data" becomes a data lake, a streaming pipeline and a dashboard before the other person has finished the sentence.

The problem is that the diagram answers the question we imagined, not the one the customer had. And a neat diagram gives a false sense of progress: it looks like something has been solved, when nothing has been understood yet.

## What I ask before I draw

Over time I built an order of questions that forces me to stay on the problem side:

1. **Which business decision or process is going to change?** If nobody can answer, there is no project yet.
2. **Who is going to use it, and how do they work today?** The current system, even if it's a spreadsheet, says a lot about what matters.
3. **What happens if we don't do it?** It measures the real urgency and sets priorities.
4. **What constraints exist?** Team, budget, regulation, deadlines, what's already in place.
5. **How will we know it worked?** Without a way to measure success, there is no way to choose between options.

Only with those answers does it make sense to talk about services.

## The requirement behind the request

Very often the initial request already comes with the solution baked in: "we want a machine learning model", "we need to migrate to Kubernetes". It's worth asking why. Sometimes the answer confirms the path; other times it turns out the real problem could be solved with something much simpler, or that something else had to be solved first.

It's not about distrusting the customer, but about helping them separate the goal from the tool. The customer knows their business; my job is to translate it into an architecture, not to replace it with the one I like.

## What went wrong

Especially early on, I would show up to a meeting with a reference architecture ready to present. Technically it was solid. But ten minutes in it was clear the team had no way to operate it, or that the problem that hurt the most was a different one. The conversation turned into defending a diagram instead of understanding a need.

## What I do differently now

- The first meeting is for listening. If I draw anything, it's the current process, not the solution.
- I write the problem down in one or two sentences and validate it with the customer before proposing anything.
- I present options with their costs and risks, not a single "right" answer.
- I design for the team that will operate it, not for the ideal diagram.

The best architecture isn't the most complete one: it's the one that solves the right problem with what that team can sustain.
