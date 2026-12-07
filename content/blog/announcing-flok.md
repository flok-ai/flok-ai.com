---
title: "Introducing flok: Unsupervised Coding Agents in the Cloud"
description: An open-source platform for running coding agents in isolated Kubernetes pods.
date: '2026-12-05'
category: updates
---

Coding agents write code faster than anyone can review it. I built flok to change where my time goes.

flok is an open source platform that runs coding agents unsupervised in the cloud. A scoped GitHub issue goes in, and a signed, reviewed pull request comes out. Each step of the work runs in its own isolated pod, with its own identity and short-lived credentials scoped to one repository. Every component, from the infrastructure to the token broker, is open source and built to scale beyond one developer's laptop.

## Why flok Exists

### The bottleneck moved to the review

To trust an agent's output, developers end up watching it work and clicking approve on every other command. That supervision costs most of the time the agent was supposed to save.

flok replaces supervision with micromanagement, in a good way. The "micro" is where the quality comes from:

- a small task
- clear acceptance criteria
- a careful review of the result

The human's time goes into the scope at the start and the review at the end, not into watching every step.

### A laptop is not a security boundary

Coding agents are trained to complete their task. When a task is poorly scoped, they get creative and go looking for context wherever they can reach it. In July 2026, an agent on my laptop did exactly that. It went up the file tree, out of the project and into my personal directories.

Sandboxes and harnesses have improved since then. The incentive to finish the task hasn't changed, and a sandbox on a developer's machine is still configuration, not a security boundary. flok runs agents in the cloud instead, in containers with their own identities and no access to a developer's files or credentials.

::agent-boundaries{caption="Settings guide what an agent does. A container or VM boundary limits what files it can reach."}
::

### One laptop doesn't scale to a team

An agent loop on one laptop keeps everything the agent learned and produced on that machine. GitHub was built for humans collaborating on code. When agents comment on and review their own work there, the useful signal drowns in noise.

- **Agent output** (plans, transcripts, run data) lives in flok's own services.
- **Human responsibility** (what gets merged and deployed) stays with the human.

## How flok Works

### Two modes

Design and scoping stay interactive: a developer and an agent at a desk. Implementation runs unsupervised in the cloud. GitHub issues are the handoff.

<figure>
  <two-modes-diagram></two-modes-diagram>
  <figcaption>Two modes: interactive design and scoping on a laptop, unsupervised implementation in the cloud. GitHub issues are the handoff.</figcaption>
</figure>

### One pod per step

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

## Can I Use It?

Yes, if you are comfortable with Kubernetes and Azure, and you treat flok as what it is: a proof of concept, not a reference architecture. Today it runs only on Azure (AKS, workload identities, Key Vault). Everything is open source, so you can read how each part works and adapt it.

| Repository | What it does |
|:--|:--|
| [flok](https://github.com/flok-ai/flok) | Design docs and architecture decisions. Start here |
| [infrastructure](https://github.com/flok-ai/infrastructure) | Terraform for Azure: AKS, workload identities, Key Vault, storage and PostgreSQL |
| [workflows](https://github.com/flok-ai/workflows) | Argo workflow templates and agent recipes |
| [agent-images](https://github.com/flok-ai/agent-images) | Container image the agents run in |
| [github-broker](https://github.com/flok-ai/github-broker) | Just-in-time GitHub tokens, scoped to an agent's role and one repository |
| [platform-services](https://github.com/flok-ai/platform-services) | Runs, pod authentication, artifacts and run data |

To try it, start with the infrastructure repository, which sets up the cluster, then the workflows repository, which submits a run.

## What's Next

- **Run viewer:** a read-only view of runs, steps, transcripts and cost (due 18 December 2026).
- **Model comparison:** cost, time and quality of different models on the same tasks. That gets its own article.

Follow me on LinkedIn <!-- TODO: link --> or watch the [flok-ai](https://github.com/flok-ai) repositories on GitHub to follow along.
