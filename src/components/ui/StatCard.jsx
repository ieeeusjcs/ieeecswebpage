export default function StatCard({ value, label, className = '' }) {
  return (
    <li className={`list-none border-l-[3px] border-ieeeAmber pl-3 ${className}`}>
      <b className="block font-heading text-2xl font-bold text-ink">{value}</b>
      <span className="text-muted">{label}</span>
    </li>
  );
}
