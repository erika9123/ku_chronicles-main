import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import MyEvents from './pages/MyEvents';
import AdminDashboard from './pages/AdminDashboard';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvent';
import ExploreEvents from './pages/ExploreEvents';
import UserProfile from './pages/UserProfile';
import AdminProfile from './pages/AdminProfile';
import AdminUserView from './pages/AdminUserView';
import UserList from './pages/UserList';
import OrganizerList from './pages/OrganizerList';
import OrganizerRequests from './pages/EventRequests';
import OrganizerRequestForm from './pages/OrganizerRequestForm';
import EventDetails from './pages/EventDetails';
import ResetPassword from './pages/ResetPassword';
import EventsToday from './pages/EventsToday';
import EventsThisWeek from './pages/EventsThisWeek';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/explore" element={<ExploreEvents />} />
        <Route path="/events-today" element={<EventsToday />} />
        <Route path="/events-this-week" element={<EventsThisWeek />} />
        <Route path="/event-details" element={<EventDetails />} />

        {/* Protected/Role Based Routes */}
        <Route path="/my-events" element={<MyEvents />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/edit-event" element={<EditEvent />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin-user" element={<AdminUserView />} />
        <Route path="/admin-user-list" element={<UserList />} />
        <Route path="/admin-organizer-list" element={<OrganizerList />} />
        <Route path="/admin-requests" element={<OrganizerRequests />} />
        <Route path="/become-organiser" element={<OrganizerRequestForm />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/admin-profile" element={<AdminProfile />} />

        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
