// Name: Abalos, Christian James S.
// Section: IV-BSIT-C
// Activity: N4 - Basic HTTP Server
// Date: December 6, 2026

const http = require('http');

const PORT = 8000;

// Create the HTTP server
const server = http.createServer((req, res) => {
    let statusCode = 200;
    let content = '';

    // Handle different URL routes
    switch (req.url) {
        case '/':
            content = `
                <h1>Home Page</h1>
                <p>Welcome to my Node.js HTTP Server!</p>
                <p>Name: Abalos, Christian James S.</p>
                <p>Section: IV-BSIT-C</p>
            `;
            break;

        case '/about':
            content = `
                <h1>About Me</h1>
                <p>I am Christian James Abalos,
                a fourth-year BSIT student.</p>
                <p>I am interested in programming
                and web development.</p>
            `;
            break;

        case '/contact':
            content = `
                <h1>Contact Page</h1>
                <p>Name: Abalos, Christian James S.</p>
                <p>Section: IV-BSIT-C</p>
                <p>Course: ELEC 3 - Node.js</p>
            `;
            break;

        default:
            statusCode = 404;
            content = '<h1>404 - Page not found</h1>';
    }

    // Set the status code and Content-Type
    res.writeHead(statusCode, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    // Send the response
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>N4 - HTTP Server</title>
        </head>
        <body>
            ${content}
            <hr>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
            <hr>
            <p>Abalos, Christian James S. | IV-BSIT-C</p>
        </body>
        </html>
    `);
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
