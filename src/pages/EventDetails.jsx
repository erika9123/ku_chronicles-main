import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Edit2, MapPin, Calendar, Clock, Users } from 'lucide-react';

export default function EventDetails() {
    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar isLoggedIn={true} />

            <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem', flex: 1 }}>
                {/* Banner */}
                <div style={{
                    width: '100%',
                    height: '450px',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    marginBottom: '3rem',
                    position: 'relative'
                }}>
                    <img
                        src="https://images.unsplash.com/photo-1514525253361-bee87184919a?auto=format&fit=crop&w=1200"
                        alt="Event Banner"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>

                <div style={{ position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                        <h1 style={{ fontSize: '4.5rem', fontWeight: 'bold' }}>ITMeet2025- Acoustic Night</h1>
                        <button style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            padding: '0.5rem'
                        }}>
                            <Edit2 size={32} />
                        </button>
                    </div>

                    <div style={{
                        display: 'inline-block',
                        padding: '0.6rem 1.5rem',
                        borderRadius: '30px',
                        border: '1px solid white',
                        fontSize: '1.2rem',
                        marginBottom: '3rem'
                    }}>
                        50 Registrations, 100 Interested
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <Calendar size={28} />
                                <div>
                                    <p style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>Monday</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <Clock size={28} />
                                <div>
                                    <p style={{ fontSize: '1.4rem' }}>after 6:00 PM</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <MapPin size={28} />
                                <div>
                                    <p style={{ fontSize: '1.4rem' }}>Fountain, Kathmandu University</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Event Description</h3>
                            <div style={{ fontSize: '1.2rem', opacity: 0.8, lineHeight: '1.8' }}>
                                <p style={{ marginBottom: '1rem' }}>
                                    Join us for an unforgettable evening of acoustic music at the heart of KU!
                                    Experience the magic of live performances under the stars at the Fountain area.
                                </p>
                                <p>
                                    ajhsdgwd basjhdbgiywb hzxgcukshbdclosjkd. This event is open to all KU students and faculty.
                                    Don't miss out on the best night of IT Meet 2025!
                                </p>
                            </div>

                            <div style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem' }}>
                                <button className="btn btn-white" style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}>Register Now</button>
                                <button className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 3rem', border: '1px solid white' }}>Interested</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
