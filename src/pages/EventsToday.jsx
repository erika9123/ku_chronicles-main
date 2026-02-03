import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import { api } from '../services/api';

export default function EventsToday() {
    const [todayEvents, setTodayEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getTodayEvents();
            setTodayEvents(data);
            setLoading(false);
        };
        fetchEvents();
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar isLoggedIn={false} />

            <main className="container" style={{ paddingTop: '4rem', flex: 1 }}>
                <section style={{ marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>
                        Happening Today
                    </h1>
                    <p style={{ fontSize: '1.4rem', maxWidth: '800px', opacity: 0.9 }}>
                        Don't miss out on these events happening on campus today. Join your peers and make the most of your day!
                    </p>
                </section>

                <section>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                        gap: '2.5rem',
                        paddingBottom: '4rem',
                        minHeight: '400px'
                    }}>
                        {loading ? (
                            <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6 }}>Loading events...</p>
                        ) : (
                            todayEvents.map((event, index) => (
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
