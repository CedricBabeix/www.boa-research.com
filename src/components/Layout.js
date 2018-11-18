import React from 'react'
import Helmet from 'react-helmet'
import { getCurrentLangKey, getLangs, getUrlForLang } from 'ptz-i18n';
import { IntlProvider } from 'react-intl';
import 'intl';
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './all.sass'
import { StaticQuery, graphql } from "gatsby"

import logo from '../img/logoBoA.svg'

import { addLocaleData } from 'react-intl';

import { withPrefix } from 'gatsby-link';

import messages_fr from '../data/messages/fr';
import fr from 'react-intl/locale-data/fr';
import 'intl/locale-data/jsonp/fr';

import messages_en from '../data/messages/en';
import en from 'react-intl/locale-data/en';
import 'intl/locale-data/jsonp/en';

addLocaleData(fr);
addLocaleData(en);

const i18nMessages = {
    'fr': messages_fr,
    'en': messages_en
};

const TemplateWrapper = ({ children, data }) => {
    const url = window.location.pathname;
    const { langs, defaultLangKey } = data.site.siteMetadata.languages;
    const langKey = getCurrentLangKey(langs, defaultLangKey, url);
    const homeLink = `/${langKey}/`;
    const langsMenu = getLangs(langs, langKey, getUrlForLang(homeLink, url));

    const homeUrl = withPrefix(`/${langKey}/`);

    console.log('langKey : ' + langKey);
    console.log('homeLink : ' + homeLink);
    console.log('url : ' + url);
    console.log('homeUrl : ' + homeUrl);

    return (
        <IntlProvider
            locale={langKey}
            messages={i18nMessages[langKey]}
        >
            <div>
                <Helmet
                    title="Logiciel d'architecture BoA"
                    link={[
                    { rel: 'shortcut icon', type: 'image/svg', href: `${logo}` }
                    ]}
                />
                <Navbar langs={langsMenu} locale={langKey}/>
                <div className="navbar-margin">{children}</div>
                <Footer locale={langKey} />
            </div>
        </IntlProvider>
    )
}

export default props => (
    <StaticQuery
        query={graphql`
            query {
                site {
                    siteMetadata {
                        languages {
                            defaultLangKey
                            langs
                        }
                    }
                }
            }
        `}
        render={data => <TemplateWrapper data={data} {...props} />}
    />
)
