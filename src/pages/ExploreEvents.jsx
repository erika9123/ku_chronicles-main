import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { Search } from 'lucide-react';
import Footer from '../components/Footer';
import { api } from '../services/api';

export default function ExploreEvents() {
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
                <section style={{ marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>
                        Let’s find your next event !
                    </h1>
                    <p style={{ fontSize: '1.4rem', maxWidth: '800px', opacity: 0.9, marginBottom: '2.5rem' }}>
                        If you have been looking for events to attend in KU, <span style={{ fontWeight: 'bold' }}>KUChronicles</span> is just
                        what you need. Explore the campus life with us!
                    </p>

                    <div style={{ position: 'relative', maxWidth: '600px' }}>
                        <input
                            type="text"
                            placeholder="Search for events, departments..."
                            style={{
                                width: '100%',
                                padding: '1rem 1.5rem',
                                paddingRight: '3.5rem',
                                borderRadius: '30px',

                                fontSize: '1.1rem',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                color: 'white',
                                outline: 'none',
                                border: '1px solid rgba(255, 255, 255, 0.2)'
                            }}
                        />
                        <Search
                            style={{ position: 'absolute', right: '1.2rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.6 }}
                            size={24}
                        />
                    </div>
                </section>

                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2rem', fontWeight: '500' }}>Upcoming Events</h2>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <span style={{ cursor: 'pointer', borderBottom: '2px solid white', paddingBottom: '2px' }}>All</span>
                            <span style={{ cursor: 'pointer', opacity: 0.6 }}>Workshops</span>
                            <span style={{ cursor: 'pointer', opacity: 0.6 }}>Cultural</span>
                            <span style={{ cursor: 'pointer', opacity: 0.6 }}>Tech</span>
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
                            <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6 }}>Loading events...</p>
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
