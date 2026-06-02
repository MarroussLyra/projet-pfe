import Sidebar from './Sidebar';

export default function MainLayout({ children }) {
    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            background: '#f8fafc',
            fontFamily: "'Segoe UI', system-ui, sans-serif",
        }}>
            <Sidebar />
            <main style={{
                marginLeft: '255px',   // ← correspond à la largeur sidebar
                flex: 1,
                padding: '36px 40px',
                overflowY: 'auto',
                minHeight: '100vh',
            }}>
                {children}
            </main>
        </div>
    );
}