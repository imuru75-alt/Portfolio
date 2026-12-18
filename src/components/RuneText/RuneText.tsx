import React, { useState, useEffect, useRef } from 'react';
import './RuneText.css';

const RUNE_DICT: Record<string, string> = {
  a: 'ᚨ', b: 'ᛒ', c: 'ᚲ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ', h: 'ᚺ',
  i: 'ᛁ', j: 'ᛃ', k: 'ᚲ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ', o: 'ᛟ', p: 'ᛈ',
  q: 'ᚲ', r: 'ᚱ', s: 'ᛊ', t: 'ᛏ', u: 'ᚢ', v: 'ᚹ', w: 'ᚹ', x: 'ᛉ',
  y: 'ᛃ', z: 'ᛉ',
  а: 'ᚨ', б: 'ᛒ', в: 'ᚹ', г: 'ᚷ', д: 'ᛞ', е: 'ᛖ', ё: 'ᛖ', ж: 'ᛃ',
  з: 'ᛉ', и: 'ᛁ', й: 'ᛃ', к: 'ᚲ', л: 'ᛚ', м: 'ᛗ', н: 'ᚾ', о: 'ᛟ',
  п: 'ᛈ', р: 'ᚱ', с: 'ᛊ', т: 'ᛏ', у: 'ᚢ', ф: 'ᚠ', х: 'ᚺ', ц: 'ᛊ',
  ч: 'ᚲ', ш: 'ᛊ', щ: 'ᛊ', ъ: 'ᛊ', ы: 'ᛁ', ь: 'ᛁ', э: 'ᛖ', ю: 'ᛃ', я: 'ᛃ',
};

const translateToRunes = (text: string): string[] => {
  return text.split('').map(char => {
    const lowerChar = char.toLowerCase();
    return RUNE_DICT[lowerChar] || char;
  });
};

interface RuneTextProps {
  text: string;
  className?: string;
}

const RuneText: React.FC<RuneTextProps> = ({ text, className = '' }) => {
  const [displayText, setDisplayText] = useState<string[]>(() => translateToRunes(text));
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayText(text.split(''));
      return;
    }

    setDisplayText(translateToRunes(text));

    const indices = Array.from({ length: text.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    let currentIndex = 0;

    const startDelay = window.setTimeout(() => {
      intervalRef.current = window.setInterval(() => {
        const targetIndex = indices[currentIndex];

        setDisplayText((currentChars) => {
          const newChars = [...currentChars];
          newChars[targetIndex] = text[targetIndex];
          return newChars;
        });

        currentIndex++;

        if (currentIndex >= indices.length && intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }, 20);
    }, 600);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [text]);

  return (
    <span className={`rune-text ${className}`}>
      <span aria-hidden="true">{displayText.join('')}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
};

export default RuneText;