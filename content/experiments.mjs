const initialHue = 80;
const paletteColors = [
  { name: "Ink", hex: "#1E2216", ink: "#FFFFFF" },
  { name: "Shade", hex: "#2A5625", ink: "#FFFFFF" },
  { name: "Accent", hex: "#B6F23D", ink: "#000000" },
  { name: "Wash", hex: "#D4E9B9", ink: "#000000" },
  { name: "Paper", hex: "#EBF2E3", ink: "#000000" },
];

export function playgroundMarkup() {
  return `<div class="playground-grid">
    <article class="experiment-card orbit-experiment" data-orbit>
      <div class="experiment-intro">
        <h3>Orbit field</h3>
        <p>Six parametric paths turn a single value into 540 moving points.</p>
      </div>
      <div class="orbit-display" data-orbit-display>
        <svg class="orbit-fallback" viewBox="0 0 480 230" fill="none" aria-hidden="true">
          <g transform="translate(240 115) scale(1.45 1)" stroke="#B5F23D">
            ${[0, 30, 60, 90, 120, 150].map((angle) => `<g transform="rotate(${angle})">
              <ellipse rx="96" ry="48" opacity=".22" />
              <ellipse rx="96" ry="48" stroke-dasharray="1 5" stroke-linecap="round" opacity=".75" />
              <circle cx="96" r="2" fill="#D2FB7D" />
            </g>`).join("")}
          </g>
        </svg>
        <canvas data-orbit-canvas role="img" aria-label="Lime particles arranged along six overlapping orbital paths"></canvas>
        <span class="orbit-coordinate" aria-hidden="true">x<span></span>y</span>
      </div>
      <div class="experiment-controls" data-orbit-controls hidden>
        <div class="experiment-range">
          <label for="orbit-twist">Twist</label>
          <output for="orbit-twist" data-orbit-value aria-hidden="true">38%</output>
          <input type="range" id="orbit-twist" min="0" max="100" value="38">
        </div>
        <div class="experiment-actions">
          <button type="button" class="experiment-button" data-orbit-toggle aria-label="Pause orbit motion">Pause</button>
          <button type="button" class="experiment-button" data-orbit-reset aria-label="Reset orbit twist">Reset</button>
        </div>
      </div>
    </article>
    <article class="experiment-card palette-experiment" data-palette>
      <div class="experiment-intro">
        <h3>Palette mixer</h3>
        <p>Turn one hue into five related colors with readable labels.</p>
      </div>
      <ul class="palette-swatches" aria-label="Current palette">
        ${paletteColors.map(({ name, hex, ink }) => `<li class="palette-swatch" style="--swatch:${hex};--swatch-ink:${ink}" data-palette-swatch>
          <span>${name}</span><span data-palette-hex>${hex}</span>
        </li>`).join("")}
      </ul>
      <div class="experiment-controls" data-palette-controls hidden>
        <div class="experiment-range">
          <label for="palette-hue">Hue</label>
          <output for="palette-hue" data-palette-value aria-hidden="true">${initialHue}°</output>
          <input type="range" id="palette-hue" min="0" max="359" value="${initialHue}">
        </div>
        <button type="button" class="experiment-button" data-palette-copy>Copy colors</button>
      </div>
      <p class="palette-status" data-palette-status role="status"></p>
    </article>
  </div>`;
}

const rounds = [
  { name: "Red Light, Green Light", limit: 24, description: "Run on green and stop on red. Valid finishers take the available qualification spots." },
  { name: "Capybara Obby", limit: 20, description: "Cross the obstacle course in checkpoint order and reach the finish before the round closes." },
  { name: "Glass Bridge", limit: 16, description: "Find the safe pane in each row, then reach the far deck to qualify." },
  { name: "Don’t Fall, Capybara!", limit: 1, description: "Keep moving across five floors of disappearing tiles. The last player standing wins." },
];

function tournamentMarkup() {
  return `<div class="portfolio-demo tournament-demo" data-tournament>
    <div class="demo-heading">
      <h3>Tournament progression</h3>
      <p>Each of the first three rounds offers spots to up to 80% of its starting field, rounded up. The final crowns one winner.</p>
    </div>
    <div class="experiment-range tournament-roster" data-tournament-controls hidden>
      <label for="tournament-roster">Starting players</label>
      <output for="tournament-roster" data-tournament-value aria-hidden="true">30</output>
      <input id="tournament-roster" type="range" min="1" max="30" value="30">
    </div>
    <div class="tournament-track" role="group" aria-label="Tournament rounds">
      ${rounds.map((round, index) => `<label class="tournament-choice">
        <input type="radio" name="tournament-round" value="${index + 1}" aria-controls="tournament-round-${index + 1}"${index === 0 ? " checked" : ""}>
        <span class="tournament-step">
          <span class="tournament-step-name">Round ${index + 1}</span>
          <strong data-tournament-limit>${round.limit}</strong>
          <span class="tournament-step-unit">${index === 3 ? "winner" : "spots"}</span>
        </span>
      </label>`).join("")}
    </div>
    <div class="tournament-details">
      ${rounds.map((round, index) => `<div class="tournament-round" id="tournament-round-${index + 1}" data-round="${index + 1}">
        <h4>${round.name}</h4>
        <p>${round.description}</p>
      </div>`).join("")}
    </div>
    <p class="demo-footnote" data-tournament-progression>Configured maximum with 30 starting players: 30 → 24 → 20 → 16 → 1.</p>
  </div>`;
}

