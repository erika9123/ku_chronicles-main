import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { api } from '../services/api';

export default function OrganizerRequestForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        reason: '',
        experience: '',
        department: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await api.submitOrganizerRequest(formData);
        if (success) {
            alert('Your request to become an organiser has been sent to the admin for approval.');
            navigate('/');
        } else {
            alert('Something went wrong. Please try again.');
        }
    };

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} />

            <main className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
                <div style={{
                    backgroundColor: '#D9D9D9',
                    borderRadius: '40px',
                    padding: '4rem',
                    color: 'var(--color-primary)',
                    maxWidth: '800px',
                    margin: '0 auto'
                }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Become an Organiser</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
                        Join the KU Chronicles team as an organiser to create and manage campus events.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Your Department/Faculty</label>
                            <input
                                type="text"
                                className="input-field"
                                required
                                value={formData.department}
                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                style={{ marginBottom: 0 }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Why do you want to become an organiser?</label>
                            <textarea
                                className="input-field"
                                required
                                value={formData.reason}
                                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                style={{ marginBottom: 0, height: '120px', resize: 'none' }}
                                placeholder="Tell us about your motivation..."
                            ></textarea>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Previous Experience (Optional)</label>
                            <textarea
                                className="input-field"
                                value={formData.experience}
                                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                style={{ marginBottom: 0, height: '100px', resize: 'none' }}
                                placeholder="Have you organised events before?"
                            ></textarea>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                            <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 3rem', fontSize: '1.5rem', backgroundColor: '#5D3A3A', borderRadius: '12px' }}>
                                Submit Request
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
