import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { MoreVertical, Layers, Heart, PlusCircle } from 'lucide-react';
import { api } from '../services/api';

export default function AdminUserView() {
    const [showMenu, setShowMenu] = useState(false);
    const [view, setView] = useState('created'); // Toggle between 'created' or 'interested'
    const [createdEvents, setCreatedEvents] = useState([]);
    const [interestedEvents, setInterestedEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await api.getEvents();
            // Mocking different lists
            setCreatedEvents(data.slice(0, 1));
            setInterestedEvents(data.slice(1, 4));
            setLoading(false);
        };
        fetchEvents();
    }, []);

    const eventsToShow = view === 'created' ? createdEvents : interestedEvents;

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} userType="admin" />

            <main className="container" style={{ paddingTop: '5rem', paddingBottom: '4rem' }}>
                <div style={{ display: 'flex', gap: '4rem', marginBottom: '5rem', alignItems: 'flex-start', position: 'relative' }}>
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
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>Profile Name</h1>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <button
                                    onClick={() => setView('created')}
                                    style={{
                                        backgroundColor: view === 'created' ? 'white' : 'transparent',
                                        color: view === 'created' ? 'var(--color-primary)' : 'white',
                                        border: '1px solid white', padding: '0.5rem 1.5rem', borderRadius: '20px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: '0.5rem'
                                    }}>
                                    <PlusCircle size={18} /> Created
                                </button>
                                <button
                                    onClick={() => setView('interested')}
                                    style={{
                                        backgroundColor: view === 'interested' ? 'white' : 'transparent',
                                        color: view === 'interested' ? 'var(--color-primary)' : 'white',
                                        border: '1px solid white', padding: '0.5rem 1.5rem', borderRadius: '20px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: '0.5rem'
                                    }}>
                                    <Heart size={18} /> Interested
                                </button>
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Faculty:</h3>
                            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Computer Science & Engineering</p>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: 'bold' }}>Personal Details</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <p style={{ fontSize: '1.1rem' }}><span style={{ fontWeight: 'bold' }}>Phone no:</span> +977 9812345678</p>
                                <p style={{ fontSize: '1.1rem' }}><span style={{ fontWeight: 'bold' }}>Email:</span> profile.name@student.ku.edu.np</p>
                            </div>
                        </div>
                    </div>

                    {/* Admin Actions Menu */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem' }}
                        >
                            <MoreVertical size={40} />
                        </button>
                        {showMenu && (
                            <div style={{
                                position: 'absolute',
                                right: 0,
                                top: '100%',
                                backgroundColor: '#D9D9D9',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                minWidth: '150px',
                                zIndex: 50
                            }}>
                                <button style={{ width: '100%', padding: '1rem', border: 'none', background: 'none', cursor: 'pointer', color: 'black', borderBottom: '1px solid #ccc', fontSize: '1.2rem' }}>Unban</button>
                                <button style={{ width: '100%', padding: '1rem', border: 'none', background: 'none', cursor: 'pointer', color: 'black', fontSize: '1.2rem' }}>Delete</button>
                            </div>
                        )}
                    </div>
                </div>

                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '500' }}>
                            {view === 'created' ? "Events Created by this User" : "Events User is Interested In"}
                        </h2>
                        {view === 'created' && (
                            <Link to="/admin" style={{ color: 'white', opacity: 0.7, textDecoration: 'underline' }}>
                                See All Created Events
                            </Link>
                        )}
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                        gap: '2.5rem'
                    }}>
                        {loading ? (
                            <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6 }}>Loading events...</p>
                        ) : (
                            eventsToShow.map((event, index) => (
                                <EventCard key={index} {...event} />
                            ))
                        )}
                        {!loading && eventsToShow.length === 0 && (
                            <p style={{ gridColumn: '1 / -1', opacity: 0.6, fontSize: '1.2rem' }}>No events found in this category.</p>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
