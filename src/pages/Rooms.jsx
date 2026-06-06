import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/rooms')
      .then(r => { setRooms(r.data); setFiltered(r.data); })
      .catch(() => toast.error('Gagal memuat ruangan'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setFiltered(rooms.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      (r.location ?? '').toLowerCase().includes(search.toLowerCase())
    ));
  }, [search, rooms]);

  return (
    <Layout>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>🏢 Daftar Ruangan</h1>
          <p style={styles.sub}>Pilih ruangan yang sesuai kebutuhanmu</p>
        </div>
      </div>

      {/* Search */}
      <div style={styles.searchWrap}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          placeholder="Cari ruangan atau lokasi..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {loading ? (
        <div style={styles.center}>Memuat ruangan...</div>
      ) : filtered.length === 0 ? (
        <div style={styles.center}>
          <div style={{fontSize: 48, marginBottom: 12}}>🔍</div>
          <p style={{color: 'rgba(255,255,255,0.3)'}}>Ruangan tidak ditemukan</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {filtered.map(r => (
            <div key={r.id} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={styles.cardIcon}>🏢</div>
                <h3 style={styles.cardName}>{r.name}</h3>
              </div>
              <div style={styles.chips}>
                <span style={styles.chip}>👥 {r.capacity} orang</span>
                {r.location && <span style={styles.chip}>📍 {r.location}</span>}
              </div>
              {r.description && (
                <p style={styles.desc}>{r.description}</p>
              )}
              <button
                onClick={() => navigate('/bookings', { state: { roomId: r.id, roomName: r.name } })}
                style={styles.btn}
              >
                📅 Booking Ruangan Ini
              </button>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}

const styles = {
  header: { marginBottom: 28 },
  title: { color: '#fff', fontSize: 26, fontWeight: 700, margin: '0 0 6px' },
  sub: { color: 'rgba(255,255,255,0.4)', fontSize: 14 },
  searchWrap: {
    position: 'relative',
    marginBottom: 28,
  },
  searchIcon: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: 16,
  },
  searchInput: {
    width: '100%',
    padding: '13px 16px 13px 46px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 14,
    color: '#fff',
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: 20,
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 20,
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    borderTop: '3px solid #6C63FF',
  },
  cardTop: { display: 'flex', alignItems: 'center', gap: 12 },
  cardIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
    flexShrink: 0,
  },
  cardName: { color: '#fff', fontSize: 17, fontWeight: 700, margin: 0 },
  chips: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  chip: {
    padding: '5px 12px',
    background: 'rgba(108,99,255,0.12)',
    border: '1px solid rgba(108,99,255,0.25)',
    borderRadius: 20,
    color: '#a78bfa',
    fontSize: 12,
    fontWeight: 500,
  },
  desc: { color: 'rgba(255,255,255,0.4)', fontSize: 13, lineHeight: 1.6, margin: 0 },
  btn: {
    padding: '12px',
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    border: 'none',
    borderRadius: 12,
    color: '#fff',
    fontSize: 14,
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 4,
  },
  center: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    height: 300, color: 'rgba(255,255,255,0.3)', fontSize: 16,
  },
};