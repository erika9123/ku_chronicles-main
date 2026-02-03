import { useNavigate, Link } from 'react-router-dom';

export default function SignUp() {
    const navigate = useNavigate();

    const handleSignUp = (e) => {
        e.preventDefault();
        // Mock signup logic
        alert('Account created successfully! Please login.');
        navigate('/login');
    };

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
                padding: '3rem 4rem',
                borderRadius: '20px',
                width: '100%',
                maxWidth: '550px',
                textAlign: 'center'
            }}>
                <h2 className="font-serif" style={{ color: 'white', fontSize: '2rem', marginBottom: '1rem' }}>KUChronicles.</h2>
                <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '2.5rem' }}>Sign Up</h1>

                <form onSubmit={handleSignUp} style={{ textAlign: 'left' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem' }}>Email</label>
                        <input type="email" className="input-field" required />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem' }}>Name</label>
                        <input type="text" className="input-field" required />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem' }}>Phone Number</label>
                        <input type="tel" className="input-field" required />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem' }}>Faculty</label>
                        <input type="text" className="input-field" required />
                    </div>

                    <div style={{ marginBottom: '2.5rem' }}>
                        <label style={{ color: 'white', display: 'block', marginBottom: '0.5rem' }}>Password</label>
                        <input type="password" className="input-field" required />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" style={{
                        backgroundColor: '#5D3A3A',
                        fontSize: '1.5rem',
                        padding: '0.8rem',
                        borderRadius: '8px'
                    }}>
                        SignUp
                    </button>
                </form>

                <p style={{ marginTop: '1.5rem', color: '#ccc' }}>
                    Already have an account? <Link to="/login" style={{ color: 'white', textDecoration: 'underline' }}>Login</Link>
                </p>
            </div>
        </div>
    );
}
