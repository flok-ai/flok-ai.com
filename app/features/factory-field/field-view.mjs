import { COLORS, QUANTUM, createFactory, documentPose, makeBoxes, poseFor } from './engine.mjs';

const svgNamespace = 'http://www.w3.org/2000/svg';
const gooseBody = 'M15 1H20V3H22V7H19V19H17V23H13V25H5V23H2V21H0V17H2V19H7V17H12V15H15V7H14V3H15Z';
const gooseBelly = 'M18 7H20V19H18V23H14V25H6V23H13V21H16V17H18Z';

function gooseMarkup (role, pose) {
  return `<g transform="translate(${pose.x} ${pose.y})" opacity="${pose.opacity}">
    <g transform="scale(${pose.facing * 1.45} 1.45) translate(-13 -28)" shape-rendering="crispEdges">
      <path d="${gooseBody}" fill="${COLORS[role]}"/>
      <path d="${gooseBelly}" fill="#f0eced"/>
      <path d="M20 4h6v3h-6zM7 25h2v2h2v1H7zM14 24h2v3h2v1h-4z" fill="#f4a04f"/>
      <path d="M17 3h1v1h-1z" fill="#191d29"/>
    </g>
  </g>`;
}

function documentMarkup (pose, feedback) {
  const mark = pose.checked
    ? '<path d="m4 14 4 4 7-8" fill="none" stroke="#57bda8" stroke-width="3"/>'
    : `<path d="M4 10h10M4 14h10M4 18h6" stroke="${feedback ? '#e38f9b' : '#9da7b2'}" stroke-width="2"/>`;
  return `<g transform="translate(${pose.x - 9} ${pose.y - 12})" opacity="${pose.opacity}" shape-rendering="crispEdges">
    <path d="M0 0h12l6 6v18H0Z" fill="#f1ece0"/>
    <path d="M12 0v6h6" fill="none" stroke="#939ba6" stroke-width="1"/>
    ${mark}
  </g>`;
}

function makeBoxNode (box) {
  const {
    id, x, y, w, h,
  } = box;
  const group = document.createElementNS(svgNamespace, 'g');
  const outline = `M${x} ${y + 14}h${w}v${h - 14}h-${w}Z M${x} ${y + 14}l14 -14h${w}v${h - 14}l-14 14 M${x + w} ${y + 14}l14 -14`;
  group.dataset.box = id;
  group.setAttribute('tabindex', '0');
  group.setAttribute('role', 'img');
  group.innerHTML = `
    <rect x="${x}" y="${y}" width="${w + 14}" height="${h}" fill="transparent"/>
    <path class="factory-frame" d="${outline}" fill="none" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
    <g data-agent aria-hidden="true"></g>
    <title>Empty sandbox</title>
  `;
  return {
    group,
    frame: group.querySelector('.factory-frame'),
    agent: group.querySelector('[data-agent]'),
    title: group.querySelector('title'),
  };
}

