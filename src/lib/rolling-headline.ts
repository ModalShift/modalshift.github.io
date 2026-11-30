const initializedHeadlines = new WeakSet<HTMLElement>();
const ALIGNMENT_TOLERANCE = 1;
const ANIMATION_ID = 'modalshift-headline';
const rollingAnimations = new WeakMap<HTMLElement, { animation: Animation; signature: string }>();

/** Measure the visible baseline in the same coordinate space as the rendered words. */
function rollingGeometry(headline: HTMLElement, track: HTMLElement) {
  const viewport = headline.querySelector<HTMLElement>('.audience-window,.design-rolling-window');
  if (!viewport || !track.offsetHeight) return;
  const scale = track.getBoundingClientRect().height / track.offsetHeight;
  if (!(scale > 0)) return;
  const prefix = headline.querySelector<HTMLElement>('[data-headline-prefix]');
  const top = prefix ? prefix.getBoundingClientRect().top
    : viewport.getBoundingClientRect().top + parseFloat(getComputedStyle(viewport).paddingTop) * scale;
  return { top, scale };
}

/** Build pixel keyframes from actual word positions, without animated CSS custom properties. */
function updateRollingAnimation(headline: HTMLElement, track: HTMLElement) {
  const existing = rollingAnimations.get(track);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    existing?.animation.cancel();
    rollingAnimations.delete(track);
    return;
  }
  const geometry = rollingGeometry(headline, track);
  if (!geometry) return;
  const currentTransform = getComputedStyle(track).transform;
  const transform = currentTransform === 'none' ? 0 : new DOMMatrixReadOnly(currentTransform).m42;
  const phrases = Array.from(track.querySelectorAll<HTMLElement>('[data-headline-phrase]'));
  const offsets = phrases.map((phrase) =>
    Math.round((transform + (geometry.top - phrase.getBoundingClientRect().top) / geometry.scale) * 64) / 64,
  );
  const count = offsets.length - 1;
  if (count < 1) return;
  const frames = offsets.flatMap((offset, index) => [
    { offset: index === 0 ? 0 : (index - 0.1) / count, transform: `translateY(${offset}px)`, easing: 'cubic-bezier(.65,0,.35,1)' },
    { offset: index === count ? 1 : (index + 0.7) / count, transform: `translateY(${offset}px)`, easing: 'cubic-bezier(.65,0,.35,1)' },
  ]);
  const signature = JSON.stringify(offsets);
  if (existing && existing.animation.playState !== 'idle') {
    if (existing.signature !== signature) {
      (existing.animation.effect as KeyframeEffect).setKeyframes(frames);
      existing.signature = signature;
    }
  } else {
    const animation = track.animate(frames, { duration: count * 3000, iterations: Infinity });
    animation.id = ANIMATION_ID;
    rollingAnimations.set(track, { animation, signature });
    if (track.hasAttribute('data-rolling-static')) {
      animation.pause();
      animation.currentTime = 0;
    }
  }
}

/** Check actual word alignment rather than assuming an integer transform means a correct baseline. */
function readRollingState(track: HTMLElement) {
  const animation = track.getAnimations().find((item) => item.id === ANIMATION_ID);
  const effect = animation?.effect;
  const headline = track.closest<HTMLElement>('[data-rolling-headline]');
  if (!animation || !headline || !(effect instanceof KeyframeEffect) || track.hasAttribute('data-rolling-static')) return;
  const geometry = rollingGeometry(headline, track);
  if (!geometry) return;
  const timing = effect.getComputedTiming();
  const duration = Number(timing.duration);
  if (!(duration > 0) || animation.playbackRate <= 0) return;
  const errors = Array.from(track.querySelectorAll<HTMLElement>('[data-headline-phrase]'))
    .map((phrase) => Math.abs(phrase.getBoundingClientRect().top - geometry.top) / geometry.scale);
  const index = errors.indexOf(Math.min(...errors));
  const frames = effect.getKeyframes().filter((frame) => typeof frame.transform === 'string');
  const longestTransition = frames.reduce((longest, frame, index) => {
    const previous = frames[index - 1];
    return previous && previous.transform !== frame.transform
      ? Math.max(longest, (frame.computedOffset - previous.computedOffset) * duration)
      : longest;
  }, 0) / animation.playbackRate;
  return {
    animation, timing, duration, frames, index,
    aligned: errors[index] <= ALIGNMENT_TOLERANCE,
    grace: longestTransition + 250,
  };
}

