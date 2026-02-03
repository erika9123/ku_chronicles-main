import Navbar from '../components/Navbar';

export default function AdminProfile() {
    return (
        <div style={{ backgroundColor: 'var(--color-primary)', minHeight: '100vh' }}>
            <Navbar isLoggedIn={true} userType="admin" />

            <main className="container" style={{ paddingTop: '5rem' }}>
                <div style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start' }}>
                    <div style={{
                        minWidth: '220px',
                        height: '220px',
                        borderRadius: '50%',
                        backgroundColor: '#D9D9D9',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '8rem',
                        color: 'var(--color-primary)',
                        fontWeight: 'bold'
                    }}>
                        A
                    </div>

                    <div style={{ flex: 1 }}>
                        <h1 style={{ fontSize: '5rem', marginBottom: '3rem' }}>Admin A</h1>

                        <div style={{ marginBottom: '2.5rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', fontWeight: '500' }}>Faculty:</h3>
                            <p style={{ fontSize: '1.4rem', opacity: 0.9 }}>Faculty Name</p>
                        </div>

                        <div style={{ marginBottom: '3rem' }}>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '500' }}>About Yourself</h3>
                            <p style={{ fontSize: '1.2rem', opacity: 0.8, lineHeight: '1.8', maxWidth: '900px' }}>
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
                                standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to
                                make a type specimen book.
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <button className="btn btn-white" style={{ fontSize: '1.4rem', padding: '1rem 2.5rem', borderRadius: '15px' }}>
                                Monitor Events
                            </button>
                            <button className="btn btn-white" style={{ fontSize: '1.4rem', padding: '1rem 2.5rem', borderRadius: '15px' }}>
                                Monitor Organizer
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
