import { useCallback, useEffect, useState } from 'react';
import { slides } from './slides/index.js';
import './styles/presentation.css';

export default function App() {
  const [index, setIndex] = useState(0);
  const [notesOn, setNotesOn] = useState(false);
  const total = slides.length;
  const Slide = slides[index];

  const fit = useCallback(() => {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    document.documentElement.style.setProperty('--s', String(s));
  }, []);

  useEffect(() => {
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [fit]);

  useEffect(() => {
    document.body.classList.toggle('notes-on', notesOn);
  }, [notesOn]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        setIndex((i) => (i + 1) % total);
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setIndex((i) => (i - 1 + total) % total);
      }
      if (e.key === 'Home') setIndex(0);
      if (e.key === 'End') setIndex(total - 1);
      if (e.key === 'n' || e.key === 'N') setNotesOn((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  const n = String(index + 1).padStart(2, '0');
  const t = String(total).padStart(2, '0');

  return (
    <>
      <section className="slide active" data-slide={index + 1}>
        <Slide />
        {/* ensure footer page numbers stay consistent if a slide hardcodes them */}
      </section>
      <p className="hint">← → move · N notes · {n} / {t}</p>
    </>
  );
}
