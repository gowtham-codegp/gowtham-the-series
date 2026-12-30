import { useState } from 'react';
import type { Project } from '../data/portfolio';

const label = 'text-[11px] font-bold uppercase tracking-[0.22em] text-mist';
const button =
  'rounded-md border border-white/20 px-3 py-2.5 text-sm transition hover:border-white/60 aria-pressed:border-bone aria-pressed:bg-bone aria-pressed:text-ink disabled:opacity-40';
const prices = [350, 480, 899];
const oils = ['Lemon', 'Rosemary', 'Sandalwood'];
const sizes = [10, 20, 50];
const extra = [0, 150, 350];
const money = (n: number) => '₹' + n.toLocaleString('en-IN');

function Storefront() {
  const [oil, choose] = useState(0);
  const [size, resize] = useState(0);
  const [qty, setQty] = useState(1);
  const unit = prices[oil] + extra[size];
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[1fr_1.7fr]">
      <img
        className="aspect-[4/3] w-full rounded-xl object-cover sm:aspect-square"
        src={['/assets/lemon.webp', '/assets/rosemary.webp', '/assets/sandalwood.webp'][oil]}
        alt={oils[oil] + ' essential oil'}
      />
      <div>
        <p className={label}>Try the price calculator</p>
        <div role="group" aria-label="Essential oil" className="mt-4 flex flex-wrap gap-2">
          {oils.map((o, i) => (
            <button key={o} type="button" aria-pressed={oil === i} onClick={() => choose(i)} className={button}>
              {o}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Bottle size" className="mt-3 flex flex-wrap gap-2">
          {sizes.map((s, i) => (
            <button key={s} type="button" aria-pressed={size === i} onClick={() => resize(i)} className={button}>
              {s} ml
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={qty === 1}
            onClick={() => setQty(qty - 1)}
            aria-label="Remove one bottle"
            className={button}
          >
            −
          </button>
          <span className="min-w-6 text-center tabular-nums">{qty}</span>
          <button
            type="button"
            disabled={qty === 10}
            onClick={() => setQty(qty + 1)}
            aria-label="Add one bottle"
            className={button}
          >
            +
          </button>
          <button
            type="button"
            className="ml-auto text-sm underline underline-offset-4"
            onClick={() => {
              choose(0);
              resize(0);
              setQty(1);
            }}
          >
            Reset
          </button>
        </div>
        <output aria-live="polite" className="mt-4 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
          <span className="text-sm text-mist">
            {money(unit)} × {qty}
          </span>
          <strong className="text-xl tabular-nums">Total {money(unit * qty)}</strong>
        </output>
      </div>
    </div>
  );
}

function Pairing() {
  const [match, setMatch] = useState(true);
  const [result, setResult] = useState('');
  return (
    <div>
      <p className={label}>Pairing demo · simulated devices</p>
      <div className="my-4 grid grid-cols-2 gap-3">
        {['Laptop', 'Phone'].map((d, i) => (
          <div key={d} className="rounded-lg bg-sky-400/10 px-1 py-4 text-center">
            <p className="mb-1 text-sm text-mist">{d}</p>
            <span className="font-mono text-[clamp(1rem,4vw,2rem)] font-semibold tracking-wider text-sky-200">
              {i === 1 && !match ? '581 260' : '581 206'}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          className={button}
          type="button"
          onClick={() =>
            setResult(
              match
                ? 'Codes match. In DriftDrop, the sender can now send the file.'
                : 'Codes differ. Stop and check which device joined the room.',
            )
          }
        >
          Compare codes
        </button>
        <button
          type="button"
          className={button}
          onClick={() => {
            setMatch(!match);
            setResult('');
          }}
        >
          {match ? 'Try a mismatch' : 'Show matching codes'}
        </button>
      </div>
      <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-mist">
        {result || 'Compare the two screens before sending. This demo uses sample codes and sends no files.'}
      </p>
    </div>
  );
}

const pipeline = [
  ['Prepare data', 'I used Pandas and NumPy to prepare the data for training.'],
  ['Train', 'I trained and evaluated linear regression, random forest and gradient boosting models with scikit-learn.'],
  ['Save', 'Joblib saves the trained model so the API can load it without training again.'],
  ['Request', 'The React interface sends a prediction request to the FastAPI endpoint.'],
  ['Estimate', 'The saved model produces an estimate. FastAPI sends the result back to React.'],
];
function Pipeline() {
  const [step, setStep] = useState(0);
  return (
    <div>
      <p className={label}>Model walkthrough</p>
      <div className="my-4 flex flex-wrap gap-2">
        {pipeline.map(([title], i) => (
          <button key={title} className={button} type="button" aria-pressed={i === step} onClick={() => setStep(i)}>
            {i + 1}. {title}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="min-h-14 text-base leading-relaxed text-bone/85">
        {pipeline[step][1]}
      </p>
    </div>
  );
}

export default function ProjectDemo({ project }: { project: Project }) {
  return (
    <section
      className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6"
      aria-label={project.title + ' demonstration'}
    >
      {project.motif === 'oil' ? <Storefront /> : project.motif === 'transfer' ? <Pairing /> : <Pipeline />}
    </section>
  );
}
