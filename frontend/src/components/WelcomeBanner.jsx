import React from 'react';
import { Calendar } from 'lucide-react';

export default function WelcomeBanner() {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #00BBA7 0%, #008781 40%, #3B4CB8 100%)',
      borderRadius: '20px',
      padding: '28px 32px',
      color: '#FFFFFF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 10px 25px -5px rgba(0, 163, 137, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
          {getGreeting()}, Rajesh!
        </h1>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(10px)',
        padding: '8px 16px',
        borderRadius: '12px',
        fontSize: '13px',
        fontWeight: '600',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        whiteSpace: 'nowrap'
      }}>
        <Calendar size={16} />
        <span>Today: Jan 24, 2026</span>
      </div>
    </div>
  );
}
