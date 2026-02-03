import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreVertical, AlertTriangle, Trash2, X } from 'lucide-react';

export default function EventCard({ title, date, department, image, userRole = "student", onClick }) {
    const [showDropdown, setShowDropdown] = useState(false);
    const [showReportModal, setShowReportModal] = useState(false);
    const [reportText, setReportText] = useState("");
    const navigate = useNavigate();

    const handleReportSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you. Your report for "${title}" has been submitted.`);
        setShowReportModal(false);
        setReportText("");
        setShowDropdown(false);
    };

    const handleCardClick = () => {
        if (onClick) {
            onClick();
        } else {
            navigate('/event-details');
        }
    };

    return (
        <div
            className="card"
            style={{
                backgroundColor: '#2D1A19',
                minWidth: '350px',
                borderRadius: '8px',
                border: '1px solid #3d2524',
                position: 'relative',
                transition: 'transform 0.2s',
                overflow: 'hidden'
            }}
        >
            {/* Header Menu Trigger */}
            <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                zIndex: 20
            }}>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowDropdown(!showDropdown);
                    }}
                    style={{
                        background: 'rgba(0,0,0,0.5)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    <MoreVertical size={18} />
                </button>

                {showDropdown && (
                    <div style={{
                        position: 'absolute',
                        top: '40px',
                        right: 0,
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        width: '160px',
                        overflow: 'hidden'
                    }}>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowReportModal(true);
                                setShowDropdown(false);
                            }}
                            style={{
                                width: '100%',
                                padding: '10px 15px',
                                border: 'none',
                                background: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                cursor: 'pointer',
                                color: '#4a2c2a',
                                textAlign: 'left',
                                fontSize: '0.9rem'
                            }}
                        >
                            <AlertTriangle size={16} /> Report
                        </button>

                        {(userRole === 'admin' || userRole === 'organiser') && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (window.confirm("Are you sure you want to delete this event?")) {
                                        alert("Event Deleted.");
                                    }
                                    setShowDropdown(false);
                                }}
                                style={{
                                    width: '100%',
                                    padding: '10px 15px',
                                    border: 'none',
                                    background: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px', upperCase: true,
                                    cursor: 'pointer',
                                    color: '#FF1744',
                                    textAlign: 'left',
                                    fontSize: '0.9rem',
                                    borderTop: '1px solid #eee'
                                }}
                            >
                                <Trash2 size={16} /> Delete
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Clickable Content area */}
            <div onClick={handleCardClick} style={{ cursor: 'pointer' }}>
                <div style={{ height: '220px', overflow: 'hidden' }}>
                    <img
                        src={image || "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800"}
                        alt={title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>
                <div style={{ padding: '1.5rem', color: 'white' }}>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{title}</h3>
                    <p style={{ margin: '0.2rem 0', opacity: 0.9 }}>
                        Event Date <span style={{ fontWeight: '600' }}>{date}</span>
                    </p>
                    <p style={{ margin: '0.2rem 0', opacity: 0.9 }}>
                        Department <span style={{ fontWeight: '600' }}>{department}</span>
                    </p>
                </div>
            </div>

            {/* Report Modal */}
            {showReportModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000,
                    padding: '20px'
                }}>
                    <div style={{
                        backgroundColor: '#D9D9D9',
                        width: '100%',
                        maxWidth: '500px',
                        padding: '2.5rem',
                        borderRadius: '20px',
                        color: '#4a2c2a',
                        position: 'relative'
                    }}>
                        <button
                            onClick={() => setShowReportModal(false)}
                            style={{ position: 'absolute', top: '20px', right: '20px', border: 'none', background: 'none', cursor: 'pointer', color: '#4a2c2a' }}
                        >
                            <X size={24} />
                        </button>

                        <h2 style={{ marginBottom: '1rem', fontSize: '1.8rem' }}>Report Event</h2>
                        <p style={{ marginBottom: '2rem', opacity: 0.8 }}>Please provide details about why you are reporting this event.</p>

                        <form onSubmit={handleReportSubmit}>
                            <textarea
                                required
                                value={reportText}
                                onChange={(e) => setReportText(e.target.value)}
                                placeholder="Write your concern here..."
                                style={{
                                    width: '100%',
                                    height: '150px',
                                    borderRadius: '12px',
                                    padding: '1rem',
                                    border: '1px solid #ccc',
                                    marginBottom: '1.5rem',
                                    fontSize: '1rem',
                                    fontFamily: 'inherit',
                                    resize: 'none'
                                }}
                            ></textarea>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1, backgroundColor: '#4a2c2a' }}>
                                    Submit Report
                                </button>
                                <button type="button" onClick={() => setShowReportModal(false)} className="btn btn-white" style={{ flex: 1, border: '1px solid #4a2c2a' }}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
