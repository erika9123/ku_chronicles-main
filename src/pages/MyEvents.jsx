import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { api } from '../services/api';

export default function MyEvents() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getEvents();
            // Filter or just take all for mock purposes
            setEvents(data);
            setLoading(false);
        };
        fetchEvents();
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} />

            <main className="container" style={{ paddingTop: '3rem' }}>
                <h1 style={{ fontSize: '4rem', marginBottom: '3rem' }}>My Events</h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '2.5rem'
                }}>
                    {loading ? (
                        <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6 }}>Loading your events...</p>
                    ) : events.map((event, index) => (
                        <div key={index} style={{ position: 'relative' }}>
                            {event.status && (
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    left: '1rem',
                                    backgroundColor: 'white',
                                    color: 'var(--color-primary)',
                                    padding: '0.3rem 0.8rem',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold',
                                    zIndex: 10
                                }}>
                                    {event.status}
                                </div>
                            )}
                            <EventCard {...event} userRole="organiser" />
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
