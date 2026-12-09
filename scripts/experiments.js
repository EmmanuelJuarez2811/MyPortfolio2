const tracks = 6;
const pointsPerTrack = 90;
const orbitColors = ["#D9FAAB", "#B5F23D", "#8ECA5D", "#71C99C", "#C5EC83", "#F3FBC4"];

function drawOrbit(context, width, height, twist, phase, coordinates) {
  context.clearRect(0, 0, width, height);
  const centerX = width * 0.5;
  const centerY = height * 0.5;
  const radius = Math.min(width * 0.35, height * 0.42);
  const aspectStretch = Math.min(1.7, Math.max(1, width / height * 0.72));
  const bend = twist / 100;

  context.globalAlpha = 0.32;
  context.strokeStyle = "#BFDAAD";
  context.lineWidth = 0.7;
  context.setLineDash([1, 5]);
  context.beginPath();
  context.ellipse(centerX, centerY, radius * aspectStretch, radius, 0, 0, Math.PI * 2);
  context.stroke();
  context.setLineDash([]);
  context.beginPath();
  context.moveTo(centerX - 5, centerY);
  context.lineTo(centerX + 5, centerY);
  context.moveTo(centerX, centerY - 5);
  context.lineTo(centerX, centerY + 5);
  context.stroke();

  for (let track = 0; track < tracks; track += 1) {
    const tilt = (track * Math.PI) / tracks + bend * 1.3 + phase * 0.13;
    const cosine = Math.cos(tilt);
    const sine = Math.sin(tilt);
    const spread = radius * (0.94 + track * 0.018);
    const flattening = 0.28 + bend * 0.42;
    for (let index = 0; index < pointsPerTrack; index += 1) {
      const angle = (index / pointsPerTrack) * Math.PI * 2 + phase * (0.71 + track * 0.026);
      const wave = 1 + bend * 0.17 * Math.sin(angle * 3 + track + phase);
      const x = Math.cos(angle) * spread * wave;
      const y = Math.sin(angle) * spread * flattening * wave;
      coordinates[index * 2] = centerX + (x * cosine - y * sine) * aspectStretch;
      coordinates[index * 2 + 1] = centerY + x * sine + y * cosine;
    }

    context.globalAlpha = 0.21;
    context.strokeStyle = orbitColors[track];
    context.beginPath();
    context.moveTo(coordinates[0], coordinates[1]);
    for (let index = 1; index < pointsPerTrack; index += 1) {
      context.lineTo(coordinates[index * 2], coordinates[index * 2 + 1]);
    }
    context.closePath();
    context.stroke();

    context.fillStyle = orbitColors[track];
    for (let index = 0; index < pointsPerTrack; index += 1) {
      const x = coordinates[index * 2];
      const y = coordinates[index * 2 + 1];
      const anchor = index % 30 === 0;
      const size = anchor ? 2.5 : 0.85;
      context.globalAlpha = anchor ? 0.96 : 0.68;
      context.fillRect(x - size / 2, y - size / 2, size, size);
    }
  }

  context.globalAlpha = 1;
}

