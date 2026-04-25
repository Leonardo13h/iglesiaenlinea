import React from 'react'
import { Link } from 'react-router-dom';
import TopHeader from './TopHeader';

const Header = () => {
  return (
    <>
    <TopHeader/>
   <nav className="navbar navbar-expand-lg bg-body-tertiary">

    <div className="container-fluid">
    <a className="navbar-brand mx-3" href="#"><img src="/Logovision.png" alt="" width={100}/></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" href="#">Inicio</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Nosotros</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Actividades
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Conferencias</a></li>
            <li><a className="dropdown-item" href="#">Formacion</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item" href="#">Instituto</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link " aria-disabled="true">Recursos</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" aria-disabled="true">Grupos</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" aria-disabled="true">Contacto</a>
        </li>
      </ul>
      <div>
      <button type="button" class="btn btn-outline-warning mx-3">Donar</button>
      <button type="button" class="btn btn-outline-danger">Transmision en vivo</button>
      </div>
    </div>
  </div>
  
</nav>
</>
  )
}

export default Header