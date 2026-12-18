// Exact file location: frontend/src/components/layout/Backdrop.jsx

import React from 'react';

// Fine, soft noise texture generated inline (no image file needed)
const NOISE_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const BLOBS = [
  {
    // Top-left: soft blue-gray smoke
    width: 760,
    height: 540,
    top: -200,
    left: -200,
    background:
      'radial-gradient(ellipse at center, rgba(110,130,160,0.42) 0%, rgba(110,130,160,0) 70%)',
    animation: 'drift-a 22s ease-in-out infinite alternate',
  },
  {
    // Top-right: cool sky tone
    width: 620,
    height: 500,
    top: -140,
    right: -180,
    background:
      'radial-gradient(ellipse at center, rgba(74,143,191,0.30) 0%, rgba(74,143,191,0) 70%)',
    animation: 'drift-b 26s ease-in-out infinite alternate',
  },
  {
    // Middle-left: gray-blue haze
    width: 600,
    height: 440,
    top: '38%',
    left: -140,
    background:
      'radial-gradient(ellipse at center, rgba(140,158,186,0.28) 0%, rgba(140,158,186,0) 70%)',
    animation: 'drift-c 30s ease-in-out infinite alternate',
  },
  {
    // Lower-center: light cloud that brightens the bottom
    width: 820,
    height: 340,
    bottom: -120,
    left: '28%',
    background:
      'radial-gradient(ellipse at center, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 70%)',
    animation: 'drift-b 24s ease-in-out infinite alternate',
    animationDelay: '-5s',
  },
  {
    // Bottom-right: faint warm gold glow
    width: 640,
    height: 480,
    bottom: -200,
    right: -140,
    background:
      'radial-gradient(ellipse at center, rgba(245,183,59,0.20) 0%, rgba(245,183,59,0) 70%)',
    animation: 'drift-a 28s ease-in-out infinite alternate',
    animationDelay: '-8s',
  },
];

export default function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base wash: deeper blue-gray at the top, light at the bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #dde6f1 0%, #e8eef7 30%, #f1f5fb 65%, #f6f9fd 100%)',
        }}
      />

      {/* Soft top shadow edge */}
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{
          background:
            'linear-gradient(180deg, rgba(20,48,90,0.10) 0%, rgba(20,48,90,0) 100%)',
        }}
      />

      {/* Blurred drifting clouds */}
      {BLOBS.map((blob, i) => (
        <div
          key={i}
          className="smoke-blob"
          style={{
            width: blob.width,
            height: blob.height,
            top: blob.top,
            bottom: blob.bottom,
            left: blob.left,
            right: blob.right,
            background: blob.background,
            opacity: 1,
            animation: blob.animation,
            animationDelay: blob.animationDelay,
          }}
        />
      ))}

      {/* Fine texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: NOISE_TEXTURE,
          backgroundSize: '240px 240px',
          opacity: 0.06,
          mixBlendMode: 'multiply',
        }}
      />
    </div>
  );
}