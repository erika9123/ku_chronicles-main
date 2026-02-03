import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { UserMinus } from 'lucide-react';
import { api } from '../services/api';

export default function OrganizerList() {
    const [organizers, setOrganizers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrganizers = async () => {
            const data = await api.getOrganizers();
            setOrganizers(data);
            setLoading(false);
        };
        fetchOrganizers();
    }, []);

    const handleRemoveAccess = (id, name) => {
        if (window.confirm(`Are you sure you want to remove organiser access for ${name}?`)) {
            alert(`${name} has been reverted to a Student.`);
            setOrganizers(organizers.filter(org => org.id !== id));
        }
    };

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} userType="admin" />

            <main className="container" style={{ paddingTop: '3rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Monitor Organisers</h1>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', fontSize: '1.2rem' }}>
                    View and manage all active event organisers on the platform.
                </p>

                <div style={{
                    backgroundColor: '#2D1A19',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid #3d2524'
                }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#3d2524', textAlign: 'left' }}>
                                <th style={{ padding: '1.5rem' }}>Organiser</th>
                                <th style={{ padding: '1.5rem' }}>Faculty</th>
                                <th style={{ padding: '1.5rem' }}>Events Created</th>
                                <th style={{ padding: '1.5rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4" style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>Loading organisers...</td>
                                </tr>
                            ) : organizers.map((org) => (
                                <tr key={org.id} style={{ borderBottom: '1px solid #3d2524' }}>
                                    <td style={{ padding: '1.5rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{
                                                width: '40px', height: '40px', borderRadius: '50%',
                                                backgroundColor: '#D9D9D9', color: '#4a2c2a',
                                                display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold'
                                            }}>
                                                {org.name[0]}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 'bold' }}>{org.name}</div>
                                                <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>{org.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.5rem', opacity: 0.9 }}>{org.faculty}</td>
                                    <td style={{ padding: '1.5rem' }}>
                                        <Link to="/admin-user" style={{ color: 'white', textDecoration: 'underline' }}>
                                            {org.eventsCount} Events
                                        </Link>
                                    </td>
                                    <td style={{ padding: '1.5rem' }}>
                                        <button
                                            onClick={() => handleRemoveAccess(org.id, org.name)}
                                            style={{
                                                backgroundColor: '#FF1744',
                                                color: 'white',
                                                border: 'none',
                                                padding: '0.6rem 1rem',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            <UserMinus size={18} /> Remove Access
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {organizers.length === 0 && (
                        <div style={{ padding: '4rem', textAlign: 'center', opacity: 0.6 }}>
                            No active organisers found.
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
