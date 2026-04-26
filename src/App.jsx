import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Skills from './pages/Skills.jsx';
import Contact from './pages/Contact.jsx';
import Modal from './components/Modal.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('Home');
  const [modal, setModal] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  // Custom cursor — only on non-touch devices
  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return;

    let ringX = -100, ringY = -100;
    let rafId;

    const onMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      cancelAnimationFrame(rafId);
      const tick = () => {
        ringX += (e.clientX - ringX) * 0.12;
        ringY += (e.clientY - ringY) * 0.12;
        setRingPos({ x: ringX, y: ringY });
      };
      rafId = requestAnimationFrame(tick);
    };

    const onOver = (e) => { if (e.target.closest('a,button,[data-hover]')) setHovering(true); };
    const onOut  = (e) => { if (e.target.closest('a,button,[data-hover]')) setHovering(false); };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout',  onOut);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout',  onOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const openModal = useCallback((type, data) => setModal({ type, data }), []);
  const closeModal = useCallback(() => setModal(null), []);

  const navigate = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const pages = { Home, About, Projects, Skills, Contact };
  const PageComponent = pages[page];

  return (
    <>
      {/* Custom cursor */}
      <div id="cursor"      className={hovering ? 'hovering' : ''} style={{ left: cursorPos.x, top: cursorPos.y }} />
      <div id="cursor-ring" className={hovering ? 'hovering' : ''} style={{ left: ringPos.x,   top: ringPos.y   }} />

      <div className="app">
        <Navbar page={page} setPage={navigate} />
        <main className="main" key={page}>
          <PageComponent setPage={navigate} openModal={openModal} />
        </main>
      </div>

      {modal && <Modal modal={modal} onClose={closeModal} />}
    </>
  );
}