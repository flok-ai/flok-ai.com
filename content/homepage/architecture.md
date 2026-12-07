---
heading: High-level architecture
currentStatus: Argo Workflows orchestrates each Flok run. A trusted foreman step registers it, then the planner and coder run in separate pods. The webhook trigger and automated reviewer shown in the diagram are planned.
diagram:
  description: Flok’s target architecture on Kubernetes, showing GitHub, four namespaces, the AI gateway, and supporting cloud services. The adjacent list explains the seven arrows.
  linkLabel: Open full-size diagram
sequence:
  heading: Workflow sequence
  steps:
    - GitHub notifies the workflow service when an issue is ready.
    - The workflow service submits the run to Argo Workflows.
    - Argo starts a fresh pod for each agent step.
    - The pod requests a short-lived GitHub token scoped to its role and repository.
    - The agent calls models through the AI gateway.
    - The agent pushes commits and posts updates to GitHub.
    - The agent reports status to platform services and stores handoff artifacts in object storage.
designLink:
  label: Read the architecture and implementation status
  href: https://github.com/flok-ai/flok/blob/main/architecture/02-architecture.md
---

Session-based coding tools give _individual developers_ a useful loop. Scaling that loop across teams calls for shared infrastructure with clear security boundaries. Leveraging my experience as an enterprise architect, I designed Flok around isolated Kubernetes pods and short-lived GitHub credentials scoped to each agent’s role and repository.
