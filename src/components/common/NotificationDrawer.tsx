import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Bell, CheckCheck, Calendar, Clock, AlertTriangle, Sparkles } from 'lucide-react';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction?: (link?: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const { currentUser, notifications, markNotificationRead, clearAllNotifications } = useApp();

  if (!isOpen || !currentUser) return null;

  // Filter notifications for current user/role
  const userNotifications = notifications.filter(
    (n) =>
      n.targetRole === 'all' ||
      n.targetRole === currentUser.role ||
      n.targetUserId === currentUser.id
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return <Calendar className="w-4 h-4 text-[#8C2D4A]" />;
      case 'leave':
        return <Clock className="w-4 h-4 text-amber-600" />;
      case 'feedback':
        return <Sparkles className="w-4 h-4 text-[#D4AF37]" />;
      case 'inventory':
      case 'staff':
        return <AlertTriangle className="w-4 h-4 text-rose-600" />;
      default:
        return <Bell className="w-4 h-4 text-stone-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-[#E8DFC8] flex flex-col">
          {/* Drawer Header */}
          <div className="p-5 bg-[#FAF7F2] border-b border-[#E8DFC8] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#8C2D4A] text-white flex items-center justify-center shadow-sm">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#1E1917]">Notification Center</h3>
                <p className="text-xs text-stone-500">
                  Role: <span className="font-semibold uppercase text-[#8C2D4A]">{currentUser.role}</span>
                  {currentUser.specialization && ` (${currentUser.specialization})`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={clearAllNotifications}
                title="Mark all as read"
                className="p-1.5 text-stone-500 hover:text-[#8C2D4A] hover:bg-stone-200/50 rounded-lg transition-colors text-xs flex items-center gap-1"
              >
                <CheckCheck className="w-4 h-4" />
                <span className="hidden sm:inline">Clear</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* List of Notifications */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#F3EDE2] p-2">
            {userNotifications.length === 0 ? (
              <div className="py-16 text-center text-stone-400">
                <Bell className="w-10 h-10 mx-auto text-stone-300 mb-2" />
                <p className="font-medium text-stone-600">All caught up!</p>
                <p className="text-xs">No pending notifications for this role right now.</p>
              </div>
            ) : (
              userNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => markNotificationRead(notif.id)}
                  className={`p-4 rounded-xl transition-all cursor-pointer hover:bg-[#FAF7F2] relative ${
                    !notif.isRead ? 'bg-[#FDFBF7] border-l-4 border-[#8C2D4A]' : 'opacity-85'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center shrink-0 mt-0.5">
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-xs font-bold text-[#1E1917] truncate">{notif.title}</h4>
                        <span className="text-[10px] text-stone-400 shrink-0">
                          {new Date(notif.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">{notif.message}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer Info */}
          <div className="p-4 bg-[#FAF7F2] border-t border-[#E8DFC8] text-center">
            <p className="text-[11px] text-stone-500">
              Only verified events for <span className="font-semibold">{currentUser.name}</span> are delivered here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
