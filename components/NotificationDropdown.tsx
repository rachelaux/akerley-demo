'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { mockHelpDeskTickets, mockTimeEntries, mockExpenses, mockTMTickets } from '@/lib/mockData';

interface Notification {
  id: string;
  type: 'helpdesk' | 'approval' | 'time_reminder' | 'vacation';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  href?: string;
  urgent?: boolean;
}

// Generate mock notifications based on real data
const generateNotifications = (): Notification[] => {
  const notifications: Notification[] = [];
  
  // New help desk tickets
  mockHelpDeskTickets
    .filter(t => t.status === 'new')
    .forEach(ticket => {
      notifications.push({
        id: `hd-${ticket.id}`,
        type: 'helpdesk',
        title: 'New support ticket',
        description: `${ticket.customerName || 'Customer'}: ${ticket.subject.slice(0, 50)}${ticket.subject.length > 50 ? '...' : ''}`,
        timestamp: ticket.createdAt,
        read: false,
        href: '/dashboard/helpdesk',
        urgent: ticket.urgency === 'urgent',
      });
    });

  // Pending approvals
  const pendingTime = mockTimeEntries.filter(t => !t.approved).length;
  const pendingExpenses = mockExpenses.filter(e => !e.approved).length;
  const pendingTM = mockTMTickets.filter(t => !t.approved).length;
  const totalPending = pendingTime + pendingExpenses + pendingTM;
  
  if (totalPending > 0) {
    notifications.push({
      id: 'pending-approvals',
      type: 'approval',
      title: 'Pending approvals',
      description: `${totalPending} item${totalPending > 1 ? 's' : ''} waiting for your review`,
      timestamp: new Date().toISOString(),
      read: false,
      href: '/dashboard/approvals',
    });
  }

  // Time reminder (mock - would be real in production)
  notifications.push({
    id: 'time-reminder',
    type: 'time_reminder',
    title: 'Daily time reminder',
    description: '2 team members haven\'t submitted time today',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    read: true,
  });

  // Sort by timestamp (newest first)
  return notifications.sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
};

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNotifications(generateNotifications());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;
  const hasUrgent = notifications.some(n => n.urgent && !n.read);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return `${diffMins}m ago`;
    }
    if (diffHours < 24) {
      return `${diffHours}h ago`;
    }
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'helpdesk':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        );
      case 'approval':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'time_reminder':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'vacation':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
    }
  };

  const getIconBg = (type: Notification['type'], urgent?: boolean) => {
    if (urgent) return 'var(--error-light)';
    switch (type) {
      case 'helpdesk': return 'var(--orange-100)';
      case 'approval': return 'var(--success-light)';
      case 'time_reminder': return 'var(--navy-100)';
      case 'vacation': return 'var(--navy-100)';
    }
  };

  const getIconColor = (type: Notification['type'], urgent?: boolean) => {
    if (urgent) return 'var(--error)';
    switch (type) {
      case 'helpdesk': return 'var(--orange-600)';
      case 'approval': return 'var(--success)';
      case 'time_reminder': return 'var(--navy-600)';
      case 'vacation': return 'var(--navy-600)';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg transition-colors"
        style={{ 
          background: isOpen ? 'var(--neutral-100)' : 'transparent',
          color: 'var(--text-secondary)'
        }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span 
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full text-[10px] font-700 flex items-center justify-center text-white px-1"
            style={{ background: hasUrgent ? 'var(--error)' : 'var(--orange-500)' }}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-80 rounded-xl shadow-lg overflow-hidden z-50"
          style={{ 
            background: 'var(--surface-raised)', 
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div 
            className="px-4 py-3 flex items-center justify-between"
            style={{ borderBottom: '1px solid var(--border-subtle)' }}
          >
            <h3 className="font-600" style={{ color: 'var(--text-primary)' }}>
              Notifications
            </h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-xs font-500 transition-colors"
                style={{ color: 'var(--orange-500)' }}
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <svg 
                  className="w-10 h-10 mx-auto mb-2" 
                  style={{ color: 'var(--text-muted)' }}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  No notifications
                </p>
              </div>
            ) : (
              notifications.map((notification) => {
                const content = (
                  <div
                    className="px-4 py-3 transition-colors cursor-pointer"
                    style={{ 
                      background: notification.read ? 'transparent' : 'var(--orange-50)',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex gap-3">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ 
                          background: getIconBg(notification.type, notification.urgent),
                          color: getIconColor(notification.type, notification.urgent),
                        }}
                      >
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p 
                            className="text-sm font-600 truncate"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {notification.title}
                          </p>
                          {notification.urgent && (
                            <span 
                              className="px-1.5 py-0.5 rounded text-[10px] font-700 uppercase flex-shrink-0"
                              style={{ background: 'var(--error-light)', color: 'var(--error)' }}
                            >
                              Urgent
                            </span>
                          )}
                        </div>
                        <p 
                          className="text-xs mb-1 line-clamp-2"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {notification.description}
                        </p>
                        <p 
                          className="text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {formatTime(notification.timestamp)}
                        </p>
                      </div>
                      {!notification.read && (
                        <div 
                          className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                          style={{ background: 'var(--orange-500)' }}
                        />
                      )}
                    </div>
                  </div>
                );

                return notification.href ? (
                  <Link key={notification.id} href={notification.href} onClick={() => setIsOpen(false)}>
                    {content}
                  </Link>
                ) : (
                  <div key={notification.id}>
                    {content}
                  </div>
                );
              })
            )}
          </div>

          <div 
            className="px-4 py-3 text-center"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <Link
              href="/dashboard/settings/integrations"
              className="text-xs font-500 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
              onClick={() => setIsOpen(false)}
            >
              Notification settings
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
