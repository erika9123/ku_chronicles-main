import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import Footer from '../components/Footer';
import { api } from '../services/api';

export default function EventsThisWeek() {
    const [weekEvents, setWeekEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getWeekEvents();
            setWeekEvents(data);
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
                        This Week's Schedule
                    </h1>
                    <p style={{ fontSize: '1.4rem', maxWidth: '800px', opacity: 0.9 }}>
                        Plan your week ahead by exploring the exciting events and activities scheduled throughout the Kabul University campus.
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
                            weekEvents.map((event, index) => (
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
