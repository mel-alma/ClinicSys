import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RefreshCw, PawPrint, Fish, Bird, Bug, ChevronRight, ZoomIn } from 'lucide-react';
import { datoscuriosos, categorias, animalDestacado } from '../data/animales';
import './Home.css';

const categoryIcons = {
  terrestres: PawPrint,
  marinos: Fish,
  aves: Bird,
  insectos: Bug,
};

const categoryImages = {
  terrestres: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80',
  marinos:    'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80',
  aves:       'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&q=80',
  insectos:   'https://images.unsplash.com/photo-1550159930-40066082a4fc?w=600&q=80',
};

const galeriaAnimales = [
  { nombre: 'León africano',       foto: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80', categoria: 'Terrestre' },
  { nombre: 'Tortuga marina',      foto: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80', categoria: 'Marina' },
  { nombre: 'Guacamayo escarlata', foto: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&q=80', categoria: 'Ave' },
  { nombre: 'Elefante asiático',   foto: 'https://images.unsplash.com/photo-1581852017103-68ac65514cf7?w=600&q=80', categoria: 'Terrestre' },
  { nombre: 'Medusa luminiscente', foto: 'https://images.unsplash.com/photo-1655720845083-94a1e36ed6bb?w=600&q=80', categoria: 'Marina' },
  { nombre: 'Búho real',           foto: 'https://images.unsplash.com/photo-1543549049-c55534776af7?w=600&q=80', categoria: 'Ave' },
  { nombre: 'Tigre de bengala',    foto: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600&q=80', categoria: 'Terrestre' },
  { nombre: 'Mantarraya',          foto: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=600&q=80', categoria: 'Marina' },
];

export default function Home() {
  const [datoIdx, setDatoIdx] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const nuevoDato = () => {
    let next;
    do { next = Math.floor(Math.random() * datoscuriosos.length); } while (next === datoIdx);
    setDatoIdx(next);
  };

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="badge badge-terra">Explora las maravillas de la naturaleza</span>
            <h1>Descubre a los animales más curiosos del mundo</h1>
            <p>Desde las profundidades del océano hasta las montañas más altas, explora datos fascinantes sobre criaturas increíbles. Aprende sobre especies raras, adaptaciones asombrosas y las maravillas del reino animal.</p>
            <div className="hero-ctas">
              <Link to="/categorias" className="btn btn-primary">
                Explorar categorías <ArrowRight size={16} />
              </Link>
              <Link to="/quiz" className="btn btn-outline">
                Haz el cuestionario
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800&q=85"
              alt="Guacamayos azul y amarillo"
              className="hero-img"
            />
            <div className="hero-img-label">
              <span className="hero-animal-name">Guacamayo azul y amarillo</span>
              <span className="hero-animal-fact">Pueden imitar hasta 200 palabras distintas</span>
            </div>
            <div className="hero-float hero-float-1">
              <img src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=200&q=80" alt="León" />
            </div>
            <div className="hero-float hero-float-2">
              <img src="https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=200&q=80" alt="Tortuga" />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS con imagen */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Explorar por categoría</h2>
            <p className="section-subtitle">Sumérgete en diferentes grupos de animales y descubre sus características únicas</p>
          </div>

          <div className="cat-grid">
            {categorias.map(cat => {
              const Icon = categoryIcons[cat.id] || PawPrint;
              return (
                <Link to="/categorias" key={cat.id} className="cat-card">
                  <div className="cat-card-img-wrap">
                    <img src={categoryImages[cat.id]} alt={cat.nombre} className="cat-card-img" />
                    <div className="cat-card-img-overlay">
                      <div className="cat-icon-over" style={{ background: cat.color + 'dd', color: '#fff' }}>
                        <Icon size={22} />
                      </div>
                    </div>
                  </div>
                  <div className="cat-card-body">
                    <h3>{cat.nombre}</h3>
                    <p>{cat.descripcion}</p>
                    <span className="btn btn-green cat-btn">Explorar</span>
                    <ul className="cat-list">
                      {cat.animales.slice(0, 3).map(a => (
                        <li key={a}><ChevronRight size={12} />{a}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Galería del reino animal</h2>
            <p className="section-subtitle">Imágenes de las criaturas más fascinantes del planeta</p>
          </div>

          <div className="galeria-grid">
            {galeriaAnimales.map((animal, i) => (
              <button
                key={i}
                className="galeria-item"
                onClick={() => setLightbox(animal)}
                aria-label={"Ver " + animal.nombre}
              >
                <img src={animal.foto} alt={animal.nombre} loading="lazy" />
                <div className="galeria-overlay">
                  <ZoomIn size={22} className="galeria-zoom" />
                  <span className="galeria-nombre">{animal.nombre}</span>
                  <span className="galeria-cat">{animal.categoria}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* DATO CURIOSO */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Dato curioso y aleatorio</h2>
            <p className="section-subtitle">Aprende algo nuevo sobre el reino animal</p>
          </div>

          <div className="dato-card">
            <div className="dato-label">
              <PawPrint size={16} />
              <span>¿Lo sabías?</span>
            </div>
            <p className="dato-text">{datoscuriosos[datoIdx]}</p>
            <button className="btn btn-blue dato-btn" onClick={nuevoDato}>
              <RefreshCw size={15} />
              Nuevo dato
            </button>
          </div>
        </div>
      </section>

      {/* ANIMAL DESTACADO */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Animal destacado</h2>
            <p className="section-subtitle">Conoce a una de las criaturas más extraordinarias de la naturaleza</p>
          </div>

          <div className="destacado-inner">
            <div className="destacado-text">
              <span className="badge badge-red">{animalDestacado.estado}</span>
              <h2 className="destacado-nombre">{animalDestacado.nombre}</h2>
              <p className="destacado-cientifico">{animalDestacado.nombreCientifico}</p>
              <p className="destacado-desc">{animalDestacado.descripcion}</p>
              <p className="datos-label">DATOS INTERESANTES</p>
              <ul className="datos-list">
                {animalDestacado.datosClave.map((d, i) => (
                  <li key={i}><ChevronRight size={14} />{d}</li>
                ))}
              </ul>
              <Link to="/categorias" className="btn btn-primary" style={{ marginTop: 24 }}>
                Más información <ArrowRight size={16} />
              </Link>
            </div>
            <div className="destacado-img-wrap">
              <img src={animalDestacado.imagen} alt={animalDestacado.nombre} className="destacado-img" />
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <img src={lightbox.foto} alt={lightbox.nombre} />
            <div className="lightbox-info">
              <span className="badge badge-green">{lightbox.categoria}</span>
              <h3>{lightbox.nombre}</h3>
            </div>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          </div>
        </div>
      )}
    </main>
  );
}
