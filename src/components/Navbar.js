import React from 'react' 
import { Link } from 'gatsby'
import SelectLanguage from './SelectLanguage'
import logo from '../img/logoBoAtitre.svg'

function toggleBurgerMenu() {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('#'+burger.dataset.target);
  burger.classList.toggle('is-active');
  nav.classList.toggle('is-active');
}

const Navbar = (props) => (
  <nav className="navbar is-fixed-top">
    <div className="container">
      <div className="navbar-brand">
        <Link to={props.locale + '/'} className="navbar-item">
          <figure className="image">
            <img src={logo} alt="BoA" style={{ width: '100px' }} />
          </figure>
        </Link>
        <span className="navbar-burger burger" data-target="navMenu" onClick={toggleBurgerMenu}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </div>
      <div id="navMenu" className="navbar-menu">
        <div className="navbar-start">
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to={props.locale + '/boa'}>
              Logiciel BoA
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to={props.locale + '/boa'}>
                Présentation
              </Link>
              <Link className="navbar-item" to={props.locale + '/boa/characteristics'}>
                Caractéristiques
              </Link>
              <Link className="navbar-item" to={props.locale + '/boa/compatibility'}>
                Compatibilité
              </Link>
              <hr className="navbar-divider" />
              <Link className="navbar-item" to={props.locale + '/boa/downloads'}>
                Téléchargements
              </Link>
            </div>
          </div>
          <Link className="navbar-item" to={props.locale + '/pricing'}>
            Tarifs
          </Link>
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to={props.locale + '/versions'}>
              Versions
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to={props.locale + '/versions'}>
                Numérotation
              </Link>
              <hr className="navbar-divider" />
              <Link className="navbar-item" to={props.locale + '/versions/boa-4_2'}>
                BoA 4.2
              </Link>
              <Link className="navbar-item" to={props.locale + '/versions/4_2-4_3'}>
                4.2 → 4.3
              </Link>
              <Link className="navbar-item" to={props.locale + '/versions/boa-4_3'}>
                BoA 4.3
              </Link>
              <Link className="navbar-item" to={props.locale + '/versions/boa-4_3-localized'}>
                BoA 4.3 localisé
              </Link>
              <Link className="navbar-item" to={props.locale + '/versions/boa-4_4'}>
                BoA 4.4
              </Link>
            </div>
          </div>
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to={props.locale + '/documentation'}>
              Documentation
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to={props.locale + '/documentation'}>
                Manuels
              </Link>
              <Link className="navbar-item" to={props.locale + '/documentation/tutorials'}>
                Tutoriels
              </Link> 
              <hr className="navbar-divider" />
              <Link className="navbar-item" to={props.locale + '/documentation/images'}>
                Images
              </Link>
              <Link className="navbar-item" to={props.locale + '/documentation/hatching'}>
                Hachures
              </Link>
            </div>
          </div>
        </div>
        <div className="navbar-end">
          <Link className="navbar-item" to={props.locale + '/contact'}>
            Contact
          </Link>
          <a className="navbar-item" href="http://forum.boa-research.fr/" target="_blank" rel="noopener noreferrer">
            Forum
          </a>
          <Link className="navbar-item" to={props.locale + '/links'}>
            Liens
          </Link>
          <SelectLanguage langs={props.langs} />
        </div>
      </div>
    </div>
  </nav>
)

export default Navbar
