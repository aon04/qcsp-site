import type { StatItem } from '@/types';

type StatListProps = {
  items: StatItem[];
};

export function StatList({ items }: StatListProps) {
  return (
    <div className="stat-list" aria-label="Organization highlights">
      {items.map((item) => (
        <div className="stat-list__item" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
