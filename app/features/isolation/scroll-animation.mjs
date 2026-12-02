// Scroll moves the artwork only; it never changes the illustrated permissions.
export function mountIsolation (scene) {
  const geese = [...scene.querySelectorAll('[data-goose]')];
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let visible = false;
  let disposed = false;

  function reset () {
    geese.forEach((goose) => {
      goose.style.transform = '';
    });
  }

  function draw () {
    frame = 0;
    if (disposed || media.matches || !visible || document.hidden) {
      return;
    }
    const rect = scene.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    geese.forEach((goose, index) => {
      const hop = Math.max(0, Math.sin((progress * 2.2 - index * 0.14) * Math.PI * 2));
      // Maximum 22px lift; the enclosing pod clips every transformed pixel.
      goose.style.transform = `translateY(${-22 * hop}px) rotate(${(index - 1) * 2 * hop}deg)`;
    });
  }

  function schedule () {
    if (!disposed && !frame && visible && !media.matches && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }
  }

  function onMotionChange () {
    if (media.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      reset();
    } else {
      schedule();
    }
  }

  function onVisibilityChange () {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      schedule();
    }
  }

  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) {
      schedule();
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }, { threshold: 0 });
  observer.observe(scene);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  media.addEventListener('change', onMotionChange);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    media.removeEventListener('change', onMotionChange);
    reset();
  };
}
