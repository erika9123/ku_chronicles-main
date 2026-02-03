import { Link } from 'react-router-dom';

export default function ResetPassword() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#D9D9D9'
        }}>
            <div style={{
                backgroundColor: 'var(--color-primary)',
                padding: '4rem 5rem',
                borderRadius: '20px',
                width: '100%',
                maxWidth: '600px',
                textAlign: 'center'
            }}>
                <h2 className="font-serif" style={{ color: 'white', fontSize: '2rem', marginBottom: '2rem' }}>KUChronicles.</h2>
                <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '3rem' }}>Reset your password</h1>

                <form style={{ textAlign: 'left' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem', fontSize: '1.1rem' }}>New Password</label>
                        <input type="password" className="input-field" style={{ height: '50px' }} />
                    </div>

                    <div style={{ marginBottom: '3rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Confirm new password</label>
                        <input type="password" className="input-field" style={{ height: '50px' }} />
                    </div>

                    <button className="btn btn-primary btn-block" style={{
                        backgroundColor: '#5D3A3A',
                        fontSize: '1.8rem',
                        padding: '1rem',
                        borderRadius: '12px'
                    }}>
                        Confirm
                    </button>
                </form>

                <div style={{ marginTop: '2rem' }}>
                    <Link to="/login" style={{ color: 'white', opacity: 0.8, textDecoration: 'underline' }}>Back to Login</Link>
                </div>
            </div>
        </div>
    );
}