const questions = [
  {
    prompt: "What does diversification do?",
    options: ["Fixes the size of each return", "Spreads exposure across different investments", "Guarantees a gain on every holding"],
    correct: 1,
    explanation: "Diversification spreads exposure across investments. Losses are still possible.",
  },
  {
    prompt: "A simulated portfolio grows from $100 to $110. What was its return?",
    options: ["+10%", "+110%", "−10%"],
    correct: 0,
    explanation: "The $10 increase is 10% of the original $100.",
  },
  {
    prompt: "What does a stock ticker identify?",
    options: ["An exchange’s opening time", "A guaranteed sale price", "A listed security"],
    correct: 2,
    explanation: "A ticker is a symbol that identifies a security traded on an exchange.",
  },
];

function quizMarkup() {
  return `<div class="portfolio-demo quiz-demo" data-quiz>
    <div class="demo-heading">
      <p class="demo-eyebrow">Portfolio demo</p>
      <h3>Market basics</h3>
      <p>Try three short questions inspired by AI Dyno Finance’s learning flow.</p>
    </div>
    <form class="quiz-form" data-quiz-form hidden>
      <p class="quiz-progress" data-quiz-progress>Question 1 of ${questions.length}</p>
      ${questions.map((question, questionIndex) => `<fieldset data-quiz-question${questionIndex ? " hidden disabled" : ""}>
        <legend tabindex="-1">${question.prompt}</legend>
        ${question.options.map((option, optionIndex) => `<label class="quiz-option">
          <input type="radio" name="market-basics-${questionIndex + 1}" value="${optionIndex}" required${question.correct === optionIndex ? " data-correct" : ""}>
          <span>${option}</span>
        </label>`).join("")}
        <p class="quiz-explanation" data-quiz-explanation hidden>${question.explanation}</p>
      </fieldset>`).join("")}
      <p class="quiz-feedback" data-quiz-feedback tabindex="-1" hidden></p>
      <div class="quiz-result" data-quiz-result hidden>
        <p data-quiz-score tabindex="-1"></p>
        <button type="button" class="experiment-button" data-quiz-restart>Try again</button>
      </div>
      <div class="quiz-actions">
        <button type="submit" class="experiment-button demo-primary" data-quiz-check>Check answer</button>
        <button type="button" class="experiment-button demo-primary" data-quiz-next hidden>Next question</button>
      </div>
    </form>
    <noscript>${questions.map((question) => `<details class="quiz-static">
      <summary>${question.prompt}</summary>
      <p>${question.explanation}</p>
    </details>`).join("")}</noscript>
  </div>`;
}

function transformerMarkup() {
  return `<figure class="portfolio-demo pipeline-demo">
    <figcaption class="demo-heading"><h3>How the model predicts the next character</h3></figcaption>
    <ol class="pipeline" aria-label="Decoder-only transformer architecture">
      <li><strong>Characters</strong><span>Map characters to token IDs.</span></li>
      <li><strong>Embeddings</strong><span>Encode each token and position.</span></li>
      <li><strong>Decoder blocks</strong><span>Apply masked multi-head attention, feed-forward layers and residual paths.</span></li>
      <li><strong>Prediction</strong><span>Score the possible next characters.</span></li>
    </ol>
    <p class="demo-footnote">Causal masking lets a token attend to its current and earlier positions. Residual connections carry earlier activations around the attention and feed-forward layers.</p>
  </figure>`;
}

function lossMarkup() {
  return `<figure class="portfolio-demo loss-demo">
    <figcaption class="demo-heading">
      <h3>Training loss</h3>
      <p>Recorded cross-entropy loss at the start and after 5,000 iterations.</p>
    </figcaption>
    <dl class="loss-chart">
      <div class="loss-point is-initial">
        <dt>Initial</dt><dd>4.41</dd>
      </div>
      <div class="loss-point is-final">
        <dt>After 5,000 iterations</dt><dd>1.66</dd>
      </div>
    </dl>
  </figure>`;
}

function wayveMarkup() {
  return `<figure class="portfolio-demo pipeline-demo wayve-demo">
    <figcaption class="demo-heading">
      <h3>From a voice request to a route</h3>
      <p>Illustrative request flow</p>
    </figcaption>
    <ol class="pipeline" aria-label="Voice request to navigation response">
      <li><strong>Speak</strong><span>“Take me to the library.”</span></li>
      <li><strong>Parse intent</strong><code>{"intent": "navigate", "destination": "library"}</code></li>
      <li><strong>Request a route</strong><span>Use the destination to look up directions.</span></li>
    </ol>
  </figure>`;
}

const demos = {
  tournament: tournamentMarkup,
  quiz: quizMarkup,
  transformer: transformerMarkup,
  loss: lossMarkup,
  wayve: wayveMarkup,
};

export function demoMarkup(key) {
  return Object.hasOwn(demos, key) ? demos[key]() : "";
}
