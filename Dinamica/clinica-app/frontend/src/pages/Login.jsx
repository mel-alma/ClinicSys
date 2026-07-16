import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cross, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo iniciar sesion.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-logo">
          <span className="icon-box"><Cross size={20} color="#fff" /></span>
        </div>
        <div className="login-title">ClinicSys</div>
        <div className="login-subtitle">Inicia sesion para gestionar tu clinica</div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field" style={{ marginBottom: 14 }}>
            <label>Correo electronico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@clinica.com"
              required
            />
          </div>
          <div className="form-field" style={{ marginBottom: 20 }}>
            <label>Contrasena</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary full-width" disabled={cargando}>
            <LogIn size={16} />
            {cargando ? 'Ingresando...' : 'Iniciar sesion'}
          </button>
        </form>

        <div className="login-hint">
          Usuario de prueba (creado con <code>npm run seed</code>):<br />
          admin@clinica.com / Admin123!
        </div>
      </div>
    </div>
  );
}
