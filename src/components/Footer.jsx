import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{
            backgroundColor: '#2D1A19',
            color: 'white',
            padding: '4rem 0 2rem 0',
            borderTop: '1px solid #3d2524',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    {/* Brand Section */}
                    <div>
                        <h2 className="font-serif" style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
                            KU Chronicles.
                        </h2>
                        <p style={{ opacity: 0.8, lineHeight: '1.6', marginBottom: '1.5rem' }}>
                            Providing a platform for Kabul University students and faculty to share, discover, and organize events that shape campus life.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" style={{ backgroundColor: '#4a2c2a', padding: '0.6rem', borderRadius: '50%', display: 'flex' }}><Facebook size={20} /></a>
                            <a href="#" style={{ backgroundColor: '#4a2c2a', padding: '0.6rem', borderRadius: '50%', display: 'flex' }}><Instagram size={20} /></a>
                            <a href="#" style={{ backgroundColor: '#4a2c2a', padding: '0.6rem', borderRadius: '50%', display: 'flex' }}><Twitter size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Quick Links</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li><Link to="/" style={{ opacity: 0.8, transition: 'opacity 0.2s' }}>Home</Link></li>
                            <li><Link to="/explore" style={{ opacity: 0.8 }}>Explore Events</Link></li>
                            <li><Link to="/login" style={{ opacity: 0.8 }}>SignIn / Register</Link></li>
                            <li><Link to="/become-organiser" style={{ opacity: 0.8 }}>Become an Organiser</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Contact Us</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: 0.8 }}>
                                <MapPin size={20} color="#8b5a56" />
                                <span>Dhulikhel, Kavre, Nepal</span>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: 0.8 }}>
                                <Phone size={20} color="#8b5a56" />
                                <span>+977-11-415100</span>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', opacity: 0.8 }}>
                                <Mail size={20} color="#8b5a56" />
                                <span>info@ku.edu.np</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    opacity: 0.6,
                    fontSize: '0.9rem'
                }}>
                    &copy; {new Date().getFullYear()} KU Chronicles. All Rights Reserved. Designed for Kathmandu University.
                </div>
            </div>
        </footer>
    );
}
