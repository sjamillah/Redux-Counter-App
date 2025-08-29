import React from 'react';

// Simple confetti using emoji for lightweight effect

// General-purpose emoji/message overlay
function Emoji({ emoji = '🎉', message = '', show = false }) {
  if (!show) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3rem',
      flexDirection: 'column',
      background: 'rgba(255,255,255,0.2)'
    }}>
      <div>{emoji}</div>
      {message && (
        <div style={{ fontSize: '2rem', marginTop: 10 }}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Emoji;
