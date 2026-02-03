import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ isLoggedIn: propIsLoggedIn, userType: propUserType }) {
    const [showDropdown, setShowDropdown] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userType, setUserType] = useState('public');
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check local storage for user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            // Only override if props weren't explicitly passed (checking if they differ from undefined/null is hard with defaults in args, so we'll prioritize props if provided and true-ish, or just use local state if props are missing/default)
            // Actually, simpler: if propIsLoggedIn is provided (not undefined), use it. otherwise use storage found.
            // Since we destructured with no defaults in the argument list (I removed them below), we can check undefined.

            if (propIsLoggedIn === undefined) {
                setIsLoggedIn(true);
                setUserType(parsedUser.role ? parsedUser.role.toLowerCase() : 'public');
            } else {
                setIsLoggedIn(propIsLoggedIn);
                setUserType(propUserType || 'public');
            }
        } else {
            if (propIsLoggedIn !== undefined) {
                setIsLoggedIn(propIsLoggedIn);
                setUserType(propUserType || 'public');
            }
        }
    }, [propIsLoggedIn, propUserType]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        setUserType('public');
        setUser(null);
        navigate('/');
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 3rem',
            backgroundColor: 'rgba(45, 26, 25, 0.8)', // Deep maroon with transparency
            width: '100%',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backdropFilter: 'blur(12px)',
            webkitBackdropFilter: 'blur(12px)', // Support for Safari
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
            <Link to="/" className="font-serif" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
                KU Chronicles.
            </Link>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <Link to="/events-today" style={{ fontSize: '1.1rem' }}>Events Today</Link>
                <Link to="/events-this-week" style={{ fontSize: '1.1rem' }}>Events This Week</Link>
                <Link to="/explore" style={{ fontSize: '1.1rem' }}>Explore</Link>

                {userType === 'admin' ? (
                    <>
                        <Link to="/admin-user-list" style={{ fontSize: '1.1rem' }}>Users</Link>
                        <Link to="/admin-requests" style={{ fontSize: '1.1rem' }}>Requests</Link>
                        <Link to="/admin-organizer-list" style={{ fontSize: '1.1rem' }}>Organizer</Link>
                    </>
                ) : isLoggedIn ? (
                    <>
                        <Link to="/my-events" style={{ fontSize: '1.1rem' }}>My Events</Link>
                        {userType !== 'organizer' && (
                            <Link to="/become-organiser" style={{ fontSize: '1.1rem', color: 'var(--color-accent)' }}>Become Organiser</Link>
                        )}
                    </>
                ) : null}
            </div>

            {!isLoggedIn ? (
                <Link to="/login" className="btn btn-white" style={{
                    padding: '0.5rem 2.5rem',
                    borderRadius: '12px',
                    fontSize: '1.2rem'
                }}>
                    SignIn
                </Link>
            ) : (
                <div style={{ position: 'relative' }}>
                    <div
                        onClick={() => setShowDropdown(!showDropdown)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            backgroundColor: '#D9D9D9',
                            color: 'var(--color-primary)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontWeight: 'bold',
                            fontSize: '1.2rem'
                        }}>
                            {user && user.name ? user.name.charAt(0).toUpperCase() : 'A'}
                        </div>
                    </div>

                    {showDropdown && (
                        <div style={{
                            position: 'absolute',
                            right: 0,
                            top: '110%',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            minWidth: '180px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                            color: 'var(--color-primary)'
                        }}>
                            <Link to={userType === 'admin' ? "/admin-profile" : "/profile"} style={{ display: 'block', padding: '0.8rem 1.2rem', borderBottom: '1px solid #eee' }}>My Profile</Link>
                            <Link to="/create-event" style={{ display: 'block', padding: '0.8rem 1.2rem', borderBottom: '1px solid #eee' }}>Create Events</Link>
                            <button
                                onClick={handleLogout}
                                style={{
                                    width: '100%',
                                    textAlign: 'left',
                                    padding: '0.8rem 1.2rem',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    fontFamily: 'inherit'
                                }}
                            >
                                Log Out
                            </button>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