function initOrbit(panel) {
  const canvas = panel.querySelector("[data-orbit-canvas]");
  const context = canvas.getContext("2d");
  if (!context) return;

  const display = panel.querySelector("[data-orbit-display]");
  const controls = panel.querySelector("[data-orbit-controls]");
  const range = panel.querySelector("#orbit-twist");
  const value = panel.querySelector("[data-orbit-value]");
  const toggle = panel.querySelector("[data-orbit-toggle]");
  const reset = panel.querySelector("[data-orbit-reset]");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const coordinates = new Float32Array(pointsPerTrack * 2);
  let width = 1;
  let height = 1;
  let phase = 0;
  let isInView = false;
  let paused = false;
  let animationFrame = 0;
  let lastPaint = 0;

  function paint() {
    drawOrbit(context, width, height, Number(range.value), phase, coordinates);
  }

  function measure() {
    width = Math.max(1, display.clientWidth);
    height = Math.max(1, display.clientHeight);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint();
  }

  function animate(time) {
    if (!lastPaint) lastPaint = time;
    if (time - lastPaint >= 32) {
      phase += Math.min(time - lastPaint, 80) * 0.00036;
      lastPaint = time;
      paint();
    }
    animationFrame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    toggle.hidden = reduceMotion.matches;
    toggle.textContent = paused ? "Play" : "Pause";
    toggle.setAttribute("aria-label", paused ? "Play orbit motion" : "Pause orbit motion");
    const shouldAnimate = isInView && !document.hidden && !paused && !reduceMotion.matches;

    if (shouldAnimate && !animationFrame) {
      lastPaint = 0;
      animationFrame = requestAnimationFrame(animate);
    } else if (!shouldAnimate && animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  }

  function updateTwist() {
    value.textContent = `${range.value}%`;
    range.setAttribute("aria-valuetext", `${range.value} percent`);
    paint();
  }

  range.addEventListener("input", updateTwist);
  reset.addEventListener("click", () => {
    range.value = range.defaultValue;
    phase = 0;
    updateTwist();
  });
  toggle.addEventListener("click", () => {
    paused = !paused;
    syncMotion();
  });
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) {
      phase = 0;
      paint();
    }
    syncMotion();
  });
  document.addEventListener("visibilitychange", syncMotion);
  new ResizeObserver(measure).observe(display);
  new IntersectionObserver(([entry]) => {
    isInView = entry.isIntersecting;
    syncMotion();
  }).observe(display);

  measure();
  syncMotion();
  updateTwist();
  display.classList.add("is-live");
  controls.hidden = false;
}

function hueToRgb(hue, saturation, lightness) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const segment = ((hue % 360) + 360) % 360 / 60;
  const x = chroma * (1 - Math.abs(segment % 2 - 1));
  const offset = lightness - chroma / 2;
  const channels = [[chroma, x, 0], [x, chroma, 0], [0, chroma, x], [0, x, chroma], [x, 0, chroma], [chroma, 0, x]];
  return channels[Math.floor(segment)].map((channel) => Math.round((channel + offset) * 255));
}

function paletteFor(hue) {
  return [
    hueToRgb(hue, 0.22, 0.11),
    hueToRgb(hue + 33, 0.40, 0.24),
    hueToRgb(hue, 0.874, 0.594),
    hueToRgb(hue + 6, 0.53, 0.82),
    hueToRgb(hue + 7, 0.35, 0.92),
  ];
}

function readableInk(rgb) {
  const [red, green, blue] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = red * 0.2126 + green * 0.7152 + blue * 0.0722;
  const threshold = Math.sqrt(0.05 * 1.05) - 0.05;
  return luminance > threshold ? "#000000" : "#FFFFFF";
}

