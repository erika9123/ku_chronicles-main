import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Check, X, User, BookOpen, MessageSquare } from 'lucide-react';
import { api } from '../services/api';

export default function OrganizerRequests() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            const data = await api.getOrganizerRequests();
            setRequests(data);
            setLoading(false);
        };
        fetchRequests();
    }, []);

    const handleApprove = (id) => {
        alert("User promoted to Organiser!");
        setRequests(requests.filter(req => req.id !== id));
    };

    const handleReject = (id) => {
        alert("Request Rejected.");
        setRequests(requests.filter(req => req.id !== id));
    };

    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} userType="admin" />

            <main className="container" style={{ paddingTop: '3rem' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '3rem', fontWeight: 'bold' }}>Organiser Requests</h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                    gap: '2.5rem',
                    paddingBottom: '4rem',
                    minHeight: '400px'
                }}>
                    {loading ? (
                        <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6, textAlign: 'center', paddingTop: '5rem' }}>Loading requests...</p>
                    ) : requests.map((request) => (
                        <div key={request.id} style={{
                            backgroundColor: '#2D1A19',
                            borderRadius: '12px',
                            border: '1px solid #3d2524',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <div style={{ padding: '2rem', flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{
                                        width: '60px', height: '60px', borderRadius: '50%',
                                        backgroundColor: '#D9D9D9', color: '#4a2c2a',
                                        display: 'flex', justifyContent: 'center', alignItems: 'center',
                                        fontSize: '1.5rem', fontWeight: 'bold'
                                    }}>
                                        {request.name[0]}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.4rem', color: 'white' }}>{request.name}</h3>
                                        <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>{request.email}</p>
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', opacity: 0.8 }}>
                                        <BookOpen size={18} /> <span style={{ fontWeight: 'bold' }}>Department:</span>
                                    </div>
                                    <p>{request.department}</p>
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', opacity: 0.8 }}>
                                        <MessageSquare size={18} /> <span style={{ fontWeight: 'bold' }}>Reason:</span>
                                    </div>
                                    <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>{request.reason}</p>
                                </div>
                            </div>

                            <div style={{
                                padding: '1.2rem',
                                backgroundColor: 'rgba(0,0,0,0.2)',
                                display: 'flex',
                                gap: '1rem'
                            }}>
                                <button
                                    onClick={() => handleApprove(request.id)}
                                    style={{
                                        flex: 1, backgroundColor: '#00E676', color: '#1a1a1a',
                                        border: 'none', padding: '0.8rem', borderRadius: '8px',
                                        cursor: 'pointer', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', gap: '0.5rem', fontWeight: 'bold'
                                    }}
                                >
                                    <Check size={20} /> Approve
                                </button>
                                <button
                                    onClick={() => handleReject(request.id)}
                                    style={{
                                        flex: 1, backgroundColor: '#FF1744', color: 'white',
                                        border: 'none', padding: '0.8rem', borderRadius: '8px',
                                        cursor: 'pointer', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', gap: '0.5rem', fontWeight: 'bold'
                                    }}
                                >
                                    <X size={20} /> Reject
                                </button>
                            </div>
                        </div>
                    ))}

                    {requests.length === 0 && (
                        <p style={{ gridColumn: '1 / -1', fontSize: '1.5rem', opacity: 0.6, textAlign: 'center', paddingTop: '5rem' }}>
                            No pending organiser requests.
                        </p>
                    )}
                </div>
            </main>
        </div>
    );
}
