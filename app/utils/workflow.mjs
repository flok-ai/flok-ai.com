/* eslint-disable -- Legacy prototype controller. Remove this exemption when the controller is refactored. */
const steps = [
  { kicker: 'YOU SET THE DIRECTION', title: 'Start with a well-shaped task.', body: 'Define the desired change, its scope, and what success looks like before an agent starts work.', type: 'ISSUE', file: 'task-001.md', lines: ['Clear intent.', 'Explicit boundaries.', 'Acceptance criteria.'], footer: 'Ready for an agent', status: 'You set the direction' },
  { kicker: 'AN AGENT GETS TO WORK', title: 'One task. Its own workspace.', body: 'The agent implements the change in isolation, using a separate identity and access scoped to its work.', type: 'WORKSPACE', file: 'agent/task-001', lines: ['Task context loaded.', 'Changes in progress.', 'Branch ready for checks.'], footer: 'Agent execution', status: 'An agent builds the change' },
  { kicker: 'BRING BACK THE EVIDENCE', title: 'Make the work inspectable.', body: 'Automated checks and a reviewable diff provide evidence for the next decision. Failed checks send the work back for revision.', type: 'CHECKS', file: 'verification.txt', lines: ['Tests and build results.', 'A reviewable diff.', 'Notes on what changed.'], footer: 'Evidence for review', status: 'Checks produce review evidence' },
  { kicker: 'A HUMAN CHECKPOINT', title: 'This is where you decide.', body: 'Inspect the change and its evidence. Request revisions or approve it. This demo waits here until you choose to continue.', type: 'PULL REQUEST', file: 'change-001.diff', lines: ['Change ready to inspect.', 'Evidence attached.', 'Human approval required.'], footer: 'Waiting for your review', status: 'Waiting for human approval' },
  { kicker: 'AN APPROVED CHANGE LANDS', title: 'The outcome stays yours.', body: 'An approved change can merge through the repository’s existing controls. The next task starts with what you learned.', type: 'MERGED', file: 'task-001 → main', lines: ['Review complete.', 'Change approved.', 'Ready for the next task.'], footer: 'Demo complete', status: 'Approved change merged · Demo complete' }
];

export function mountWorkflow(root) {
  const board = root.querySelector('[data-workflow]');
  if (!board) return () => {};
  const buttons = [...board.querySelectorAll('[data-stage-button]')];
  const play = board.querySelector('[data-play]');
  const approve = board.querySelector('[data-approve]');
  const replay = board.querySelector('[data-replay]');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let stage = 0;
  let paused = media.matches;
  let visible = false;
  let timer;
  const disposers = [];
  const listen = (node, event, fn) => { node.addEventListener(event, fn); disposers.push(() => node.removeEventListener(event, fn)); };
  const updateText = (name, value) => { board.querySelector(`[data-${name}]`).textContent = value; };
  function schedule() {
    clearTimeout(timer);
    if (!paused && visible && !document.hidden && stage < 3) timer = setTimeout(() => render(stage + 1), 3600);
  }
  function render(next = stage) {
    stage = next;
    const data = steps[stage];
    board.dataset.stage = String(stage);
    board.dataset.paused = String(paused || stage >= 3);
    buttons.forEach((button, index) => {
      button.classList.toggle('is-current', index === stage);
      button.classList.toggle('is-complete', index < stage);
      button.setAttribute('aria-pressed', String(index === stage));
      button.querySelector('.stage-state').textContent = index < stage ? 'COMPLETE' : index > stage ? 'QUEUED' : stage === 3 ? 'NEEDS YOU' : stage === 4 ? 'MERGED' : 'IN PROGRESS';
    });
    updateText('detail-kicker', data.kicker);
    updateText('detail-title', data.title);
    updateText('detail-body', data.body);
    updateText('artifact-type', data.type);
    updateText('artifact-id', data.file);
    const content = board.querySelector('[data-artifact-content]');
    content.replaceChildren(...data.lines.flatMap((line, index) => index ? [document.createElement('br'), document.createTextNode(line)] : [document.createTextNode(line)]));
    updateText('artifact-footer', data.footer);
    updateText('status', `${String(stage + 1).padStart(2, '0')} / ${buttons[stage].querySelector('.stage-name').textContent} · ${data.status}`);
    approve.hidden = stage !== 3;
    play.hidden = stage >= 3;
    play.innerHTML = paused ? '▶ <span>Play</span>' : 'Ⅱ <span>Pause</span>';
    play.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    schedule();
  }
  buttons.forEach((button, index) => listen(button, 'click', () => { paused = true; render(index); }));
  listen(play, 'click', () => { paused = !paused; render(); });
  listen(replay, 'click', () => { paused = media.matches; render(0); });
  listen(approve, 'click', () => {
    paused = true;
    render(4);
    replay.focus({ preventScroll: true });
  });
  listen(document, 'visibilitychange', schedule);
  listen(media, 'change', () => { if (media.matches) { paused = true; render(); } });
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    schedule();
  }, { threshold: 0.25 });
  observer.observe(board);
  render();
  return () => { clearTimeout(timer); observer.disconnect(); disposers.forEach(dispose => dispose()); };
}
