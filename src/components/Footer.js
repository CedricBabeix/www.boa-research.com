import React from 'react'
import { Link } from 'gatsby'
import logo from '../img/logoBoA.svg'

const Footer = () => (
    <footer class="footer">
        <div class="columns has-text-centered">
            <div class="column is-half is-offset-one-quarter">
                <p>
                    <Link to="/">
                        <figure className="image">
                            <img src={logo} alt="BoA" style={{ width: '50px' }} />
                        </figure>
                    </Link>
                </p>
                <div class="columns is-mobile">
                    <div class="column">
                        <p><Link to="/boa">Logiciel BoA</Link></p>
                        <hr class="grey-hr"/>
                        <p><Link to="/boa/characteristics">Caractéristiques</Link></p>
                        <p><Link to="/boa/compatibility">Compatibilité</Link></p>
                        <p><Link to="/boa/downloads">Téléchargements</Link></p>
                    </div>
                    <div class="column">
                        <p><Link to="/versions">Versions</Link></p>
                        <hr class="grey-hr"/>
                        <p><Link to="/versions/boa-4.2">BoA 4.2</Link></p>
                        <p><Link to="/versions/4.2-4.3">4.2 → 4.3</Link></p>
                        <p><Link to="/versions/boa-4.3">BoA 4.3</Link></p>
                        <p><Link to="/versions/boa-4.3-localized">BoA 4.3 localisé</Link></p>
                        <p><Link to="/versions/boa-4.4">BoA 4.4</Link></p>
                    </div>
                    <div class="column">
                        <p><Link to="/documentation">Documentation</Link></p>
                        <hr class="grey-hr"/>
                        <p><Link to="/documentation/tutorials">Tutoriels</Link></p>
                        <p><Link to="/documentation/images">Images</Link></p>
                        <p><Link to="/documentation/hatching">Hachures</Link></p>
                    </div>
                </div>
                <p>
                    <Link to="/pricing">Tarifs</Link>
                    &nbsp;<span class="grey-pipe">|</span>&nbsp;
                    <Link to="/contact">Contact</Link>
                    &nbsp;<span class="grey-pipe">|</span>&nbsp;
                    <a href="http://forum.boa-research.fr/" target="_blank">Forum</a>
                    &nbsp;<span class="grey-pipe">|</span>&nbsp;
                    <Link to="/links">Liens</Link>
                </p>
                <p>BoA Research SARL &copy; 2018</p>
            </div>
        </div>
  </footer>
)

export default Footer