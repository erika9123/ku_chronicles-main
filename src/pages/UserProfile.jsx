import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { api } from '../services/api';

export default function UserProfile() {
    const [registeredEvents, setRegisteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getEvents();
            // Mocking "registered" by taking a slice
            setRegisteredEvents(data.slice(0, 2));
            setLoading(false);
        };
        fetchEvents();
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} />

            <main className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <div style={{ display: 'flex', gap: '4rem', marginBottom: '5rem', alignItems: 'flex-start' }}>
                    {/* Avatar Circle */}
                    <div style={{
                        minWidth: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        backgroundColor: '#D9D9D9',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '6rem',
                        color: 'var(--color-primary)',
                        fontWeight: 'bold'
                    }}>
                        P
                    </div>

                    <div style={{ flex: 1 }}>
                        <h1 style={{ fontSize: '4rem', marginBottom: '2rem' }}>Profile Name</h1>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Faculty:</h3>
                            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Computer Science & Engineering</p>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: 'bold' }}>Personal Details</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <p style={{ fontSize: '1.1rem' }}><span style={{ fontWeight: 'bold' }}>Phone no:</span> +977 9812345678</p>
                                <p style={{ fontSize: '1.1rem' }}><span style={{ fontWeight: 'bold' }}>Email:</span> profile.name@student.ku.edu.np</p>
                                <p style={{ fontSize: '1.1rem' }}><span style={{ fontWeight: 'bold' }}>Address:</span> Dhulikhel, Kavre</p>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>About Yourself</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, lineHeight: '1.6', maxWidth: '800px' }}>
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
                                standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to
                                make a type specimen book.
                            </p>
                        </div>
                    </div>
                </div>

                <section>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2.5rem', fontWeight: '500' }}>Upcoming Events</h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                        gap: '2.5rem'
                    }}>
                        {loading ? (
                            <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6 }}>Loading events...</p>
                        ) : registeredEvents.map((event, index) => (
                            <EventCard key={index} {...event} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
