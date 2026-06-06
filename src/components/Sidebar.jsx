import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const menus = [
  { path: '/', icon: '🏠', label: 'Dashboard' },
  { path: '/rooms', icon: '🏢', label: 'Ruangan' },
  { path: '/bookings', icon: '📅', label: 'Booking' },
  { path: '/profile', icon: '👤', label: 'Profil' },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Berhasil logout');
    navigate('/login');
  };

  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}>🏢</div>
        <div>
          <div style={styles.logoText}>BookRoom</div>
          <div style={styles.logoSub}>Meeting System</div>
        </div>
      </div>

      {/* User info */}
      <div style={styles.userCard}>
        <div style={styles.avatar}>
          {user?.name?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div style={styles.userInfo}>
          <div style={styles.userName}>{user?.name ?? 'User'}</div>
          <div style={styles.userRole}>{user?.role ?? 'customer'}</div>
        </div>
      </div>

      {/* Menu */}
      <nav style={styles.nav}>
        <div style={styles.navLabel}>MENU</div>
        {menus.map(m => {
          const active = pathname === m.path;
          return (
            <Link key={m.path} to={m.path} style={{...styles.navItem, ...(active ? styles.navActive : {})}}>
              <span style={styles.navIcon}>{m.icon}</span>
              <span>{m.label}</span>
              {active && <div style={styles.activeDot} />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button onClick={handleLogout} style={styles.logoutBtn}>
        <span>🚪</span>
        <span>Logout</span>
      </button>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 260,
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #0f0c29 0%, #1a1a3e 100%)',
    borderRight: '1px solid rgba(255,255,255,0.06)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 16px',
    position: 'fixed',
    top: 0,
    left: 0,
    bottom: 0,
    zIndex: 100,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '0 8px 28px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    marginBottom: 20,
  },
  logoIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
    boxShadow: '0 4px 16px rgba(108,99,255,0.4)',
  },
  logoText: {
    color: '#fff',
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: 0.5,
  },
  logoSub: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 11,
  },
  userCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    background: 'rgba(108,99,255,0.1)',
    border: '1px solid rgba(108,99,255,0.2)',
    borderRadius: 16,
    padding: '12px 14px',
    marginBottom: 28,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: 700,
    fontSize: 16,
    flexShrink: 0,
  },
  userInfo: { overflow: 'hidden' },
  userName: {
    color: '#fff',
    fontWeight: 600,
    fontSize: 14,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  userRole: {
    color: '#6C63FF',
    fontSize: 11,
    textTransform: 'uppercase',
    fontWeight: 600,
    letterSpacing: 0.5,
  },
  nav: { flex: 1, display: 'flex', flexDirection: 'column', gap: 4 },
  navLabel: {
    color: 'rgba(255,255,255,0.25)',
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 1.5,
    padding: '0 12px',
    marginBottom: 8,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 14px',
    borderRadius: 14,
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    fontWeight: 500,
    textDecoration: 'none',
    transition: 'all 0.2s',
    position: 'relative',
  },
  navActive: {
    background: 'linear-gradient(135deg, rgba(108,99,255,0.25), rgba(59,130,246,0.15))',
    color: '#fff',
    border: '1px solid rgba(108,99,255,0.3)',
  },
  navIcon: { fontSize: 18 },
  activeDot: {
    position: 'absolute',
    right: 14,
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#6C63FF',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 14px',
    background: 'rgba(239,68,68,0.08)',
    border: '1px solid rgba(239,68,68,0.2)',
    borderRadius: 14,
    color: '#EF4444',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 8,
    width: '100%',
  },
};