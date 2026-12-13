import React from 'react';
import { useAppContext } from '../context/AppContext';

export const GuardLoopMark = ({ size = 32, isLight = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="glMarkShield" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={isLight ? '#10b981' : '#34d399'} />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="glMarkLoop" x1="20" y1="35" x2="44" y2="45" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={isLight ? '#10b981' : '#6ee7b7'} />
        <stop offset="50%" stopColor="#059669" />
        <stop offset="100%" stopColor="#065f46" />
      </linearGradient>
    </defs>

    {/* Outer Shield */}
    <path
      d="M32 5L53 13V30.5C53 43.8 43.9 54.6 32 58.8C20.1 54.6 11 43.8 11 30.5V13L32 5Z"
      fill={isLight ? '#f0fdf4' : '#0b1517'}
      stroke="url(#glMarkShield)"
      strokeWidth="3.4"
      strokeLinejoin="round"
    />

    {/* Inner Shield Hairline */}
    <path
      d="M32 10.4L48 16.5V30.2C48 40.7 41 49.2 32 52.8C23 49.2 16 40.7 16 30.2V16.5L32 10.4Z"
      stroke="#059669"
      strokeOpacity={isLight ? '0.32' : '0.42'}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />

    {/* Compact AI Brain Node Cluster */}
    <circle cx="28" cy="24.5" r="3.4" fill="#10b981" />
    <circle cx="36" cy="24.5" r="3.4" fill="#059669" />
    <circle cx="32" cy="21.5" r="3.7" fill="#34d399" />
    <circle cx="29.4" cy="27.9" r="2.9" fill="#047857" />
    <circle cx="34.6" cy="27.9" r="2.9" fill="#10b981" />
    <path
      d="M29.7 22C31 21 33 21 34.3 22M27.2 24.9C28.1 24 29.4 24 30.3 24.7M33.7 24.7C34.6 24 35.9 24 36.8 24.9"
      stroke="#d1fae5"
      strokeWidth="1.1"
      strokeLinecap="round"
    />

    {/* Compact OODA Infinity Loop (Clean margin inside inner shield line) */}
    <path
      d="M25.5 34.8C22.3 34.8 20.2 36.8 20.2 39.2C20.2 41.6 22.3 43.6 25.5 43.6C29.4 43.6 34.6 34.8 38.5 34.8C41.7 34.8 43.8 36.8 43.8 39.2C43.8 41.6 41.7 43.6 38.5 43.6C34.6 43.6 29.4 34.8 25.5 34.8Z"
      stroke="url(#glMarkLoop)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GuardLoopLogo = ({ compact = false }) => {
  const { theme } = useAppContext();
  const isLight = theme === 'light';

  if (compact) {
    return <GuardLoopMark size={32} isLight={isLight} />;
  }

  const guardTextColor = isLight ? '#064e3b' : '#f1f5f9';
  const nodeFillColor = isLight ? '#ffffff' : '#090d16';

  return (
    <div className="guardloop-brand-lockup">
      <GuardLoopMark size={34} isLight={isLight} />
      <div className="guardloop-wordmark-wrap">
        <svg
          width="136"
          height="34"
          viewBox="0 0 210 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="GuardLoop"
        >
          <path
            d="M68 13C82 6 98 5 112 7"
            stroke="#10b981"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="115" cy="7.5" r="2.6" fill={nodeFillColor} stroke="#10b981" strokeWidth="1.8" />
          <path
            d="M152 7.5C169 5 186 6.5 192 14"
            stroke="#059669"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="150" cy="7.8" r="2" fill="#059669" />
          <path
            d="M188.5 13.5L192.5 16L194.5 11.5"
            stroke="#059669"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="2"
            y="36"
            fontFamily="Inter, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="26"
            letterSpacing="-0.6"
          >
            <tspan fill={guardTextColor}>Guard</tspan>
            <tspan fill="#10b981">Loop</tspan>
          </text>
          <path
            d="M14 43C29 47.5 46 47.5 61 44.5"
            stroke="#059669"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M58.5 42L62.5 44.2L59.5 47.2"
            stroke="#059669"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M95 45.5C113 48 132 47.5 147 43.5"
            stroke="#10b981"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="150" cy="42.5" r="2.6" fill={nodeFillColor} stroke="#10b981" strokeWidth="1.8" />
        </svg>
        <span className="brand-sub">MAPTA Red Team Engine</span>
      </div>
    </div>
  );
};

export default GuardLoopLogo;
