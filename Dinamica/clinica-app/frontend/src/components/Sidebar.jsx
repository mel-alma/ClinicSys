import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Stethoscope, CalendarDays, Cross, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/pacientes', label: 'Pacientes', icon: Users },
  { to: '/doctores', label: 'Doctores', icon: Stethoscope },
  { to: '/consultas', label: 'Consultas', icon: CalendarDays },
];

export default function Sidebar() {
  const { usuario, logout } = useAuth();

  const iniciales = usuario?.nombre
    ? usuario.nombre.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
    : '..';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="icon-box"><Cross size={18} color="#fff" /></span>
        ClinicSys
      </div>

      <nav className="sidebar-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">{iniciales}</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{usuario?.nombre}</div>
            <div className="sidebar-user-role">{usuario?.rol}</div>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={16} />
          Cerrar sesion
        </button>
      </div>
    </aside>
  );
}
