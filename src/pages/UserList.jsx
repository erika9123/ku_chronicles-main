import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { User, Mail, Shield, UserCheck } from 'lucide-react';
import { api } from '../services/api';

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await api.getUsers();
                setUsers(data);
            } catch (error) {
                console.error("Failed to fetch users:", error);
                // Optionally handle error state
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} userType="admin" />

            <main className="container" style={{ paddingTop: '3rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '2.5rem', fontWeight: 'bold' }}>Monitor Users</h1>

                <div style={{
                    backgroundColor: '#2D1A19',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid #3d2524'
                }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#3d2524', textAlign: 'left' }}>
                                <th style={{ padding: '1.5rem' }}>User</th>
                                <th style={{ padding: '1.5rem' }}>Role</th>
                                <th style={{ padding: '1.5rem' }}>Faculty</th>
                                <th style={{ padding: '1.5rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>Loading users...</td>
                                </tr>
                            ) : users.map((user) => (
                                <tr key={user.id} style={{ borderBottom: '1px solid #3d2524' }}>
                                    <td style={{ padding: '1.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{
                                                width: '40px', height: '40px', borderRadius: '50%',
                                                backgroundColor: '#D9D9D9', color: '#4a2c2a',
                                                display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold'
                                            }}>
                                                {user.name[0]}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                                                <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem' }}>
                                        <span style={{
                                            padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem',
                                            backgroundColor: user.role === 'Admin' ? '#8b5a56' : '#4a2c2a',
                                            border: '1px solid #8b5a56'
                                        }}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.5rem', opacity: 0.9 }}>{user.faculty}</td>
                                    <td style={{ padding: '1.5rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <Link to="/admin-user" style={{
                                                color: '#8b5a56', fontWeight: 'bold', fontSize: '0.9rem',
                                                textDecoration: 'underline'
                                            }}>
                                                View Details
                                            </Link>
                                            {user.role === 'Student' && (
                                                <button
                                                    onClick={() => alert(`${user.name} has been promoted to Organiser!`)}
                                                    style={{
                                                        backgroundColor: '#8b5a56',
                                                        color: 'white',
                                                        border: 'none',
                                                        padding: '0.4rem 0.8rem',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.85rem'
                                                    }}
                                                >
                                                    Make Organiser
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
