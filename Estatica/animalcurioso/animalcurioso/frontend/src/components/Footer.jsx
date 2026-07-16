import { Link } from 'react-router-dom';
import { PawPrint, Mail, Share2, AtSign, Globe } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <PawPrint size={20} />
            <span>AnimalCurioso</span>
          </div>
          <p>Descubre datos fascinantes sobre los animales más increíbles del mundo. Desde las profundidades del océano hasta las montañas más altas, explora las maravillas de la naturaleza.</p>
        </div>

        <div className="footer-col">
          <h4>Enlaces rápidos</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/categorias">Categorías</Link></li>
            <li><Link to="/quiz">Quiz</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Conéctate con nosotros</h4>
          <a href="mailto:hola@animalcurioso.com" className="footer-email">
            <Mail size={15} />
            hola@animalcurioso.com
          </a>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><Share2 size={18} /></a>
            <a href="#" aria-label="Twitter"><AtSign size={18} /></a>
            <a href="#" aria-label="Instagram"><Globe size={18} /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© AnimalCurioso 2026. Todos los derechos reservados.</span>
          <div className="footer-legal">
            <a href="#">Política de privacidad</a>
            <a href="#">Términos de servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
