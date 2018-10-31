import React from 'react'
import { Link } from 'gatsby'

const Footer = () => (
    <footer class="footer">
        <div class="columns has-text-centered">
            <div class="column is-half is-offset-one-quarter">
                <div class="columns is-mobile">
                    <div class="column">
                        <Link to="/boa">Logiciel BoA</Link>
                        <Link to="/boa/characteristics">Caractéristiques</Link>
                        <Link to="/boa/compatibility">Compatibilité</Link>
                        <Link to="/boa/downloads">Téléchargements</Link>
                    </div>
                    <div class="column">
                        <Link to="/versions">Versions</Link>
                        <Link to="/versions/boa-4.2">BoA 4.2</Link>
                        <Link to="/versions/4.2-4.3">4.2 → 4.3</Link>
                        <Link to="/versions/boa-4.3">BoA 4.3</Link>
                        <Link to="/versions/boa-4.3-localized">BoA 4.3 localisé</Link>
                        <Link to="/versions/boa-4.4">BoA 4.4</Link>
                    </div>
                    <div class="column">
                        <Link to="/documentation">Documentation</Link>
                        <Link to="/documentation/tutorials">Tutoriels</Link>
                        <Link to="/documentation/images">Images</Link>
                        <Link to="/documentation/hatching">Hachures</Link>
                    </div>
                </div>
                <Link to="/pricing">Tarifs</Link>
                <Link to="/contact">Contact</Link>
                <a href="http://forum.boa-research.fr/" target="_blank">Forum</a>
                <Link to="/links">Liens</Link>
            </div>
        </div>
  </footer>
)

export default Footer