import React, { useMemo } from 'react';
import './Trophies.css';
import RuneText from '../RuneText/RuneText';
import { Github, ExternalLink } from 'lucide-react';

import portfolioImg from '../../assets/Trophies/viking-portfolio.webp';
import techrentImg from '../../assets/Trophies/techrent.webp';
import agencyImg from '../../assets/Trophies/digital-agency.webp';
import logoipsumImg from '../../assets/Trophies/logoipsum.webp';
import dragonEggImg from '../../assets/Trophies/egg-gnes.webp';
import { createRandom } from '../../utils/random';

interface Project {
  title: string;
  task: string;
  done: string;
  stack: string[];
  screenshot: string;
  imageWidth: number;
  imageHeight: number;
  demoUrl?: string;
  repoUrl?: string;
  note?: string;
}

// Добавить демо или код позже — дописать demoUrl/repoUrl в нужной записи.
const projectsData: Project[] = [
  {
    title: 'Portfolio',
    task: 'Витрина проектов и навыков',
    done: 'Сайт на React 19 + TypeScript + Tailwind 4 + Vite 7: руническая тема, адаптив, бургер-меню, оптимизация ассетов',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Vite 7'],
    screenshot: portfolioImg,
    imageWidth: 800,
    imageHeight: 420,
    repoUrl: 'https://github.com/imuru75-alt/Portfolio',
  },
  {
    title: 'TechRent Service',
    task: 'Сервис продажи и аренды техники',
    done: 'Тёмный лендинг: навигация, hero-блок и карточки услуг',
    stack: ['React', 'JavaScript', 'CSS'],
    screenshot: techrentImg,
    imageWidth: 1000,
    imageHeight: 384,
    note: 'Учебный проект, код закрыт',
  },
  {
    title: 'Digital Agency UI',
    task: 'Лендинг цифрового агентства',
    done: 'Тёмная тема, крупная типографика, навигация и блок статистики',
    stack: ['React', 'Tailwind CSS'],
    screenshot: agencyImg,
    imageWidth: 1000,
    imageHeight: 645,
    note: 'Учебный проект, код закрыт',
  },
  {
    title: 'SaaS Landing Page',
    task: 'Лендинг SaaS-продукта',
    done: 'Светлая стартовая страница с 3D-иллюстрацией и CTA-блоками',
    stack: ['React', 'HTML/CSS'],
    screenshot: logoipsumImg,
    imageWidth: 1000,
    imageHeight: 783,
    note: 'Учебный проект, код закрыт',
  },
];

const Trophies = () => {
  const snowflakes = useMemo(() => {
    const random = createRandom(2);
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: random() * 100,
      delay: random() * 10,
      duration: random() * 5 + 5,
      size: random() * 4 + 2,
    }));
  }, []);

  return (
    <section className="trophies-section" id="projects">

      {/* ФОН 1: Далекий пейзаж */}
      <div className="landscape-container" aria-hidden="true">
        <div className="distant-mountain"></div>
        <div className="distant-clouds"></div>
        <div className="ice-horizon"></div>
      </div>

      {/* ФОН 2: Мистический туман */}
      <div className="mystic-fog" aria-hidden="true"></div>

      {/* ФОН 3: Снег */}
      <div className="snow-container" aria-hidden="true">
        {snowflakes.map((snow) => (
          <div
            key={snow.id}
            className="snow-particle"
            style={{
              left: `${snow.left}%`,
              animationDelay: `${snow.delay}s`,
              animationDuration: `${snow.duration}s`,
              width: `${snow.size}px`,
              height: `${snow.size}px`
            }}
          />
        ))}
      </div>

      {/* КОНТЕНТ */}
      <div className="trophies-container">
        <div className="trophies-header">
          <span className="section-badge text-cyan-400">
            <RuneText text="Трофеи" />
          </span>
          <h2 className="section-title font-cinzel text-white">
            <RuneText text="Зал Славы" />
          </h2>
          <p className="section-desc">
            Эхо былых и грядущих свершений. Сайты, выкованные моим кодом.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.title} className="project-card group">

              <div className="card-corner corner-tl font-cinzel" aria-hidden="true">ᛦ</div>
              <div className="card-corner corner-tr font-cinzel" aria-hidden="true">ᛉ</div>
              <div className="card-corner corner-bl font-cinzel" aria-hidden="true">ᛏ</div>
              <div className="card-corner corner-br font-cinzel" aria-hidden="true">ᚢ</div>

              <div className="project-image-wrapper">
                <img
                  src={project.screenshot}
                  alt={`Скриншот проекта ${project.title}`}
                  className="project-image"
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="project-content">
                <h3 className="project-title font-cinzel">{project.title}</h3>
                <p className="project-desc">
                  {project.task} → {project.done}
                </p>
                <div className="project-tags">
                  {project.stack.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                {project.note && (
                  <p className="project-note">{project.note}</p>
                )}

                {(project.demoUrl || project.repoUrl) && (
                  <div className="project-links">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="action-link">
                        <ExternalLink size={18} /> Демо
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="action-link">
                        <Github size={18} /> Код
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="dragon-nest-wrapper">
          <div className="egg-image-container">
            <div className="egg-aura" aria-hidden="true"></div>
            <img
              src={dragonEggImg}
              alt="Dragon Egg in Ice Nest"
              className="real-egg-image"
              width={500}
              height={574}
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="nest-caption font-cinzel text-cyan-600/50 mt-8 tracking-[0.3em] text-xs z-10 relative">
            Новые идеи зреют во льдах...
          </p>
        </div>
      </div>
    </section>
  );
};

export default Trophies;