function initPalette(panel) {
  const range = panel.querySelector("#palette-hue");
  const value = panel.querySelector("[data-palette-value]");
  const swatches = [...panel.querySelectorAll("[data-palette-swatch]")];
  const status = panel.querySelector("[data-palette-status]");
  let palette = [];

  function updatePalette() {
    value.textContent = `${range.value}°`;
    range.setAttribute("aria-valuetext", `${range.value} degrees`);
    palette = paletteFor(Number(range.value)).map((rgb, index) => {
      const hex = `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
      const swatch = swatches[index];
      swatch.style.setProperty("--swatch", hex);
      swatch.style.setProperty("--swatch-ink", readableInk(rgb));
      swatch.querySelector("[data-palette-hex]").textContent = hex;
      return hex;
    });
    status.textContent = "";
  }

  range.addEventListener("input", updatePalette);
  panel.querySelector("[data-palette-copy]").addEventListener("click", async () => {
    const copiedPalette = palette;
    const colors = copiedPalette.join(", ");
    let message = "Select the displayed hex codes to copy them.";
    try {
      await navigator.clipboard.writeText(colors);
      message = "Five hex colors copied.";
    } catch {
      // The swatch codes are selectable when clipboard access is unavailable.
    }
    if (palette === copiedPalette) status.textContent = message;
  });

  updatePalette();
  panel.querySelector("[data-palette-controls]").hidden = false;
}

function initTournament(panel) {
  const range = panel.querySelector("#tournament-roster");
  const value = panel.querySelector("[data-tournament-value]");
  const spotLabels = [...panel.querySelectorAll("[data-tournament-limit]")];
  const progression = panel.querySelector("[data-tournament-progression]");

  function updateProgression() {
    const entrants = Number(range.value);
    const roundOne = Math.ceil(entrants * 0.8);
    const roundTwo = Math.ceil(roundOne * 0.8);
    const roundThree = Math.ceil(roundTwo * 0.8);
    const spots = [roundOne, roundTwo, roundThree, 1];
    spotLabels.forEach((label, index) => {
      label.textContent = String(spots[index]);
      label.nextElementSibling.textContent = index === spots.length - 1 ? "winner" : spots[index] === 1 ? "spot" : "spots";
    });
    value.textContent = String(entrants);
    const players = entrants === 1 ? "starting player" : "starting players";
    range.setAttribute("aria-valuetext", `${entrants} ${players}`);
    progression.textContent = `Configured maximum with ${entrants} ${players}: ${[entrants, ...spots].join(" → ")}.`;
  }

  range.addEventListener("input", updateProgression);
  updateProgression();
  panel.querySelector("[data-tournament-controls]").hidden = false;
}

function initQuiz(panel) {
  const form = panel.querySelector("[data-quiz-form]");
  const questions = [...form.querySelectorAll("[data-quiz-question]")];
  const progress = form.querySelector("[data-quiz-progress]");
  const feedback = form.querySelector("[data-quiz-feedback]");
  const check = form.querySelector("[data-quiz-check]");
  const next = form.querySelector("[data-quiz-next]");
  const result = form.querySelector("[data-quiz-result]");
  const resultScore = form.querySelector("[data-quiz-score]");
  let currentIndex = 0;
  let score = 0;

  function showQuestion(index) {
    currentIndex = index;
    questions.forEach((question, position) => {
      question.hidden = position !== index;
      question.disabled = position !== index;
      question.classList.remove("is-answered");
    });
    progress.textContent = `Question ${index + 1} of ${questions.length}`;
    feedback.hidden = true;
    next.hidden = true;
    result.hidden = true;
    check.hidden = false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = questions[currentIndex];
    const answer = question.querySelector("input:checked");
    if (!answer || question.disabled) return;

    const correct = answer.hasAttribute("data-correct");
    if (correct) score += 1;
    question.disabled = true;
    question.classList.add("is-answered");
    const explanation = question.querySelector("[data-quiz-explanation]").textContent;
    feedback.textContent = `${correct ? "Correct. " : "Here’s the answer. "}${explanation}`;
    feedback.hidden = false;
    check.hidden = true;
    next.textContent = currentIndex + 1 === questions.length ? "See results" : "Next question";
    next.hidden = false;
    feedback.focus();
  });

  next.addEventListener("click", () => {
    if (currentIndex + 1 < questions.length) {
      showQuestion(currentIndex + 1);
      questions[currentIndex].querySelector("legend").focus();
      return;
    }

    questions[currentIndex].hidden = true;
    feedback.hidden = true;
    next.hidden = true;
    progress.textContent = "Quiz complete";
    resultScore.textContent = `You answered ${score} of ${questions.length} correctly.`;
    result.hidden = false;
    resultScore.focus();
  });

  form.querySelector("[data-quiz-restart]").addEventListener("click", () => {
    score = 0;
    form.reset();
    showQuestion(0);
    questions[0].querySelector("legend").focus();
  });

  showQuestion(0);
  form.hidden = false;
}

export function initExperiments() {
  document.querySelectorAll("[data-orbit]").forEach(initOrbit);
  document.querySelectorAll("[data-palette]").forEach(initPalette);
  document.querySelectorAll("[data-tournament]").forEach(initTournament);
  document.querySelectorAll("[data-quiz]").forEach(initQuiz);
}
