import Navbar from '../components/Navbar';

export default function EditEvent() {
    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} />

            <main className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
                <div style={{
                    backgroundColor: '#D9D9D9',
                    borderRadius: '40px',
                    padding: '4rem',
                    color: 'var(--color-primary)'
                }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Edit Event</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>Update your event details below.</p>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Name</label>
                            <input type="text" className="input-field" defaultValue="ITMeet2025- Acoustic Night" style={{ marginBottom: 0 }} />
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Date</label>
                                <input type="text" className="input-field" defaultValue="08/12/2025" style={{ marginBottom: 0 }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Time</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input type="text" className="input-field" defaultValue="06:00" style={{ marginBottom: 0, flex: 1 }} />
                                    <div className="input-field" style={{ marginBottom: 0, width: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>PM</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Location</label>
                            <input type="text" className="input-field" defaultValue="Fountain, KU" style={{ marginBottom: 0 }} />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Description</label>
                            <textarea className="input-field" style={{ marginBottom: 0, height: '100px', resize: 'none' }}>
                                Join us for an unforgettable evening of acoustic music at the heart of KU!
                            </textarea>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '1rem' }}>
                            <button className="btn" style={{ padding: '0.8rem 3rem', fontSize: '1.4rem', backgroundColor: '#999', borderRadius: '12px', color: 'white' }}>
                                Cancel
                            </button>
                            <button className="btn btn-primary" style={{ padding: '0.8rem 3rem', fontSize: '1.8rem', backgroundColor: '#5D3A3A', borderRadius: '12px' }}>
                                Update
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
