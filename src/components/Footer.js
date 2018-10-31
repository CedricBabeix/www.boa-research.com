import React from 'react'

const Footer = () => (
    <footer class="footer">
        <div class="columns">
            <div class="column">
                <div class="columns is-mobile">
                    <div class="column">
                        <p class="bd-notification is-info">First nested column line 1</p>
                        <p class="bd-notification is-info">First nested column line 2</p>
                        <p class="bd-notification is-info">First nested column line 3</p>
                    </div>
                    <div class="column">
                        <p class="bd-notification is-info">Second nested column line 1</p>
                        <p class="bd-notification is-info">Second nested column line 2</p>
                        <p class="bd-notification is-info">Second nested column line 3</p>
                    </div>
                </div>
                <p class="bd-notification is-info">Single column line 1</p>
                <p class="bd-notification is-info">Single column line 2</p>
                <p class="bd-notification is-info">Single column line 3</p>
            </div>
        </div>
  </footer>
)

export default Footer