import React from 'react';

function Footer() {
  return (
    <footer className="bg-white border-top py-3 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
        <span>UniEventos &copy; {new Date().getFullYear()} - Plataforma de Gestión de Eventos Académicos</span>
        <span>Desarrollado con React, React Router, Axios, Bootstrap y Jest</span>
      </div>
    </footer>
  );
}

export default Footer;
