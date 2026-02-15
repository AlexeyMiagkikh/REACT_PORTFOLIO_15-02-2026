import React, { useState, useEffect } from 'react';
import './App.css';
import myPhoto from './assets/me.jpg'; 

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [userName, setUserName] = useState(localStorage.getItem('username') || '');
  const [inputValue, setInputValue] = useState(userName);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const handleSave = () => {
    const formatted = inputValue.trim();
    const final = formatted ? formatted[0].toUpperCase() + formatted.slice(1) : '';
    setUserName(final);
    localStorage.setItem('username', final);
  };

  const handleClear = () => {
    setUserName('');
    setInputValue('');
    localStorage.removeItem('username');
  };

  return (
    <div className="app-container">
      <nav className="nav">
        <div className="nav-inner">
          <div className="brand" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>AM</div>
          <div className="nav-right" style={{display:'flex', gap:'20px', alignItems:'center'}}>
            <div className="nav-links">
              <a href="#about">Обо мне</a>
              <a href="#skills">Навыки</a>
              <a href="#projects">Работы</a>
              <a href="#contact">Контакты</a>
            </div>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </nav>

      <header className="hero-split" id="home">
        <div className="hero-inner">
          <div className="hero-text">
            <p style={{opacity:0.7, textTransform:'uppercase', letterSpacing:'1px'}}>Hi, I’m</p>
            <h1 style={{fontSize:'clamp(32px, 5vw, 56px)', margin:'10px 0'}}>Alexey Miagkikh</h1>
            <p className="lead">Java / Frontend Developer. Делаю проекты на Java/Spring и развиваю фронтенд.</p>

            <div className="greet card">
              <p style={{fontWeight:700, marginBottom:'10px'}}>
                {userName ? `Здравствуйте, ${userName}! 👋` : 'Добро пожаловать!'}
              </p>
              <div className="greet-row">
                <input 
                  className="greet-input" 
                  placeholder="Ваше имя" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleSave}>Сохранить</button>
                <button className="btn" style={{background:'transparent', border:'1px solid #444'}} onClick={handleClear}>Сброс</button>
              </div>
            </div>

            <div style={{display:'flex', gap:'30px', marginTop:'20px'}}>
              <div><strong>8+</strong><br/><span style={{fontSize:'12px', color:'#98a2b3'}}>пет-проектов</span></div>
              <div><strong>Java</strong><br/><span style={{fontSize:'12px', color:'#98a2b3'}}>Spring / JavaFX</span></div>
              <div><strong>React</strong><br/><span style={{fontSize:'12px', color:'#98a2b3'}}>Frontend</span></div>
            </div>
          </div>

          <div className="hero-photo">
            <div className="photo-wrap">
              <img src={myPhoto} alt="Alexey" />
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="section card">
        <h2>Обо мне</h2>
        <p>Студент из Бишкека и начинающий Java-разработчик. Цель — вырасти до full-stack инженера.</p>
      </section>

      <section id="skills" className="section card">
        <h2>Навыки</h2>
        <div className="skills-grid">
          {['☕ Java', '🌱 Spring', '🖥️ JavaFX', '⚛️ React', '⚡ JS', '🎨 CSS', '🌐 HTML', '🐳 Docker', '🐙 GitHub', '🗃️ SQL'].map(s => (
            <div key={s} className="skill">{s}</div>
          ))}
        </div>
      </section>

      <section id="projects" className="section card">
        <h2>Работы</h2>
        
        <h3 style={{textAlign:'left', marginTop:'30px'}}>Frontend (HTML, CSS, JS)</h3>
        <div className="gallery">
          <a className="tile" href="#"><span>Currency Converter</span></a>
          <a className="tile" href="#"><span>Weather App</span></a>
          <a className="tile" href="#"><span>To-Do List</span></a>
        </div>

        <h3 style={{textAlign:'left', marginTop:'30px'}}>Java / Backend</h3>
        <div className="gallery">
          <a className="tile" href="https://github.com/AlexeyMiagkikh/MediaPlayer2Attempt"><span>Media Player</span></a>
          <a className="tile" href="https://github.com/AlexeyMiagkikh/spring-boot-guide-main"><span>Spring Guide</span></a>
          <a className="tile" href="https://github.com/AlexeyMiagkikh/PhysicsGeomOpticsProject"><span>Geom Optics</span></a>
          <a className="tile" href="https://github.com/AlexeyMiagkikh/FloppaClicker"><span>Floppa Clicker</span></a>
        </div>
      </section>

      {/* ВОТ ЭТОТ БЛОК МЫ ВЕРНУЛИ 👇 */}
      <section id="contact" className="section card">
        <h2>Контакты</h2>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Ваше имя" />
          <input type="email" placeholder="Email" />
          <textarea rows="4" placeholder="Сообщение"></textarea>
          <button className="btn btn-primary" type="submit">Отправить</button>
        </form>
        <div style={{marginTop: '20px'}}>
          <a href="tel:+996555353525">+996 555 35 35 25</a> · 
          <a href="mailto:m.alex2018@mail.ru" style={{margin: '0 10px'}}>m.alex2018@mail.ru</a> · 
          <a href="https://github.com/AlexeyMiagkikh">GitHub</a>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Alexey Miagkikh</p>
      </footer>
    </div>
  );
}

export default App;