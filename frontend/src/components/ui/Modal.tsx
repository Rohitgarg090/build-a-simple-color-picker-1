'use client'
import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

export const Modal = ({ isOpen, onClose, title, children }) => {
  const modalElementRef = useRef(null); // This will hold the div element for the portal target

  // Create the portal target element once when the component mounts
  // and clean it up when the component unmounts.
  useEffect(() => {
    const el = document.createElement('div');
    modalElementRef.current = el;
    document.body.appendChild(el);
    return () => {
      document.body.removeChild(el);
    };
  }, []);

  if (!isOpen || !modalElementRef.current) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>,
    modalElementRef.current
  );
};