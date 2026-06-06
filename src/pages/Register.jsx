import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Nama, email, password wajib diisi');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      toast.success('Registrasi berhasil! Silakan login');
      navigate('/login');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Registrasi gagal');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Nama Lengkap', placeholder: 'Masukkan nama kamu', icon: '👤', type: 'text' },
    { name: 'email', label: 'Email', placeholder: 'contoh@email.com', icon: '✉️', type: 'email' },
    { name: 'phone', label: 'No. Telepon', placeholder: '08xxxxxxxxxx', icon: '📱', type: 'tel' },
  ];

  return (
    <div style={styles.page}>
      <div style={{...styles.blob, top: -100, right: -100, background: 'rgba(108,99,255,0.15)'}} />
      <div style={{...styles.blob, bottom: -120, left: -80, background: 'rgba(59,130,246,0.1)', width: 400, height: 400}} />

      <div style={styles.card}>
        <button onClick={() => navigate('/login')} style={styles.backBtn}>← Kembali</button>

        <h2 style={styles.title}>Buat Akun Baru</h2>
        <p style={styles.subtitle}>Daftar dan mulai booking ruangan meeting</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {fields.map(f => (
            <div key={f.name} style={styles.fieldWrap}>
              <label style={styles.label}>{f.label}</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>{f.icon}</span>
                <input
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
            </div>
          ))}

          <div style={styles.fieldWrap}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>🔒</span>
              <input
                name="password"
                type={show ? 'text' : 'password'}
                placeholder="Min. 6 karakter"
                value={form.password}
                onChange={handleChange}
                style={{...styles.input, paddingRight: 44}}
              />
              <button type="button" onClick={() => setShow(!show)} style={styles.eyeBtn}>
                {show ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Memproses...' : 'Daftar Sekarang'}
          </button>
        </form>

        <p style={styles.switchText}>
          Sudah punya akun?{' '}
          <Link to="/login" style={styles.link}>Masuk</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: '50%',
    pointerEvents: 'none',
  },
  card: {
    background: 'rgba(255,255,255,0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 28,
    padding: '36px',
    width: '100%',
    maxWidth: 440,
    position: 'relative',
    zIndex: 1,
  },
  backBtn: {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#fff',
    borderRadius: 10,
    padding: '7px 14px',
    cursor: 'pointer',
    fontSize: 13,
    marginBottom: 24,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 700,
    margin: '0 0 6px',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 14,
    marginBottom: 28,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  fieldWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: 500,
  },
  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 14,
    fontSize: 15,
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '13px 16px 13px 42px',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 14,
    color: '#fff',
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
  },
  eyeBtn: {
    position: 'absolute',
    right: 12,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 16,
    padding: 4,
  },
  btn: {
    marginTop: 8,
    padding: '14px',
    background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
    border: 'none',
    borderRadius: 14,
    color: '#fff',
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(108,99,255,0.35)',
  },
  switchText: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
  },
  link: {
    color: '#6C63FF',
    fontWeight: 700,
  },
};