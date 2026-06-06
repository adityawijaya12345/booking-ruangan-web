import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/rooms'), api.get('/bookings')])
      .then(([r, b]) => { setRooms(r.data); setBookings(b.data); })
      .catch(() => toast.error('Gagal memuat data'))
      .finally(() => setLoading(false));
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Selamat Pagi';
    if (h < 15) return 'Selamat Siang';
    if (h < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  const statusColor = (s) => {
    if (s === 'approved') return '#10B981';
    if (s === 'rejected') return '#EF4444';
    return '#F59E0B';
  };

  if (loading) return (
    <Layout>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <div style={{ color: '#6C63FF', fontSize: 18 }}>Memuat data...</div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <p style={styles.greeting}>{greeting()},</p>
          <h1 style={styles.name}>{user?.name ?? 'Pengguna'} 👋</h1>
          <p style={styles.sub}>Selamat datang di BookRoom — sistem booking ruangan meeting</p>
        </div>
        <button onClick={() => navigate('/bookings')} style={styles.quickBtn}>
          + Booking Sekarang
        </button>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {[
          { label: 'Total Ruangan', value: rooms.length, icon: '🏢', color: '#6C63FF' },
          { label: 'Total Booking', value: bookings.length, icon: '📅', color: '#3B82F6' },
          { label: 'Disetujui', value: bookings.filter(b => b.status === 'approved').length, icon: '✅', color: '#10B981' },
          { label: 'Menunggu', value: bookings.filter(b => b.status === 'pending').length, icon: '⏳', color: '#F59E0B' },
        ].map((s, i) => (
          <div key={i} style={styles.statCard}>
            <div style={{...styles.statIcon, background: s.color + '20'}}>
              <span style={{fontSize: 22}}>{s.icon}</span>
            </div>
            <div style={{...styles.statValue, color: s.color}}>{s.value}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={styles.twoCol}>
        {/* Ruangan */}
        <div style={styles.section}>
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>🏢 Ruangan Tersedia</h2>
            <button onClick={() => navigate('/rooms')} style={styles.seeAll}>Lihat Semua →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {rooms.slice(0, 4).map(r => (
              <div key={r.id} style={styles.roomItem}>
                <div style={styles.roomIconWrap}>
                  <span style={{fontSize: 20}}>🏢</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={styles.roomName}>{r.name}</div>
                  <div style={styles.roomMeta}>
                    👥 {r.capacity} orang
                    {r.location && <span> · 📍 {r.location}</span>}
                  </div>
                </div>
                <button
                  onClick={() => navigate('/bookings')}
                  style={styles.bookBtn}
                >
                  Book
                </button>
              </div>
            ))}
            {rooms.length === 0 && <p style={styles.empty}>Belum ada ruangan</p>}
          </div>
        </div>

        {/* Booking terbaru */}
        <div style={styles.section}>
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>📅 Booking Terbaru</h2>
            <button onClick={() => navigate('/bookings')} style={styles.seeAll}>Lihat Semua →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {bookings.slice(0, 4).map(b => (
              <div key={b.id} style={styles.bookingItem}>
                <div style={{
                  ...styles.statusDot,
                  background: statusColor(b.status) + '20',
                  border: `1px solid ${statusColor(b.status)}40`,
                }}>
                  <span style={{fontSize: 16}}>
                    {b.status === 'approved' ? '✅' : b.status === 'rejected' ? '❌' : '⏳'}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={styles.bookingPurpose}>{b.purpose ?? `Booking #${b.id}`}</div>
                  <div style={styles.bookingTime}>
                    {new Date(b.start_time ?? b.startTime).toLocaleDateString('id-ID', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </div>
                </div>
                <span style={{
                  ...styles.statusBadge,
                  background: statusColor(b.status) + '20',
                  color: statusColor(b.status),
                  border: `1px solid ${statusColor(b.status)}40`,
                }}>
                  {b.status}
                </span>
              </div>
            ))}
            {bookings.length === 0 && <p style={styles.empty}>Belum ada booking</p>}
          </div>
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
    flexWrap: 'wrap',
    gap: 16,
  },
  greeting: { color: 'rgba(255,255,255,0.45)', fontSize: 14, marginBottom: 4 },
  name: { color: '#fff', fontSize: 28, fontWeight: 700, margin: '0 0 6px' },
  sub: { color: 'rgba(255,255,255,0.35)', fontSize: 13 },
  quickBtn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    border: 'none',
    borderRadius: 14,
    color: '#fff',
    fontWeight: 700,
    fontSize: 14,
    cursor: 'pointer',
    boxShadow: '0 6px 20px rgba(108,99,255,0.35)',
    whiteSpace: 'nowrap',
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    marginBottom: 28,
  },
  statCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 20,
    padding: '22px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  statIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: { fontSize: 30, fontWeight: 800 },
  statLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 13 },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20,
  },
  section: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 20,
    padding: 24,
  },
  sectionHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: 700, margin: 0 },
  seeAll: {
    background: 'none',
    border: 'none',
    color: '#6C63FF',
    fontSize: 13,
    cursor: 'pointer',
    fontWeight: 600,
  },
  roomItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 14,
    border: '1px solid rgba(255,255,255,0.05)',
  },
  roomIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    background: 'rgba(108,99,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  roomName: { color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 3 },
  roomMeta: { color: 'rgba(255,255,255,0.4)', fontSize: 12 },
  bookBtn: {
    padding: '6px 14px',
    background: 'rgba(108,99,255,0.15)',
    border: '1px solid rgba(108,99,255,0.3)',
    borderRadius: 8,
    color: '#6C63FF',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  },
  bookingItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 14,
    border: '1px solid rgba(255,255,255,0.05)',
  },
  statusDot: {
    width: 42,
    height: 42,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  bookingPurpose: { color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 3 },
  bookingTime: { color: 'rgba(255,255,255,0.4)', fontSize: 12 },
  statusBadge: {
    padding: '4px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
  },
  empty: { color: 'rgba(255,255,255,0.25)', fontSize: 13, textAlign: 'center', padding: 20 },
};