/** @param {HTMLElement} root */
export function mountFactoryField (root) {
  const viewport = root.querySelector('[data-factory-viewport]');
  const svg = viewport.querySelector('svg');
  const layer = svg.querySelector('[data-boxes]');
  if (layer.childElementCount) {
    return () => {};
  }

  const documents = svg.querySelector('[data-documents]');
  const play = root.querySelector('[data-factory-control="play"]');
  const step = root.querySelector('[data-factory-control="step"]');
  const replay = root.querySelector('[data-factory-control="replay"]');
  const tooltip = root.querySelector('[data-factory-inspection]');
  const announcement = root.querySelector('[data-factory-announcement]');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const boxes = makeBoxes();
  const nodes = new Map(boxes.map(box => [box.id, makeBoxNode(box)]));
  const signatures = new Map();

  let engine = createFactory();
  let snapshot = engine.snapshot();
  let timer;
  let visible = false;
  let disposed = false;
  let paused = media.matches;
  let inspected;

  layer.append(...[...nodes.values()].map(node => node.group));

  function describe (id) {
    const inbound = snapshot.issues.find(issue => issue.target === id);
    if (inbound) {
      return `Issue #${inbound.id} · Waiting for document. Empty sandbox reserved for the next agent.`;
    }

    const issue = snapshot.issues.find(issue => issue.box === id);
    if (!issue) {
      return 'Empty sandbox · Available for another task.';
    }

    const states = {
      working: 'working',
      transfer: 'handing off work',
      delivery: 'reviewed PR ready for a human',
    };
    return `Issue #${issue.id} · ${issue.role} · ${states[issue.state] ?? issue.message}`;
  }

  function showInspection () {
    if (!inspected) {
      tooltip.hidden = true;
      return;
    }

    const box = nodes.get(inspected).group.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    tooltip.hidden = box.right <= bounds.left || box.left >= bounds.right;
    if (tooltip.hidden) {
      return;
    }

    const text = describe(inspected);
    if (tooltip.textContent !== text) {
      tooltip.textContent = text;
    }
    const left = Math.max(8, Math.min(root.clientWidth - tooltip.offsetWidth - 8, box.left - bounds.left));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(8, box.top - bounds.top - 65)}px`;
  }

  function inspect (id) {
    inspected = id;
    showInspection();
  }

  function draw (manual = false) {
    snapshot = engine.snapshot();
    root.dataset.activeIssues = snapshot.issues.length;
    root.dataset.simulationTime = snapshot.time;

    for (const box of boxes) {
      const node = nodes.get(box.id);
      const issue = snapshot.issues.find(issue => issue.box === box.id);
      const pose = issue ? poseFor(issue, box, snapshot.time, media.matches) : null;
      const active = issue && (issue.state === 'working' || issue.state === 'message' || pose.opacity > 0);
      node.frame.setAttribute('stroke', active ? COLORS[issue.role] : '#343b48');
      node.frame.setAttribute('stroke-opacity', active ? '0.5' : '1');

      const label = describe(box.id);
      if (node.group.getAttribute('aria-label') !== label) {
        node.group.setAttribute('aria-label', label);
        node.title.textContent = label;
      }

      const goose = pose?.opacity > 0 ? gooseMarkup(issue.role, pose) : '';
      const message = issue?.state === 'message'
        ? `<text class="factory-message" x="${box.x + box.w / 2}" y="${box.y - 10}" text-anchor="middle" fill="${COLORS[issue.role]}">${issue.message}</text>`
        : '';
      const showWork = issue?.state === 'working' && !media.matches && Math.floor(snapshot.time / 1000 + issue.id) % 3 === 0;
      const work = showWork
        ? `<g fill="#d5d9df"><rect x="${pose.x - 3}" y="${pose.y - 52}" width="3" height="3"/><rect x="${pose.x + 5}" y="${pose.y - 57}" width="3" height="3"/></g>`
        : '';
      const markup = goose + message + work;
      if (signatures.get(box.id) !== markup) {
        node.agent.innerHTML = markup;
        signatures.set(box.id, markup);
      }
    }

    documents.innerHTML = snapshot.issues.map((issue) => {
      const pose = documentPose(issue, boxes, snapshot.time);
      return pose ? documentMarkup(pose, issue.role === 'reviewer' && !issue.approved) : '';
    }).join('');

    const playText = paused ? '▶ Play' : 'Ⅱ Pause';
    const playLabel = paused ? 'Play factory animation' : 'Pause factory animation';
    if (play.getAttribute('aria-label') !== playLabel) {
      play.textContent = playText;
      play.setAttribute('aria-label', playLabel);
    }
    play.disabled = media.matches;
    play.title = media.matches ? 'Reduced motion: use Next beat to explore stills.' : '';
    if (inspected) {
      showInspection();
    }
    if (manual) {
      const states = snapshot.issues.map(issue => `Issue ${issue.id}: ${issue.role}, ${issue.message || issue.state}`);
      announcement.textContent = `${snapshot.issues.length} issues in progress. ${states.join('. ')}`;
    }
  }

  function stop () {
    clearTimeout(timer);
    timer = undefined;
  }

  function schedule () {
    if (disposed || paused || !visible || document.hidden || media.matches || timer !== undefined) {
      return;
    }

    timer = setTimeout(() => {
      timer = undefined;
      engine.advance(QUANTUM);
      draw();
      schedule();
    }, QUANTUM);
  }

  function reschedule () {
    stop();
    schedule();
  }

  function toggle () {
    paused = !paused;
    stop();
    draw();
    schedule();
  }

  function next () {
    paused = true;
    stop();
    engine.advance(1000);
    draw(true);
  }

  function restart () {
    engine = createFactory();
    signatures.clear();
    paused = media.matches;
    stop();
    draw(true);
    schedule();
  }

  function onMotionChange () {
    if (media.matches) {
      paused = true;
    }
    stop();
    draw();
    schedule();
  }

  function onPointer (event) {
    inspect(event.target.closest('[data-box]')?.dataset.box);
  }

  function onFocus (event) {
    const group = event.target.closest('[data-box]');
    if (group) {
      inspect(group.dataset.box);
    }
  }

  function onBlur (event) {
    if (!svg.contains(event.relatedTarget)) {
      inspect();
    }
  }

  function onPointerLeave () {
    if (!svg.contains(document.activeElement)) {
      inspect();
    }
  }

  function onTap (event) {
    const group = event.target.closest('[data-box]');
    if (group) {
      group.focus();
      inspect(group.dataset.box);
    }
  }

  function onKeydown (event) {
    if (event.key === 'Escape') {
      inspect();
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reschedule();
  }, { threshold: 0.15 });

  const events = new AbortController();
  const options = { signal: events.signal };
  play.addEventListener('click', toggle, options);
  step.addEventListener('click', next, options);
  replay.addEventListener('click', restart, options);
  svg.addEventListener('pointerover', onPointer, options);
  svg.addEventListener('pointerleave', onPointerLeave, options);
  svg.addEventListener('focusin', onFocus, options);
  svg.addEventListener('focusout', onBlur, options);
  svg.addEventListener('click', onTap, options);
  svg.addEventListener('keydown', onKeydown, options);
  viewport.addEventListener('scroll', showInspection, options);
  document.addEventListener('visibilitychange', reschedule, options);
  media.addEventListener('change', onMotionChange, options);

  draw();
  observer.observe(root);

  return () => {
    disposed = true;
    stop();
    observer.disconnect();
    events.abort();
    layer.replaceChildren();
    documents.replaceChildren();
    inspect();
    announcement.textContent = '';
    delete root.dataset.activeIssues;
    delete root.dataset.simulationTime;
  };
}
