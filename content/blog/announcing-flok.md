---
title: "Introducing flok: Unsupervised Coding Agents in the Cloud"
description: An open-source platform for running coding agents in isolated Kubernetes pods.
date: '2026-12-07'
category: updates
---

flok is an open source platform that runs coding agents unsupervised in isolated pods in Kubernetes. A scoped GitHub issue goes in, and a signed, reviewed pull request comes out. Each step of the work runs in its own pod, **with its own identity and short-lived credentials with granular permissions scoped to one repository**. Every component, from the infrastructure to the token broker, is open source and built to scale beyond one developer's laptop.

## Why flok Exists

### The bottleneck moved to the review

Full access can remove the approval prompts. Developers still spend time watching the agent work, catching misunderstandings, and stepping in when the code veers off course. That supervision eats into the time the agent was supposed to save.

flok replaces supervision with micromanagement, in a good way. The "micro" is where the quality comes from:

- a small task
- clear acceptance criteria
- a careful review of the result

The human's time goes into the scope at the start and the review at the end, not into watching every step.

### A laptop is not a security boundary

Reinforcement learning from human feedback (RLHF) uses reward signals during training. If that signal favors a completed task without fully capturing how it should be done, the model can learn shortcuts that score well.

On a laptop, a poorly scoped task can send an agent looking for context in any directory it can read. In July 2026, an agent on my laptop did exactly that. It went up the file tree, out of the project and into my personal directories.

Sandboxes and harnesses have improved since then. But the incentive to finish the task hasn't changed, and a sandbox on a developer's machine is still configuration, not a security boundary. flok runs agents in the cloud instead, in containers with their own identities and no access to a developer's files or credentials.

::agent-boundaries{caption="Settings guide what an agent does. A container or VM boundary limits what files it can reach."}
::

### One laptop doesn't scale to a team

An agent loop on one laptop keeps everything the agent learned and produced on that machine. GitHub was built for humans collaborating on code. When agents comment on and review their own work there, the useful signal drowns in noise.

- **Agent output** (plans, transcripts, run data) lives in flok's own services.
- **Human responsibility** (what gets merged and deployed) stays with the human.

## The Flok workflow

I designed Flok based on my personal workflow as an architect and engineer with 20 years experience in web.

<figure>
  <two-modes-diagram></two-modes-diagram>
  <figcaption>Two modes: interactive design and scoping on a laptop, unsupervised implementation in the cloud. GitHub issues are the handoff.</figcaption>
</figure>

Design and scoping stay interactive: a developer and an agent at a desk. Implementation runs unsupervised in the cloud.

### Humans build systems

Product decisions stay with the human developer. In an interactive session, the developer pairs with an agent to explore options, clarify who the product serves, and scope the work.

If a task is vague, an agent can deliver features and even entire products that works for the human who wrote the prompt. But the underlying code might look like it was stitched together from Stack Overflow snippets. Before implementation starts, define the scope of the task. Spell out how the change fits into the architecture and what the code needs to support as requirements evolve.

**GitHub issues are the human handoff**. The developer and agent capture the expected outcome, acceptance criteria, and the architecture decisions that constrain the work. If an approach already failed, record why so it's not repeated. If an interface, name, or component location matters, specify it. That gives the cloud planner a starting point to refine and saves the coder from searching the repository for decisions the team has already made.

