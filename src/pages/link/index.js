import React from 'react'
import Layout from '../../components/Layout'
import netlifyIdentity from 'netlify-identity-widget';

netlifyIdentity.on('init', user => console.log('init', user));
netlifyIdentity.on('login', user => console.log('login', user));
netlifyIdentity.on('logout', () => console.log('Logged out'));
netlifyIdentity.on('error', err => console.error('Error', err));
netlifyIdentity.on('open', () => console.log('Widget opened'));
netlifyIdentity.on('close', () => console.log('Widget closed'));

/*
netlifyIdentity.init({
  container: '#netlify-modal' // defaults to document.body,
});
*/

netlifyIdentity.init();

//netlifyIdentity.open(); // open the modal
netlifyIdentity.open('login'); // open the modal to the login tab
//netlifyIdentity.open('signup'); // open the modal to the signup tab

const LinkPage = () => (
    <Layout>
        <h1>Link page</h1>
        <p>This is the link page</p>
    </Layout>
)

export default LinkPage