/** Recover at the nearest complete word using the animation's own resting keyframes. */
function realignRollingTrack(track: HTMLElement, resumeStall: boolean) {
  const state = readRollingState(track);
  if (!state) return;
  const wordCount = Array.from(track.children).filter((row) => !row.hasAttribute('data-loop-copy')).length;
  if (!wordCount) return;
  const index = state.index % wordCount;
  const frame = state.frames[index * 2];
  if (!frame) return;
  if (!state.aligned) {
    const cycleStart = (state.timing.currentIteration ?? 0) * state.duration + (state.timing.delay ?? 0);
    state.animation.currentTime = cycleStart + frame.computedOffset * state.duration;
  }
  if (resumeStall && state.animation.playState === 'paused') state.animation.play();
}

/** Monitor only a visible headline, recovering after page restoration or an overlong partial word. */
function guardRollingHeadline(headline: HTMLElement, track: HTMLElement, recover: () => void) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let timer: number | undefined;
  let driftDeadline: number | undefined;
  const stop = () => {
    clearInterval(timer);
    timer = undefined;
    driftDeadline = undefined;
  };
  const verify = () => {
    if (!headline.isConnected || !visible || document.hidden || reducedMotion.matches) {
      stop();
      return;
    }
    const state = readRollingState(track);
    if (!state) {
      stop();
    } else if (state.aligned) {
      driftDeadline = undefined;
    } else if (driftDeadline === undefined) {
      // Allow a full, normal transition before treating a partial word as stuck.
      driftDeadline = performance.now() + state.grace;
    } else if (performance.now() >= driftDeadline) {
      driftDeadline = undefined;
      recover();
    }
  };
  const resume = () => {
    stop();
    if (visible && !document.hidden && !reducedMotion.matches) {
      recover();
      timer = window.setInterval(verify, 200);
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  });
  observer.observe(headline);
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('pageshow', resume);
  window.addEventListener('pagehide', stop);
  reducedMotion.addEventListener('change', resume);
}

/** Fit shared headline typography and guard its seamless cloned-word loop. */
export function fitRollingHeadlines() {
  document.querySelectorAll<HTMLElement>('[data-rolling-headline]').forEach((headline) => {
    const track = headline.querySelector<HTMLElement>('.audience-track,.design-rolling-track');
    if (!track || initializedHeadlines.has(headline)) return;
    initializedHeadlines.add(headline);
    const phrases = Array.from(headline.querySelectorAll<HTMLElement>('[data-headline-phrase]'));
    const titleWords = Array.from(headline.querySelectorAll<HTMLElement>('[data-headline-word]'));
    const fit = () => {
      headline.style.removeProperty('font-size');
      const prefix = headline.querySelector<HTMLElement>('[data-headline-prefix]');
      const available = headline.clientWidth;
      if (available <= 0) return;
      // Native fonts can change their optical metrics as their size changes.
      for (let attempt = 0; attempt < 6; attempt++) {
        const fixedWidth = prefix
          ? prefix.getBoundingClientRect().width + parseFloat(getComputedStyle(prefix.parentElement!).columnGap)
          : 0;
        const widest = Math.max(
          fixedWidth + Math.max(...phrases.map((phrase) => phrase.getBoundingClientRect().width)),
          ...titleWords.map((word) => word.getBoundingClientRect().width),
        );
        if (widest <= available) break;
        const size = parseFloat(getComputedStyle(headline).fontSize);
        headline.style.fontSize = `${Math.floor(size * (available - 2) / widest * 100) / 100}px`;
      }
      const row = track.firstElementChild;
      if (row) {
        track.style.removeProperty('--headline-step');
        // Integer row spacing gives the first word and its final clone identical raster positions.
        const step = Math.ceil(parseFloat(getComputedStyle(row).height));
        if (step > 0) track.style.setProperty('--headline-step', `${step}px`);
      }
      updateRollingAnimation(headline, track);
    };
    let pendingFrame: number | undefined;
    let recoveryPending = false;
    const scheduleFit = () => {
      if (pendingFrame !== undefined) return;
      pendingFrame = requestAnimationFrame(() => {
        pendingFrame = undefined;
        const resumeStall = recoveryPending && readRollingState(track)?.aligned === false;
        fit();
        if (recoveryPending) {
          recoveryPending = false;
          realignRollingTrack(track, resumeStall);
        }
      });
    };
    const observer = new ResizeObserver(scheduleFit);
    observer.observe(headline.parentElement ?? headline);
    observer.observe(headline);
    [...phrases, ...titleWords].forEach((word) => observer.observe(word));
    fit();
    document.fonts.ready.then(scheduleFit);
    document.fonts.addEventListener('loadingdone', scheduleFit);
    window.addEventListener('resize', scheduleFit, { passive: true });
    window.visualViewport?.addEventListener('resize', scheduleFit, { passive: true });
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', scheduleFit);
    guardRollingHeadline(headline, track, () => {
      recoveryPending = true;
      scheduleFit();
    });
  });
}
