import React from 'react'
import { Link } from 'gatsby'
import logo from '../img/logoBoAtitre.svg'

function toggleBurgerMenu() {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('#'+burger.dataset.target);
  burger.classList.toggle('is-active');
  nav.classList.toggle('is-active');
}

const Navbar = () => (
  <nav className="navbar is-light is-fixed-top">
    <div className="container">
      <div className="navbar-brand">
        <Link to="/" className="navbar-item">
          <figure className="image">
            <img src={logo} alt="BoA" style={{ width: '100px' }} />
          </figure>
        </Link>
        <span class="navbar-burger burger" data-target="navMenu" onClick={toggleBurgerMenu}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </div>
      <div id="navMenu" class="navbar-menu">
        <div className="navbar-start">
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to="/boa">
              Logiciel BoA
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to="/boa">
                Présentation
              </Link>
              <Link className="navbar-item" to="/boa/characteristics">
                Caractéristiques
              </Link>
              <Link className="navbar-item" to="/boa/compatibility">
                Compatibilité
              </Link>
              <hr class="navbar-divider" />
              <Link className="navbar-item" to="/boa/downloads">
                Téléchargements
              </Link>
            </div>
          </div>
          <Link className="navbar-item" to="/pricing">
            Tarifs
          </Link>
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to="/versions">
              Versions
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to="/versions">
                Numérotation
              </Link>
              <hr class="navbar-divider" />
              <Link className="navbar-item" to="/versions/boa-4.2">
                BoA 4.2
              </Link>
              <Link className="navbar-item" to="/versions/4.2-4.3">
                4.2 → 4.3
              </Link>
              <Link className="navbar-item" to="/versions/boa-4.3">
                BoA 4.3
              </Link>
              <Link className="navbar-item" to="/versions/boa-4.3-localized">
                BoA 4.3 localisé
              </Link>
              <Link className="navbar-item" to="/versions/boa-4.4">
                BoA 4.4
              </Link>
            </div>
          </div>
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to="/documentation">
              Documentation
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to="/documentation">
                Manuels
              </Link>
              <Link className="navbar-item" to="/documentation/tutorials">
                Tutoriels
              </Link> 
              <hr class="navbar-divider" />
              <Link className="navbar-item" to="/documentation/images">
                Images
              </Link>
              <Link className="navbar-item" to="/documentation/hatching">
                Hachures
              </Link>
            </div>
          </div>
        </div>
        <div className="navbar-end">
          <Link className="navbar-item" to="/contact">
            Contact
          </Link>
          <a className="navbar-item" href="http://forum.boa-research.fr/" target="_blank">
            Forum
          </a>
          <Link className="navbar-item" to="/links">
            Liens
          </Link>
        </div>
      </div>
    </div>
  </nav>
)

export default Navbar
