import { Search } from 'lucide-react';

export default function Topbar({ title, subtitle, onSearch, searchPlaceholder }) {
  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        {subtitle && <div className="topbar-subtitle">{subtitle}</div>}
      </div>

      {onSearch && (
        <div className="topbar-search">
          <Search size={16} />
          <input
            placeholder={searchPlaceholder || 'Buscar...'}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      )}
    </header>
  );
}
