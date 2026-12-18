import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';
import RuneText from '../RuneText/RuneText';

const NAV_ITEMS = [
  { id: 'home', label: 'Главная' },
  { id: 'arsenal', label: 'Арсенал' },
  { id: 'projects', label: 'Завоевания' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <header className="header-wrapper" ref={headerRef}>
      <div className="header-container">

        {/* Логотип с расшифровкой */}
        <button
          className="header-logo font-cinzel cursor-pointer bg-transparent border-none"
          onClick={() => scrollToSection('home')}
          aria-label="На главную"
        >
          <span className="logo-rune text-dragon-fire">ᛉ</span>
          <RuneText text="FORGE" />
        </button>

        {/* Навигация с расшифровкой (десктоп) */}
        <nav className="header-nav" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="nav-link bg-transparent border-none cursor-pointer"
            >
              <RuneText text={item.label} />
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="contact-btn hidden md:block" onClick={() => scrollToSection('contact')}>
            <RuneText text="Отправить Ворона" />
          </button>

          {/* Бургер (<768px) */}
          <button
            className="burger-btn"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Мобильная навигация">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="mobile-nav-link"
            >
              <RuneText text={item.label} />
            </button>
          ))}
          <button className="contact-btn mobile-contact-btn" onClick={() => scrollToSection('contact')}>
            <RuneText text="Отправить Ворона" />
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;