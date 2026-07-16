import { useState } from 'react';
import { PawPrint, Fish, Bird, Bug, ChevronRight } from 'lucide-react';
import { categorias } from '../data/animales';
import './Categorias.css';

const icons = { terrestres: PawPrint, marinos: Fish, aves: Bird, insectos: Bug };

export default function Categorias() {
  const [activa, setActiva] = useState(null);

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Categorías de animales</h1>
          <p className="section-subtitle">Explora los grandes grupos del reino animal y sus criaturas más fascinantes</p>
        </div>

        <div className="cat-page-grid">
          {categorias.map(cat => {
            const Icon = icons[cat.id] || PawPrint;
            const open = activa === cat.id;
            return (
              <div key={cat.id} className={`catpage-card ${open ? 'open' : ''}`}>
                <button className="catpage-header" onClick={() => setActiva(open ? null : cat.id)}>
                  <div className="catpage-icon" style={{ background: cat.color + '18', color: cat.color }}>
                    <Icon size={26} />
                  </div>
                  <div className="catpage-title">
                    <h3>{cat.nombre}</h3>
                    <p>{cat.descripcion}</p>
                  </div>
                  <ChevronRight size={18} className={`catpage-chevron ${open ? 'rotated' : ''}`} />
                </button>

                {open && (
                  <div className="catpage-body">
                    <p className="animales-label">ANIMALES EN ESTA CATEGORÍA</p>
                    <ul className="animales-ul">
                      {cat.animales.map(a => (
                        <li key={a}>
                          <span className="animalito-dot" style={{ background: cat.color }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
