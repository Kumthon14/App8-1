const express = require('express')
const app = express();
const port = 8000

app.get('/',(request,response) =>{
    response.send( 
        `<!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Express.js</title>
        </head>
        <body>
            <h3>Welcome to Express.js</h3>
            <b>Express.js Fast, unopinionated, minimalist <br>
            web framework for Node.js</br>
        </body>
        </html>`
    )
})

app.listen(port, () => console.log('Server listening on port' + port))