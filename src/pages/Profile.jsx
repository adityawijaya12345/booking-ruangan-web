import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Berhasil logout');
    navigate('/login');
  };

  const info = [
    { icon: '👤', label: 'Nama Lengkap', value: user?.name },
    { icon: '✉️', label: 'Email', value: user?.email },
    { icon: '📱', label: 'No. Telepon', value: user?.phone ?? '-' },
    { icon: '🔑', label: 'Role', value: user?.role },
  ];

  return (
    <Layout>
      <h1 style={styles.title}>👤 Profil Saya</h1>
      <p style={styles.sub}>Informasi akun kamu</p>

      <div style={styles.wrap}>
        {/* Avatar section */}
        <div style={styles.avatarCard}>
          <div style={styles.avatar}>
            {user?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div style={styles.avatarName}>{user?.name}</div>
          <div style={styles.avatarEmail}>{user?.email}</div>
          <span style={styles.roleBadge}>{user?.role?.toUpperCase()}</span>
        </div>

        {/* Info card */}
        <div style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Informasi Akun</h3>
          {info.map((item, i) => (
            <div key={i} style={{
              ...styles.infoRow,
              borderBottom: i < info.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none'
            }}>
              <div style={styles.infoLeft}>
                <span style={styles.infoIcon}>{item.icon}</span>
                <span style={styles.infoLabel}>{item.label}</span>
              </div>
              <span style={styles.infoValue}>{item.value ?? '-'}</span>
            </div>
          ))}

          <button onClick={handleLogout} style={styles.logoutBtn}>
            🚪 Logout dari Akun Ini
          </button>
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  title: { color: '#fff', fontSize: 26, fontWeight: 700, margin: '0 0 6px' },
  sub: { color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 32 },
  wrap: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: 24,
    alignItems: 'start',
  },
  avatarCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 24,
    padding: 32,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
    textAlign: 'center',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: 36,
    fontWeight: 800,
    boxShadow: '0 8px 28px rgba(108,99,255,0.4)',
    marginBottom: 6,
  },
  avatarName: { color: '#fff', fontSize: 20, fontWeight: 700 },
  avatarEmail: { color: 'rgba(255,255,255,0.4)', fontSize: 13 },
  roleBadge: {
    padding: '5px 16px',
    background: 'rgba(108,99,255,0.2)',
    border: '1px solid rgba(108,99,255,0.35)',
    borderRadius: 20,
    color: '#a78bfa',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1,
    marginTop: 4,
  },
  infoCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 24,
    padding: 28,
  },
  infoTitle: { color: '#fff', fontSize: 17, fontWeight: 700, margin: '0 0 20px' },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
  },
  infoLeft: { display: 'flex', alignItems: 'center', gap: 12 },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    background: 'rgba(108,99,255,0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
  },
  infoLabel: { color: 'rgba(255,255,255,0.45)', fontSize: 14 },
  infoValue: { color: '#fff', fontWeight: 600, fontSize: 14 },
  logoutBtn: {
    width: '100%',
    marginTop: 24,
    padding: '14px',
    background: 'rgba(239,68,68,0.08)',
    border: '1px solid rgba(239,68,68,0.25)',
    borderRadius: 14,
    color: '#EF4444',
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
  },
};