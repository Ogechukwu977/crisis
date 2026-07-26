(function () {
  const circle = document.getElementById("breathingCircle");
  const text = document.getElementById("breathingText");
  const toggle = document.getElementById("breathingToggle");

  if (!circle || !text || !toggle) return;

  const PHASES = [
    { label: "Breathe in", cls: "grow", duration: 4000 },
    { label: "Hold", cls: "grow", duration: 4000 },
    { label: "Breathe out", cls: "shrink", duration: 4000 },
    { label: "Hold", cls: "shrink", duration: 4000 },
  ];

  let running = false;
  let phaseIndex = 0;
  let timeoutId = null;

  function runPhase() {
    if (!running) return;
    const phase = PHASES[phaseIndex];
    text.textContent = phase.label;
    circle.classList.remove("grow", "shrink");
    circle.classList.add(phase.cls);
    timeoutId = setTimeout(() => {
      phaseIndex = (phaseIndex + 1) % PHASES.length;
      runPhase();
    }, phase.duration);
  }

  function start() {
    running = true;
    phaseIndex = 0;
    toggle.textContent = "Stop";
    runPhase();
  }

  function stop() {
    running = false;
    clearTimeout(timeoutId);
    circle.classList.remove("grow", "shrink");
    text.textContent = "Ready";
    toggle.textContent = "Start";
  }

  toggle.addEventListener("click", function () {
    if (running) {
      stop();
    } else {
      start();
    }
  });
})();
