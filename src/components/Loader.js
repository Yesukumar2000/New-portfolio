import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Loader = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 1500);
    const removeTimer = setTimeout(() => onComplete(), 2000);
    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`loader-wrapper ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loader-logo"><Logo size={80} /></div>
    </div>
  );
};

export default Loader;
