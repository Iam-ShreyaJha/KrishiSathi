import React, { useState, useEffect } from 'react';

const TypingText = ({ text, speed = 50 }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text.charAt(index));
        setIndex(prev => prev + 1);
      }, speed);
      
      return () => clearTimeout(timer);
    }
  }, [text, index, speed]);

  return (
    <h1 className="hero-headline-style">
      {displayText}
      <span className="blinking-cursor">|</span>
    </h1>
  );
};

export default TypingText;
