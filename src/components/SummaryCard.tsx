interface SummaryCardProps {
  title: string;
  count: number;
}

function SummaryCard({ title, count }: SummaryCardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{count}</p>
    </div>
  );
}

export default SummaryCard;