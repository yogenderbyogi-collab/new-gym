import { Routes, Route, Navigate } from 'react-router';
import Home from './pages/Home';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import Workouts from './pages/dashboard/Workouts';
import AIWorkout from './pages/dashboard/AIWorkout';
import Trainer from './pages/dashboard/Trainer';
import Nutrition from './pages/dashboard/Nutrition';
import Schedule from './pages/dashboard/Schedule';
import BodyStats from './pages/dashboard/BodyStats';
import Streak from './pages/dashboard/Streak';
import MembershipQR from './pages/dashboard/MembershipQR';
import Water from './pages/dashboard/Water';
import Timer from './pages/dashboard/Timer';
import OneRM from './pages/dashboard/OneRM';
import Notifications from './pages/dashboard/Notifications';
import Settings from './pages/dashboard/Settings';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="home" element={<DashboardHome />} />
        <Route path="workouts" element={<Workouts />} />
        <Route path="ai-workout" element={<AIWorkout />} />
        <Route path="trainer" element={<Trainer />} />
        <Route path="nutrition" element={<Nutrition />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="body-stats" element={<BodyStats />} />
        <Route path="streak" element={<Streak />} />
        <Route path="qr" element={<MembershipQR />} />
        <Route path="water" element={<Water />} />
        <Route path="timer" element={<Timer />} />
        <Route path="1rm" element={<OneRM />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
