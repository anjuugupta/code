import React, { useEffect } from 'react';
import './Modal.css';

export default function Modal({ modal, onClose }) {
  const { type, data } = modal;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <line x1="1" y1="1" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="17" y1="1" x2="1" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {type === 'project' && <ProjectModal data={data} />}
        {type === 'service' && <ServiceModal data={data} />}
      </div>
    </div>
  );
}

function ProjectModal({ data }) {
  return (
    <div className="modal__content">
      <div className="modal__header">
        <span className="modal__tag">{data.tag}</span>
        <h2 className="modal__title">{data.title}</h2>
        <span className="modal__year">{data.year}</span>
      </div>
      <div className="modal__divider" />
      <p className="modal__desc">{data.longDesc || data.desc}</p>

      {data.highlights && (
        <div className="modal__highlights">
          <p className="modal__section-label">Highlights</p>
          <ul className="modal__list">
            {data.highlights.map((h, i) => (
              <li key={i} className="modal__list-item">
                <span className="modal__list-bullet" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="modal__footer">
        <div className="modal__stack">
          {data.stack.map(s => (
            <span key={s} className="tag">{s}</span>
          ))}
        </div>
        {data.link && data.link !== '#' && (
          <a href={data.link} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <span>View Live ↗</span>
          </a>
        )}
      </div>
    </div>
  );
}

function ServiceModal({ data }) {
  return (
    <div className="modal__content">
      <div className="modal__header">
        <div className="modal__service-icon">{data.icon}</div>
        <h2 className="modal__title">{data.title}</h2>
      </div>
      <div className="modal__divider" />
      <p className="modal__desc">{data.longDesc}</p>
      <div className="modal__highlights">
        <p className="modal__section-label">What's included</p>
        <ul className="modal__list">
          {data.includes.map((item, i) => (
            <li key={i} className="modal__list-item">
              <span className="modal__list-bullet" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="modal__footer">
        <span className="modal__price">{data.price}</span>
      </div>
    </div>
  );
}