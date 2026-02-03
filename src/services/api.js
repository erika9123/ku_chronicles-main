// Mock Data for fallback
const MOCK_DATA = {
    events: [
        { id: 1, title: "It meet 2025- Acoustic night", date: "Dec 8, 2025", department: "DoCSE", image: "https://images.unsplash.com/photo-1514525253361-bee87184919a?auto=format&fit=crop&w=800" },
        { id: 2, title: "Python Workshop", date: "Nov 25, 2025", department: "KUOSC", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800" },
        { id: 3, title: "KU Job Fair", date: "Dec 25, 2025", department: "Career Cell", image: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?auto=format&fit=crop&w=800" },
        { id: 4, title: "AB Exhibition", date: "Nov 25, 2025", department: "Fine Arts", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800" },
        { id: 5, title: "TEDxKU 2025", date: "Nov 25, 2025", department: "Management", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800" },
        { id: 6, title: "Music XYZ", date: "Nov 25, 2025", department: "Music", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800" }
    ],
    todayEvents: [
        { id: 7, title: "Tech Innovation Talk", date: "Today, 4:00 PM", department: "DoCSE", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800" },
        { id: 8, title: "Open Mic Night", date: "Today, 6:00 PM", department: "Music", image: "https://images.unsplash.com/photo-1514525253361-bee87184919a?auto=format&fit=crop&w=800" }
    ],
    weekEvents: [
        { id: 9, title: "Future of AI Seminar", date: "Jan 28, 2026", department: "DoCSE", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800" },
        { id: 10, title: "Basketball Tournament", date: "Jan 30, 2026", department: "Sports", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800" },
        { id: 11, title: "Career Fair 2026", date: "Feb 1, 2026", department: "Placement Cell", image: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?auto=format&fit=crop&w=800" },
        { id: 12, title: "Annual Drama Contest", date: "Feb 2, 2026", department: "Arts", image: "https://images.unsplash.com/photo-1503095396549-8078f92b8b91?auto=format&fit=crop&w=800" }
    ],
    users: [
        { id: 1, name: "Safalta Baidar", email: "safalta@student.ku.edu.np", role: "Student", faculty: "DoCSE" },
        { id: 2, name: "Prashant Thapa", email: "prashant@student.ku.edu.np", role: "Organizer", faculty: "DoME" },
        { id: 3, name: "Sita Kumari", email: "sita@student.ku.edu.np", role: "Student", faculty: "DoECE" },
        { id: 4, name: "Admin User", email: "admin@ku.edu.np", role: "Admin", faculty: "Administration" }
    ],
    organizers: [
        { id: 1, name: "Prashant Thapa", email: "prashant@student.ku.edu.np", faculty: "DoME", eventsCount: 5 },
        { id: 2, name: "Binod Katwal", email: "binod@student.ku.edu.np", faculty: "DoCSE", eventsCount: 3 },
        { id: 3, name: "Erika Shrestha", email: "erika@student.ku.edu.np", faculty: "Fine Arts", eventsCount: 2 }
    ],
    organizerRequests: [
        { id: 1, name: "Binod Katwal", email: "binod@student.ku.edu.np", department: "DoCSE", reason: "I want to organise tech workshops and hackathons.", experience: "Previously volunteered in IT Meet 2024." },
        { id: 2, name: "Erika Shrestha", email: "erika@student.ku.edu.np", department: "Fine Arts", reason: "To promote local art and culture.", experience: "Art club member for 2 years." }
    ]
};

const API_BASE_URL = 'http://localhost:5000/api'; // Mock or future backend URL

const apiRequest = async (endpoint, fallbackData) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.warn(`API call to ${endpoint} failed. Using preloaded data.`, error);
        return fallbackData;
    }
};

export const api = {
    getEvents: () => apiRequest('/events', MOCK_DATA.events),
    getTodayEvents: () => apiRequest('/events/today', MOCK_DATA.todayEvents),
    getWeekEvents: () => apiRequest('/events/week', MOCK_DATA.weekEvents),
    getUsers: () => apiRequest('/users', MOCK_DATA.users),
    getOrganizers: () => apiRequest('/organizers', MOCK_DATA.organizers),
    getOrganizerRequests: () => apiRequest('/organizer-requests', MOCK_DATA.organizerRequests),

    // Post methods (simulated for now)
    submitOrganizerRequest: async (data) => {
        try {
            const response = await fetch(`${API_BASE_URL}/organizer-requests`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return response.ok;
        } catch (error) {
            console.warn("Submit organizer request failed. Returning success (mock).");
            return true;
        }
    },

    login: async (email, password) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const user = MOCK_DATA.users.find(u => u.email === email);
        if (user) {
            return user;
        }
        throw new Error('Invalid credentials');
    }
};
