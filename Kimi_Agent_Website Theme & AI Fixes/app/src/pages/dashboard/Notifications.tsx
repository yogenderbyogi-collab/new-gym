import { useState } from 'react';
import { Bell, Check, Trash2, Dumbbell, Apple, Droplets, Trophy, Info } from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: string;
}

const initialNotifications: Notification[] = [
  { id: 1, title: 'Workout Reminder', message: 'Your Chest & Triceps workout is scheduled for 5:00 PM today.', time: '2 hours ago', read: false, type: 'workout' },
  { id: 2, title: 'Meal Log', message: 'Don\'t forget to log your lunch! You\'ve consumed 1,230 calories so far.', time: '3 hours ago', read: false, type: 'nutrition' },
  { id: 3, title: 'Hydration Alert', message: 'You\'re at 60% of your daily water goal. Drink up!', time: '4 hours ago', read: true, type: 'water' },
  { id: 4, title: 'Streak Milestone', message: 'Congratulations! You\'ve hit a 7-day workout streak!', time: '1 day ago', read: true, type: 'streak' },
  { id: 5, title: 'New Feature', message: 'AI Workout Generator is now available. Try it out!', time: '2 days ago', read: true, type: 'info' },
];

const typeIcons: Record<string, typeof Dumbbell> = {
  workout: Dumbbell,
  nutrition: Apple,
  water: Droplets,
  streak: Trophy,
  info: Info,
};

const typeColors: Record<string, string> = {
  workout: 'text-red-400 bg-red-500/10',
  nutrition: 'text-green-400 bg-green-500/10',
  water: 'text-blue-400 bg-blue-500/10',
  streak: 'text-yellow-400 bg-yellow-500/10',
  info: 'text-purple-400 bg-purple-500/10',
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black mb-2">NOTIFICATIONS</h1>
          <p className="text-gray-400">Stay updated with your fitness journey.</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="px-4 py-2 bg-[#111] border border-[#222] rounded-lg text-sm hover:border-red-500/30 transition-all"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* Notification List */}
      <div className="space-y-2">
        {notifications.map((notification) => {
          const Icon = typeIcons[notification.type] || Info;
          return (
            <div
              key={notification.id}
              className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                notification.read ? 'bg-[#111] border border-[#1a1a1a]' : 'bg-[#111] border border-red-500/20'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${typeColors[notification.type]}`}>
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{notification.title}</h3>
                  {!notification.read && <span className="w-2 h-2 bg-red-500 rounded-full" />}
                </div>
                <p className="text-sm text-gray-400">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                {!notification.read && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors"
                    title="Mark as read"
                  >
                    <Check size={14} className="text-gray-400" />
                  </button>
                )}
                <button
                  onClick={() => deleteNotification(notification.id)}
                  className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} className="text-gray-500" />
                </button>
              </div>
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500">No notifications</p>
          </div>
        )}
      </div>
    </div>
  );
}
