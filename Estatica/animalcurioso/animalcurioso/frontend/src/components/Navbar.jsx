import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PawPrint, Search, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/categorias', label: 'Categorías' },
    { to: '/quiz', label: 'Quiz' },
    { to: '/contacto', label: 'Contacto' },
  ];

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <PawPrint size={22} strokeWidth={2.2} />
          <span>AnimalCurioso</span>
        </Link>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`navbar-link ${pathname === l.to ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-search">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Animales y datos de búsqueda..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
