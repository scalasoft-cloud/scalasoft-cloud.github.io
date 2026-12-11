---
title: "Grilling me softly: stress-testing a plan with AI and the whole team"
date: 2026-12-11
summary: An AI asks the hard questions about your plan, your colleagues vote and suggest answers live, and you stay the one who decides.
draft: true
---

*Use case · Pillars: People, AI without fear · Open source: [grilling-me-softly](https://github.com/scalasoft-cloud/grilling-me-softly)*

## Analysis: the problem

Asking an AI to "grill me" on a plan is one of the most useful things you can do before a big
decision. It asks the questions nobody in the meeting dares to ask, one at a time, with options
and a recommendation.

But it happens alone, in one person's terminal. The team that has to carry the decision
only hears about it afterwards. And the people with the best answers are often not the person
typing.

<span class="todo">TODO: the concrete situation that made you build it (team, decision, what went wrong before).</span>

## Metrics: what we looked at

<span class="todo">TODO: what you measure. Ideas: number of open questions found before the decision, how many
answers came from colleagues instead of the presenter, time to decision, how many decisions
were revisited later.</span>

## Theory: why it works

- **Grilling** makes hidden assumptions visible before they become expensive. The session
  is built on <span class="todo">TODO: link Matt Pocock's grilling skill</span>.
- **Decisions people helped shape are decisions they carry.** Voting and suggesting answers
  turns an audience into co-owners.
- **Psychological safety:** colleagues vote and comment from a browser, without having to
  interrupt the meeting. Quiet people speak up.
- **You stay the gate.** Nothing reaches the AI unless the presenter takes it. That makes
  it safe to try AI in a team without handing over control: *steer, don't fear.*

## Execution: how a session runs

1. The presenter starts the viewer next to the repo or document under discussion and posts
   the audience link in the meeting chat.
2. The presenter starts a Claude Code session and asks it to grill the plan.
3. Each question appears in every colleague's browser as a voting card: they vote, comment
   and suggest answers.
4. The presenter takes the best suggestion, or answers alone, and sends it back.
5. When the session ends, the links stop working.

Only text is shared: prompts, replies and questions. Tool calls, file contents and
system details never leave the presenter's machine.

![The presenter page with a question card and votes](presenter.png)
<span class="todo">TODO: screenshot of the presenter page (presenter.png).</span>

![A colleague's view while voting](audience.png)
<span class="todo">TODO: screenshot of the audience page (audience.png).</span>

## Results

<span class="todo">TODO: what happened. One real session, anonymized: how many questions, what the team found,
what changed in the plan, a quote from a participant.</span>

## Try it

The tool is free and open source: [github.com/scalasoft-cloud/grilling-me-softly](https://github.com/scalasoft-cloud/grilling-me-softly).
If you want to run a session like this with your team, write to [flow@scalasoft.cloud](mailto:flow@scalasoft.cloud).
