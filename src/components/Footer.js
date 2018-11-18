import React from 'react'
import { Link } from 'gatsby'
import logo from '../img/logoBoA.svg'

const Footer = (props) => (
    <footer className="footer">
        <div className="columns has-text-centered">
            <div className="column is-half is-offset-one-quarter">
                <p>
                    <Link to={props.locale + '/'}>
                        <img src={logo} alt="BoA" style={{ width: '50px' }} />
                    </Link>
                </p>
                <div className="columns is-mobile">
                    <div className="column">
                        <p><Link to={props.locale + '/boa'}>Logiciel BoA</Link></p>
                        <hr/>
                        <p><Link to={props.locale + '/boa/characteristics'}>Caractéristiques</Link></p>
                        <p><Link to={props.locale + '/boa/compatibility'}>Compatibilité</Link></p>
                        <p><Link to={props.locale + '/boa/downloads'}>Téléchargements</Link></p>
                    </div>
                    <div className="column">
                        <p><Link to={props.locale + '/versions'}>Versions</Link></p>
                        <hr/>
                        <p><Link to={props.locale + '/versions/boa-4.2'}>BoA 4.2</Link></p>
                        <p><Link to={props.locale + '/versions/4.2-4.3'}>4.2 → 4.3</Link></p>
                        <p><Link to={props.locale + '/versions/boa-4.3'}>BoA 4.3</Link></p>
                        <p><Link to={props.locale + '/versions/boa-4.3-localized'}>BoA 4.3 localisé</Link></p>
                        <p><Link to={props.locale + '/versions/boa-4.4'}>BoA 4.4</Link></p>
                    </div>
                    <div className="column">
                        <p><Link to={props.locale + '/documentation'}>Documentation</Link></p>
                        <hr/>
                        <p><Link to={props.locale + '/documentation/tutorials'}>Tutoriels</Link></p>
                        <p><Link to={props.locale + '/documentation/images'}>Images</Link></p>
                        <p><Link to={props.locale + '/documentation/hatching'}>Hachures</Link></p>
                    </div>
                </div>
                <p>
                    <Link to={props.locale + '/pricing'}>Tarifs</Link>
                    &nbsp;<span className="grey-pipe">|</span>&nbsp;
                    <Link to={props.locale + '/contact'}>Contact</Link>
                    &nbsp;<span className="grey-pipe">|</span>&nbsp;
                    <a href="http://forum.boa-research.fr/" target="_blank" rel="noopener noreferrer">Forum</a>
                    &nbsp;<span className="grey-pipe">|</span>&nbsp;
                    <Link to={props.locale + '/links'}>Liens</Link>
                </p>
                <p>BoA Research SARL &copy; 2018</p>
            </div>
        </div>
  </footer>
)

export default Footer