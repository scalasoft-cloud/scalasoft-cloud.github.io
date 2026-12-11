---
title: "Finding the constraint: a Theory of Constraints analysis of a dev team's pipeline"
date: 2026-12-11
summary: One session with Jira and GitLab data showed where work really waits, and what to change first.
draft: true
---

*Use case · Pillar: Flow*

<!--
Before publishing, anonymize everything:
- no client, product or colleague names; say "a product team of N developers in <industry>"
- no Jira keys, GitLab project paths, URLs or screenshots with names or avatars
- round or scale numbers if they could identify the client; say so in the text
- ask the client for consent if they would still recognize themselves
-->

## Analysis: the situation

<span class="todo">TODO: the team (size, domain, anonymized), the complaint ("we are always late",
"releases take weeks"), and the question the session set out to answer.</span>

## Metrics: what the data showed

<span class="todo">TODO: what you pulled from Jira and GitLab and what it showed. Typical figures:
cycle time per stage (in progress → review → QA → deploy), wait time vs. work time,
work in progress per stage, throughput per week, age of open items.</span>

![Where work waits, per stage](wait-per-stage.png)
<span class="todo">TODO: chart of wait time per stage (wait-per-stage.png).</span>

## Theory: the Five Focusing Steps

The Theory of Constraints says a system delivers only as fast as its slowest step.
Improving anything else adds no speed, it only piles up more waiting work.

1. **Identify** the constraint: the stage where work waits longest.
2. **Exploit** it: make sure the constraint never waits for work and never does work it shouldn't.
3. **Subordinate** everything else to it: other stages work at its pace, not faster.
4. **Elevate** it: only now invest in more capacity there.
5. **Repeat**: the constraint moves. Go back to step 1.

<span class="todo">TODO: which step the team was in, and why.</span>

## Execution: the session

<span class="todo">TODO: how the session ran with the Jira and GitLab tools: what you asked, what the
AI pulled and computed, where the team challenged the numbers. Screenshots or a short
transcript excerpt (anonymized).</span>

## Results

<span class="todo">TODO: what the team changed (e.g. a WIP limit on review) and what happened to
cycle time and throughput afterwards. If it's too early, say so and promise a follow-up.</span>

## Try it

<span class="todo">TODO: link the open-source tooling once it's published (flow-metrics).</span>
Want this analysis for your team? Write to [flow@scalasoft.cloud](mailto:flow@scalasoft.cloud).
