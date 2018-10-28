import React from 'react'
import { Link } from 'gatsby'
import logo from '../img/logo.svg'

const Navbar = () => (
  <nav className="navbar">
    <div className="container">
      <div className="navbar-brand">
        <Link to="/" className="navbar-item">
          <figure className="image">
            <img src={logo} alt="BoA" style={{ width: '88px' }} />
          </figure>
        </Link>
        <span class="navbar-burger burger" data-target="navMenu">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </div>
      <div id="navMenu" class="navbar-menu">
        <div className="navbar-start">
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to="/presentation">
              Logiciel BoA
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to="/presentation">
                Présentation
              </Link>
              <Link className="navbar-item" to="/about">
                Caractéristiques
              </Link>
              <Link className="navbar-item" to="/about">
                Compatibilité
              </Link>
              <Link className="navbar-item" to="/about">
                Tutoriels
              </Link>
              <Link className="navbar-item" to="/about">
                Caractéristiques
              </Link>
            </div>
          </div>
          <Link className="navbar-item" to="/products">
            Tarifs
          </Link>
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to="/about">
              Versions
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to="/about">
                Numérotation
              </Link>
              <hr class="navbar-divider" />
              <Link className="navbar-item" to="/about">
                BoA 4.2
              </Link>
              <Link className="navbar-item" to="/about">
                4.2 → 4.3
              </Link>
              <Link className="navbar-item" to="/about">
                BoA 4.3
              </Link>
              <Link className="navbar-item" to="/about">
                BoA 4.3 localisé
              </Link>
              <Link className="navbar-item" to="/about">
                BoA 4.4
              </Link>
            </div>
          </div>
          <div className="navbar-item has-dropdown is-hoverable">
            <Link className="navbar-item" to="/about">
              Documentation
            </Link>
            <div className="navbar-dropdown">
              <Link className="navbar-item" to="/about">
                Manuels
              </Link>
              <Link className="navbar-item" to="/about">
                Tutoriels
              </Link> 
              <hr class="navbar-divider" />
              <Link className="navbar-item" to="/about">
                Images
              </Link>
              <Link className="navbar-item" to="/about">
                Hachures
              </Link>
            </div>
          </div>
        </div>
        <div className="navbar-end">
          <Link className="navbar-item" to="/products">
            Contact
          </Link>
          <Link className="navbar-item" to="/about">
            Forum
          </Link>
          <Link className="navbar-item" to="/about">
            Liens
          </Link>
        </div>
      </div>
    </div>
  </nav>
  <React.Fragment>
    <script type="text/javascript">
      (function() {
        var burger = document.querySelector('.burger');
        var nav = document.querySelector('#'+burger.dataset.target);
        burger.addEventListener('click', function(){
          burger.classList.toggle('is-active');
          nav.classList.toggle('is-active');
        });
      })();
    </script>
  </React.Fragment>
)

export default Navbar
