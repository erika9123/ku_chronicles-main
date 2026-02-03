import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import LotusLogo from '../components/LotusLogo';
import { api } from '../services/api';

export default function Login() {
    const [role, setRole] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const user = await api.login(email, password);

            // If a role was selected, verify it matches (optional, but good for UX if they selected one)
            if (role && user.role.toLowerCase() !== role.toLowerCase()) {
                setError(`Login successful, but you are not a ${role}. You are a ${user.role}.`);
                return;
            }

            localStorage.setItem('user', JSON.stringify(user));

            if (user.role === 'Admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>
            {/* Left Side - Dark Form Area */}
            <div style={{
                flex: 1,
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <div style={{ width: '100%', maxWidth: '400px' }}>
                    <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem' }}>Welcome Back!</h1>

                    {error && <div style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{error}</div>}

                    <form onSubmit={handleLogin}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
                        <input
                            type="email"
                            className="input-field"
                            placeholder=""
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password</label>
                        <input
                            type="password"
                            className="input-field"
                            placeholder=""
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Select a role (Optional)</label>
                        <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="input-field"
                                style={{
                                    appearance: 'none',
                                    cursor: 'pointer',
                                    color: role ? 'var(--text-on-light)' : '#999'
                                }}
                            >
                                <option value="" disabled hidden>Select your role</option>
                                <option value="admin">Admin</option>
                                <option value="organizer">Organizer</option>
                                <option value="student">Student</option>
                            </select>
                            {/* Arrow Icon */}
                            <div style={{
                                position: 'absolute',
                                right: '1rem',
                                top: '40%',
                                pointerEvents: 'none',
                                borderLeft: '5px solid transparent',
                                borderRight: '5px solid transparent',
                                borderTop: '5px solid #666'
                            }}></div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <Link to="/reset-password" style={{ fontSize: '0.9rem', color: '#ccc' }}>Forgot Password?</Link>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block" style={{
                            backgroundColor: '#5D3A3A',
                            fontSize: '1.5rem',
                            padding: '1rem',
                            borderRadius: '8px',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                        }}>
                            Login
                        </button>
                    </form>

                    <p style={{ marginTop: '2rem', textAlign: 'center', color: '#ccc' }}>
                        Don't have an account? <Link to="/signup" style={{ color: '#fff', textDecoration: 'underline' }}>Sign Up</Link> now.
                    </p>
                </div>
            </div>

            {/* Right Side - Light Logo Area */}
            <div style={{
                flex: 1,
                backgroundColor: '#D9D9D9',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'var(--color-primary)'
            }}>
                <div style={{ width: '300px', height: '300px', marginBottom: '1rem' }}>
                    <LotusLogo style={{ width: '100%', height: '100%' }} color="var(--color-primary)" />
                </div>
                <h2 className="font-serif" style={{ fontSize: '3rem', color: 'var(--color-primary)' }}>KUChronicles.</h2>
            </div>
        </div>
    );
}
