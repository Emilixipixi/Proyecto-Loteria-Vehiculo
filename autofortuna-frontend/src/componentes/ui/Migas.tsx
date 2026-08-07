import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Miga { label: string; to?: string; }

export function Migas({ elementos }: { elementos: Miga[] }) {
  return (
    <nav className="flex elementos-center gap-1.5 text-sm text-white/40">
      {elementos.map((item, i) => (
        <span key={i} className="flex elementos-center gap-1.5">
          {item.to ? (
            <Link to={item.to} className="hover:text-[var(--color-dorado)] transition-colors">{item.label}</Link>
          ) : (
            <span className="text-white/80">{item.label}</span>
          )}
          {i < elementos.length - 1 && <ChevronRight size={13} />}
        </span>
      ))}
    </nav>
  );
}
