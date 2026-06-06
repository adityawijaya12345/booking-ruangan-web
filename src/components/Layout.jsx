import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0918' }}>
      <Sidebar />
      <main style={{
        marginLeft: 260,
        flex: 1,
        padding: '32px',
        minHeight: '100vh',
        overflowY: 'auto',
      }}>
        {children}
      </main>
    </div>
  );
}