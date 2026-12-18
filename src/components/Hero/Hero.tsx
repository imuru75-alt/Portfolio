import React from 'react';
import { Github, Send, Mouse } from 'lucide-react';
import './Hero.css';
import RuneText from '../RuneText/RuneText';
import ForgeSparks from '../ForgeSparks/ForgeSparks';

const Hero = () => {

  // Функция для плавного скролла
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="home">
      <ForgeSparks />

      {/* --- ДЕКОРАТИВНЫЕ ЭЛЕМЕНТЫ ПО КРАЯМ (HUD) --- */}
      <div className="hero-hud-left">
        <span>v2.0.26</span>
        <div className="hud-line"></div>
        <span>NORDIC</span>
      </div>
      <div className="hero-hud-right">
        <span>COORD: 64°N 17°W</span>
        <div className="hud-line"></div>
        <span>FORGE ACTIVE</span>
      </div>

      {/* --- ПЛАВАЮЩИЕ СОЦСЕТИ --- */}
      <div className="hero-socials">
        <a href="https://github.com/imuru75-alt/Portfolio" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub: репозиторий Portfolio">
          <Github size={20} />
        </a>
        <a href="https://t.me/Ponyalteby" target="_blank" rel="noreferrer" className="social-link" aria-label="Telegram: @Ponyalteby">
          <Send size={20} />
        </a>
        <div className="social-line"></div>
      </div>

      {/* --- ГЛАВНЫЙ КОНТЕНТ --- */}
      <div className="hero-container">
        
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          <RuneText text="The Hidden World Portfolio" />
        </div>

        <h1 className="hero-title font-cinzel">
          <RuneText text="Привет, я" /> <br />
          <span className="text-white">
            <RuneText text="Адилет" /> 
          </span>
        </h1>

        <h2 className="hero-subtitle text-dragon-fire">
          <RuneText text="Frontend Разработчик & Кузнец Интерфейсов" />
        </h2>

        <p className="hero-desc">
          <RuneText text="Я создаю цифровые миры, соединяя древнюю мощь технологий с современным дизайном." />
        </p>

        <div className="hero-actions">
          {/* Кнопка скроллит к Арсеналу */}
          <button className="hero-btn-primary" onClick={() => scrollToSection('arsenal')}>
            <RuneText text="Мой Арсенал" />
          </button>
          
          {/* Кнопка скроллит к Трофеям */}
          <button className="hero-btn-secondary" onClick={() => scrollToSection('projects')}>
            <RuneText text="Посмотреть Завоевания" />
          </button>
        </div>

      </div>

      {/* --- ИНДИКАТОР СКРОЛЛА ВНИЗ --- */}
      {/* Теперь при клике на скролл он тоже плавно опускает к Арсеналу */}
      <button className="hero-scroll bg-transparent border-none" onClick={() => scrollToSection('arsenal')} aria-label="Прокрутить к Арсеналу">
        <span className="scroll-text">Свиток Судьбы</span>
        <Mouse size={20} className="scroll-icon" />
      </button>

    </section>
  );
};

export default Hero;
