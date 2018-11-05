import React from 'react'
import Helmet from 'react-helmet'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './all.sass'

import logo from '../img/logoBoA.svg'

const TemplateWrapper = ({ children }) => (
  <div>
    <Helmet
        title="Logiciel d'architecture BoA"
        link={[
            { rel: 'shortcut icon', type: 'image/svg', href: `${logo}` }
        ]}
    />
    <Navbar />
    <div class="navbar-margin">{children}</div>
    <Footer />
  </div>
)

export default TemplateWrapper
