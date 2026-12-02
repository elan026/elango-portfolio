import { useMemo, useState } from 'react';

// Toy logistic surrogate inspired by the AI4I 2020 predictive-maintenance features.
// It is a hand-tuned demo — not the trained Random Forest — so visitors can
// "feel" how sensor readings move failure risk.
const FEATURES = [
  { key: 'temp', label: 'Process temp', unit: 'K', min: 305, max: 315, step: 0.1, init: 309.5 },
  { key: 'rpm', label: 'Rotational speed', unit: 'rpm', min: 1200, max: 2800, step: 10, init: 1500 },
  { key: 'torque', label: 'Torque', unit: 'Nm', min: 10, max: 75, step: 0.5, init: 40 },
  { key: 'wear', label: 'Tool wear', unit: 'min', min: 0, max: 250, step: 1, init: 110 },
];

const THRESHOLD = 0.3;

function predict({ temp, rpm, torque, wear }) {
  const power = (torque * rpm * 2 * Math.PI) / 60 / 1000; // kW
  const z =
    -6.2 +
    0.55 * (temp - 310) +
    0.045 * Math.max(0, wear - 160) +
    0.09 * Math.max(0, torque - 55) +
    0.9 * Math.max(0, 3.5 - power) +
    0.7 * Math.max(0, power - 9) +
    0.0035 * Math.max(0, wear * torque - 9000) / 10;
  return 1 / (1 + Math.exp(-z));
}

export default function InferenceDemo() {
  const [x, setX] = useState(() => Object.fromEntries(FEATURES.map((f) => [f.key, f.init])));
  const p = useMemo(() => predict(x), [x]);
  const alert = p >= THRESHOLD;
  const pct = (p * 100).toFixed(1);

  const preset = (vals) => setX((s) => ({ ...s, ...vals }));

  return (
    <div className="infer card" aria-label="Interactive model demo">
      <div className="infer__head">
        <span className="dot dot--live" /> <span className="mono">live_inference.py</span>
        <span className="infer__tag mono">RF · AI4I 2020</span>
      </div>

      <div className="infer__body">
        {FEATURES.map((f) => (
          <label key={f.key} className="slider">
            <span className="slider__row">
              <span>{f.label}</span>
              <span className="mono slider__val">
                {Number(x[f.key]).toFixed(f.step < 1 ? 1 : 0)} <em>{f.unit}</em>
              </span>
            </span>
            <input
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={x[f.key]}
              onChange={(e) => setX((s) => ({ ...s, [f.key]: Number(e.target.value) }))}
              style={{ '--fill': `${((x[f.key] - f.min) / (f.max - f.min)) * 100}%` }}
            />
          </label>
        ))}

        <div className="infer__presets">
          <button className="chip chip--btn" onClick={() => preset({ temp: 309.5, rpm: 1500, torque: 40, wear: 110 })}>healthy</button>
          <button className="chip chip--btn" onClick={() => preset({ temp: 311.8, rpm: 1350, torque: 62, wear: 215 })}>worn tool</button>
          <button className="chip chip--btn" onClick={() => preset({ temp: 312.5, rpm: 1300, torque: 74, wear: 180 })}>overstrain</button>
        </div>
      </div>

      <div className={`infer__out ${alert ? 'is-alert' : ''}`}>
        <div>
          <div className="mono infer__k">P(failure)</div>
          <div className="infer__p">{pct}<span>%</span></div>
        </div>
        <div className="infer__gauge" aria-hidden>
          <div className="infer__bar" style={{ width: `${Math.max(2, p * 100)}%` }} />
          <div className="infer__thr" style={{ left: `${THRESHOLD * 100}%` }}>
            <span className="mono">τ=0.30</span>
          </div>
        </div>
        <div className="mono infer__verdict">{alert ? '⚠ schedule maintenance' : '✓ operating normally'}</div>
      </div>
      <p className="infer__note mono">Toy surrogate for illustration — see the project below for the real model.</p>
    </div>
  );
}
