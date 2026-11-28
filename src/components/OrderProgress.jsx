// Soft four-step tracker shown to customers. `stage` = index of the step in
// progress (earlier ones are done); 3 on a verified order marks payment done.
const STEPS = ['Order placed', 'Payment', 'Verification', 'Dispatch']

export default function OrderProgress({ stage = 1 }) {
  return (
    <ol className="progress" aria-label="Order progress">
      {STEPS.map((label, i) => (
        <li key={label} className={i < stage ? 'done' : i === stage ? 'now' : ''} aria-current={i === stage ? 'step' : undefined}>
          <span className="progress-dot" aria-hidden="true">{i < stage ? '✓' : i + 1}</span>
          <span className="progress-label">{label}</span>
        </li>
      ))}
    </ol>
  )
}