The [step reporting issue (platform-services#56)](https://github.com/flok-ai/platform-services/issues/56) shows what that looks like, from the API contract to the details clarified in comments. And to scale across teams these plans need to live in GitHub (or GitLab) and not on the developer's laptop. 

### Agents write code

A planner writes the plan, a coder implements it and opens the pull request, and a reviewer checks the result. Each step runs in its own pod and gets a GitHub token scoped to its role and one repository.

### Any model, from any provider, per step

- **Cost:** a frontier model can scope the work, and a standard model can write the code once the task is small and clear.
- **Review:** a reviewer from a different model family than the coder doesn't share the coder's blind spots.

## What Works Today

flok is early. These parts work end to end on Azure today:

- **Workflow:** planner, coder and reviewer steps, plus one fix round if the reviewer requests changes.
- **Agent identity:** each agent has its own GitHub identity and GPG-signs its commits. No shared GitHub token is in use.
- **Just-in-time credentials:** a token broker gives each agent pod a GitHub token scoped to its role and one repository.
- **Run data:** each step reports its time, token usage, cost and transcript.
- **Evals:** a first eval passed, on a frozen copy of a real repository, graded by hidden tests. About 3 minutes, for $0.15.
- **Dogfooding:** flok's agents have opened pull requests on flok's own infrastructure repository.

```text [Argo workflow output]
Name:                initial-release-bf6qb
Namespace:           agents
ServiceAccount:      planner
Status:              Succeeded
Conditions:
 PodRunning          False
 Completed           True
Created:             Fri Dec 04 17:39:46 +0100 (12 minutes ago)
Started:             Fri Dec 04 17:39:46 +0100 (12 minutes ago)
Finished:            Fri Dec 04 17:51:58 +0100 (1 second ago)
Duration:            12 minutes 12 seconds
Progress:            5/5
ResourcesDuration:   22m7s*(100Mi memory),2m8s*(1 cpu)
Parameters:
  acr:               aisdlctb1fcr.azurecr.io
  repository:        flok-ai/infrastructure
  issue:             47
  planner_model:     openai/gpt-5.2-codex
  coder_model:       openai/gpt-5.2-codex
  reviewer_model:    openai/gpt-5.2-codex
  coder_fix_model:   openai/gpt-5.2-codex
Output Parameters:
  pr-url:            https://github.com/flok-ai/infrastructure/pull/65

STEP                             TEMPLATE                   PODNAME                                       DURATION  MESSAGE
 ✔ initial-release-bf6qb         initial-release
 ├───✔ foreman                   foreman/foreman            initial-release-bf6qb-foreman-1115979559      12s
 ├───✔ planner                   planner                    initial-release-bf6qb-planner-1846833548      2m
 ├───✔ coder                     coder                      initial-release-bf6qb-coder-831089454         7m
 ├───✔ reviewer                  reviewer                   initial-release-bf6qb-reviewer-870429893      40s
 └───○ coder-fix                 coder-fix                                                                          when 'approve == changes_requested' evaluated false

 ✔ initial-release-bf6qb.onExit  report-run
 └───✔ run-reporter              run-reporter/run-reporter  initial-release-bf6qb-run-reporter-613204215  4s
```

## Can I Try flok?

Yes. Everything is open source, so you can explore the platform and see how each component works. Flok is a minimum viable product (MVP) and still a work in progress. It’s designed to run on different clouds and uses foundation-governed technologies that enterprises can build on. Today, Flok runs only on Azure, using AKS, workload identities, and Key Vault.

| Repository | What it does |
|:--|:--|
| [flok](https://github.com/flok-ai/flok) | Design docs and architecture decisions. Start here |
| [infrastructure](https://github.com/flok-ai/infrastructure) | Terraform for Azure: AKS, workload identities, Key Vault, storage and PostgreSQL |
| [workflows](https://github.com/flok-ai/workflows) | Argo workflow templates and agent recipes |
| [agent-images](https://github.com/flok-ai/agent-images) | Container image the agents run in |
| [github-broker](https://github.com/flok-ai/github-broker) | Just-in-time GitHub tokens, scoped to an agent's role and one repository |
| [platform-services](https://github.com/flok-ai/platform-services) | Runs, pod authentication, artifacts and run data |

The current setup runs against a fixed set of repositories. Running it against your own repositories requires changes to the allowlist and GitHub app setup. This will be changing in the coming weeks before Christmas. 

## What’s Next

Follow the [flok-platform project board](https://github.com/orgs/flok-ai/projects/1) for the roadmap and this blog for weekly updates.

- **Workflow runs UI:** A read-only view of runs, steps, transcripts, and cost. Target date: 18 December 2026.
- **Model comparison:** A future article comparing cost, time, and quality across models on the same tasks.

Finally, in case you made it this far and are wondering why I’m open sourcing Flok for free, I built it as a portfolio project to demonstrate my expertise in cloud-native and AI engineering. I’m currently open to full-time roles based in Munich, Germany. If you have an opportunity and want to chat [email me](mailto:hello@julie.io) or [schedule a call](https://jngo.io/meet).
