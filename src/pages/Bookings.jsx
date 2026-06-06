import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ room_id: '', start_time: '', end_time: '', purpose: '' });
  const [submitting, setSubmitting] = useState(false);
  const location = useLocation();

  useEffect(() => {
    loadData();
    if (location.state?.roomId) {
      setForm(f => ({ ...f, room_id: location.state.roomId }));
      setShowForm(true);
    }
  }, []);

  const loadData = async () => {
    try {
      const [b, r] = await Promise.all([api.get('/bookings'), api.get('/rooms')]);
      setBookings(b.data);
      setRooms(r.data);
    } catch {
      toast.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.room_id || !form.start_time || !form.end_time || !form.purpose)
      return toast.error('Semua field wajib diisi');
    if (new Date(form.end_time) <= new Date(form.start_time))
      return toast.error('Waktu selesai harus setelah waktu mulai');
    setSubmitting(true);
    try {
      await api.post('/bookings', form);
      toast.success('Booking berhasil dibuat!');
      setShowForm(false);
      setForm({ room_id: '', start_time: '', end_time: '', purpose: '' });
      loadData();
    } catch (err) {
      toast.error(err?.response?.data?.message ?? 'Booking gagal');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus booking ini?')) return;
    try {
      await api.delete(`/bookings/${id}`);
      toast.success('Booking dihapus');
      loadData();
    } catch {
      toast.error('Gagal menghapus');
    }
  };

  const statusColor = (s) => {
    if (s === 'approved') return '#10B981';
    if (s === 'rejected') return '#EF4444';
    return '#F59E0B';
  };

  const fmt = (d) => {
    try {
      return new Date(d).toLocaleString('id-ID', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch { return d; }
  };

  return (
    <Layout>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>📅 Booking</h1>
          <p style={styles.sub}>Kelola semua booking ruangan kamu</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={styles.addBtn}>
          {showForm ? '✕ Tutup' : '+ Buat Booking'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>📝 Buat Booking Baru</h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGrid}>
              <div style={styles.fieldWrap}>
                <label style={styles.label}>Pilih Ruangan</label>
                <select
                  value={form.room_id}
                  onChange={e => setForm({ ...form, room_id: e.target.value })}
                  style={styles.select}
                >
                  <option value="">-- Pilih Ruangan --</option>
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>{r.name} ({r.capacity} orang)</option>
                  ))}
                </select>
              </div>
              <div style={styles.fieldWrap}>
                <label style={styles.label}>Keperluan</label>
                <input
                  placeholder="Contoh: Rapat divisi marketing"
                  value={form.purpose}
                  onChange={e => setForm({ ...form, purpose: e.target.value })}
                  style={styles.input}
                />
              </div>
              <div style={styles.fieldWrap}>
                <label style={styles.label}>Waktu Mulai</label>
                <input
                  type="datetime-local"
                  value={form.start_time}
                  onChange={e => setForm({ ...form, start_time: e.target.value })}
                  style={styles.input}
                />
              </div>
              <div style={styles.fieldWrap}>
                <label style={styles.label}>Waktu Selesai</label>
                <input
                  type="datetime-local"
                  value={form.end_time}
                  onChange={e => setForm({ ...form, end_time: e.target.value })}
                  style={styles.input}
                />
              </div>
            </div>
            <button type="submit" disabled={submitting} style={styles.submitBtn}>
              {submitting ? 'Memproses...' : '✅ Konfirmasi Booking'}
            </button>
          </form>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div style={styles.center}>Memuat booking...</div>
      ) : bookings.length === 0 ? (
        <div style={styles.center}>
          <div style={{fontSize: 52, marginBottom: 12}}>📭</div>
          <p style={{color: 'rgba(255,255,255,0.3)', fontSize: 15}}>Belum ada booking</p>
          <p style={{color: 'rgba(255,255,255,0.2)', fontSize: 13}}>Buat booking pertamamu sekarang!</p>
        </div>
      ) : (
        <div style={styles.list}>
          {bookings.map(b => (
            <div key={b.id} style={{...styles.bookCard, borderLeftColor: statusColor(b.status)}}>
              <div style={styles.bookTop}>
                <div style={styles.bookLeft}>
                  <div style={{
                    ...styles.statusIcon,
                    background: statusColor(b.status) + '15',
                  }}>
                    <span style={{fontSize: 20}}>
                      {b.status === 'approved' ? '✅' : b.status === 'rejected' ? '❌' : '⏳'}
                    </span>
                  </div>
                  <div>
                    <div style={styles.bookPurpose}>{b.purpose ?? `Booking #${b.id}`}</div>
                    <div style={styles.bookMeta}>Ruangan ID: {b.room_id ?? b.roomId}</div>
                  </div>
                </div>
                <span style={{
                  ...styles.badge,
                  background: statusColor(b.status) + '20',
                  color: statusColor(b.status),
                  border: `1px solid ${statusColor(b.status)}40`,
                }}>
                  {b.status?.toUpperCase()}
                </span>
              </div>
              <div style={styles.bookTimes}>
                <span>🕐 Mulai: {fmt(b.start_time ?? b.startTime)}</span>
                <span>🕔 Selesai: {fmt(b.end_time ?? b.endTime)}</span>
              </div>
              <div style={styles.bookActions}>
                <button onClick={() => handleDelete(b.id)} style={styles.deleteBtn}>
                  🗑️ Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}

const styles = {
  header: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 16,
  },
  title: { color: '#fff', fontSize: 26, fontWeight: 700, margin: '0 0 6px' },
  sub: { color: 'rgba(255,255,255,0.4)', fontSize: 14 },
  addBtn: {
    padding: '12px 22px',
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    border: 'none', borderRadius: 14, color: '#fff',
    fontWeight: 700, fontSize: 14, cursor: 'pointer',
    boxShadow: '0 6px 20px rgba(108,99,255,0.35)',
  },
  formCard: {
    background: 'rgba(108,99,255,0.08)',
    border: '1px solid rgba(108,99,255,0.2)',
    borderRadius: 20, padding: 28, marginBottom: 28,
  },
  formTitle: { color: '#fff', fontSize: 17, fontWeight: 700, margin: '0 0 20px' },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
  },
  fieldWrap: { display: 'flex', flexDirection: 'column', gap: 8 },
  label: { color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: 500 },
  input: {
    padding: '12px 14px',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 12, color: '#fff', fontSize: 14, outline: 'none',
    colorScheme: 'dark',
  },
  select: {
    padding: '12px 14px',
    background: '#1a1a3e',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 12, color: '#fff', fontSize: 14, outline: 'none',
  },
  submitBtn: {
    padding: '14px',
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    border: 'none', borderRadius: 14, color: '#fff',
    fontWeight: 700, fontSize: 15, cursor: 'pointer',
    boxShadow: '0 6px 20px rgba(108,99,255,0.3)',
  },
  list: { display: 'flex', flexDirection: 'column', gap: 14 },
  bookCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderLeft: '4px solid',
    borderRadius: 16, padding: 20,
    display: 'flex', flexDirection: 'column', gap: 14,
  },
  bookTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  bookLeft: { display: 'flex', alignItems: 'center', gap: 12 },
  statusIcon: {
    width: 44, height: 44, borderRadius: 12,
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  bookPurpose: { color: '#fff', fontWeight: 700, fontSize: 15 },
  bookMeta: { color: 'rgba(255,255,255,0.35)', fontSize: 12, marginTop: 3 },
  badge: {
    padding: '5px 12px', borderRadius: 20,
    fontSize: 11, fontWeight: 700,
  },
  bookTimes: {
    display: 'flex', gap: 20, flexWrap: 'wrap',
    color: 'rgba(255,255,255,0.45)', fontSize: 13,
  },
  bookActions: { display: 'flex', justifyContent: 'flex-end' },
  deleteBtn: {
    padding: '7px 16px',
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.25)',
    borderRadius: 10, color: '#EF4444',
    fontSize: 13, fontWeight: 600, cursor: 'pointer',
  },
  center: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    height: 300, color: 'rgba(255,255,255,0.3)',
  },
};