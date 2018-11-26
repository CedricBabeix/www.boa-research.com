import React from 'react'
import Layout from '../../components/Layout'
import netlifyIdentity from 'gatsby-plugin-netlify-identity-widget';

const LinkPage = () => (
    <Layout>
        <h1>Link page</h1>
        <p>This is the link page</p>
        <div data-netlify-identity-button>Login with Netlify Identity</div>
    </Layout>
)

export default LinkPage
