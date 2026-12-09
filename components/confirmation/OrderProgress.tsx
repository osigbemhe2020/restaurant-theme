const steps = [
  { title: 'Order received', status: 'Received' },
  { title: 'In the kitchen', status: 'Upcoming' },
  { title: 'On its way', status: 'Upcoming' },
];

export default function OrderProgress() {
  return <ol className="confirmation-progress" aria-label="Order progress">{steps.map((step, index) =>
    <li className={index === 0 ? 'confirmation-step confirmation-step-current' : 'confirmation-step'} key={step.title}>
      <span>{index === 0 ? '✓' : '○'} {step.title}</span><small>{step.status}</small>
    </li>)}</ol>;
}
