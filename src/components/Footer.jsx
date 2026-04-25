import React from 'react'

const Footer = () => {
  return (
    <footer className="py-4 bg-body-tertiary">
      <div className="container-fluid">
        <ul className="nav justify-content-center border-bottom pb-3 mb-4 mx-auto">
          <li className="nav-item">
            <a href="#" className="nav-link px-3 text-body-secondary">Inicio</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link px-3 text-body-secondary">Nosotros</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link px-3 text-body-secondary">Actividades</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link px-3 text-body-secondary">Recursos</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link px-3 text-body-secondary">Grupos</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link px-3 text-body-secondary">Contacto</a>
          </li>
        </ul>
        
        <hr />
        <p className="text-center text-body-secondary mb-0">
          © 2026 Vision sin limites. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer