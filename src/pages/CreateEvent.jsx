import Navbar from '../components/Navbar';

export default function CreateEvent() {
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
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Hello, organisers! Welcome to the event maker!</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>Enter your event details below and submit it for approval.</p>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Name</label>
                            <input type="text" className="input-field" style={{ marginBottom: 0 }} />
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Date</label>
                                <input type="text" className="input-field" placeholder="DD/MM/YYYY" style={{ marginBottom: 0 }} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Time</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input type="text" className="input-field" placeholder="00:00" style={{ marginBottom: 0, flex: 1 }} />
                                    <div className="input-field" style={{ marginBottom: 0, width: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AM</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Location</label>
                            <input type="text" className="input-field" style={{ marginBottom: 0 }} />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Description</label>
                            <textarea className="input-field" style={{ marginBottom: 0, height: '100px', resize: 'none' }}></textarea>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Attach Images <span style={{ color: 'red', fontSize: '0.8rem' }}>Max 5MB per image</span></label>
                            <div className="input-field" style={{ marginBottom: 0, width: '200px', cursor: 'pointer', textAlign: 'center' }}>
                                Select Files...
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                            <button className="btn btn-primary" style={{ padding: '0.8rem 3rem', fontSize: '1.8rem', backgroundColor: '#5D3A3A', borderRadius: '12px' }}>
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
