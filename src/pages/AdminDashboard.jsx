import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { api } from '../services/api';

export default function AdminDashboard() {
    const [recentEvents, setRecentEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getEvents();
            setRecentEvents(data);
            setLoading(false);
        };
        fetchEvents();
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} userType="admin" />

            <main className="container" style={{ paddingTop: '3rem' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '3rem'
                }}>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: 0 }}>Recently Approved</h1>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/admin-organizer-list" style={{
                            backgroundColor: '#8b5a56',
                            color: 'white',
                            padding: '0.8rem 1.5rem',
                            borderRadius: '30px',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                        }}>
                            Monitor Organisers
                        </Link>
                        <Link to="/admin-requests" style={{
                            backgroundColor: '#FF1744',
                            color: 'white',
                            padding: '0.8rem 1.5rem',
                            borderRadius: '30px',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                        }}>
                            <span style={{
                                backgroundColor: 'white',
                                color: '#FF1744',
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9rem'
                            }}>2</span>
                            Organiser Requests
                        </Link>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '2.5rem',
                    paddingBottom: '4rem',
                    minHeight: '400px'
                }}>
                    {loading ? (
                        <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6 }}>Loading recently approved events...</p>
                    ) : (
                        recentEvents.map((event, index) => (
                            <EventCard key={index} {...event} userRole="admin" />
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}
