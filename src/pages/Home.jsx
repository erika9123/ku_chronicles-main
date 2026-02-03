import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import { api } from '../services/api';

export default function Home() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getEvents();
            setEvents(data);
            setLoading(false);
        };
        fetchEvents();
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <main className="container" style={{ paddingTop: '4rem', flex: 1 }}>
                <section style={{ marginBottom: '5rem' }}>
                    <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>
                        Let’s find your next event !
                    </h1>
                    <p style={{ fontSize: '1.4rem', maxWidth: '800px', opacity: 0.9 }}>
                        If you have been looking for events to attend in KU, <span style={{ fontWeight: 'bold' }}>KUChronicles</span> is just
                        what you need. Explore the campus life with us!
                    </p>
                </section>

                <section>
                    <h2 style={{ fontSize: '2rem', marginBottom: '2rem', fontWeight: '500' }}>Upcoming Events</h2>
                    <div style={{
                        display: 'flex',
                        gap: '2.5rem',
                        overflowX: 'auto',
                        paddingBottom: '2rem',
                        scrollbarWidth: 'none',
                        minHeight: '400px'
                    }}>
                        {loading ? (
                            <p style={{ fontSize: '1.5rem', opacity: 0.6 }}>Loading events...</p>
                        ) : (
                            events.map((event, index) => (
                                <EventCard key={index} {...event} />
                            ))
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
