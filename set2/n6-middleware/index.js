
// Name: Abalos, Christian James S.
// Section: IV-BSIT-C
// Activity: N6 - Middleware and API Testing
// Date: December 6, 2026

const http = require('http');
const PORT = 8002;

// Sample student records
let students = [
    { id: 1, name: 'Marida Cruz', course: 'BSIT' },
    { id: 2, name: 'Tiffanie Elina', course: 'BSIT' },
    { id: 3, name: 'Reiji Reyes', course: 'BSIT' }
];

let nextId = 4;

// Send a JSON response
function sendJSON(res, status, data) {
    res.writeHead(status, {
        'X-Student-Name': 'Abalos, Christian James S.'
    });

    res.end(JSON.stringify(data, null, 2));
}

// Read the JSON request body
async function readBody(req) {
    let body = '';

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Logger middleware
function logger(req, res, next) {
    console.log(
        `[${new Date().toLocaleString()}] ${req.method} ${req.url}`
    );

    next();
}

// JSON middleware
function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json');

    next();
}

// Create the HTTP server
async function handleRequest(req, res) {
    const method = req.method;
    const url = req.url;
    const match = url.match(/^\/api\/students\/(\d+)$/);

    try {
        // GET all students
        if (method === 'GET' && url === '/api/students') {
            return sendJSON(res, 200, students);
        }

        // POST a new student
        if (method === 'POST' && url === '/api/students') {
            const data = await readBody(req);

            if (!data || !data.name || !data.course) {
                return sendJSON(res, 400, {
                    message: 'Name and course are required.'
                });
            }

            const student = {
                id: nextId++,
                name: data.name,
                course: data.course
            };

            students.push(student);

            return sendJSON(res, 201, student);
        }

        // Routes that require a student ID
        if (match) {
            const id = Number(match[1]);
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: 'Student not found.'
                });
            }

            // GET one student
            if (method === 'GET') {
                return sendJSON(res, 200, students[index]);
            }

            // PUT: Update a student
            if (method === 'PUT') {
                const data = await readBody(req);

                if (!data || !data.name || !data.course) {
                    return sendJSON(res, 400, {
                        message: 'Name and course are required.'
                    });
                }

                students[index] = {
                    id: id,
                    name: data.name,
                    course: data.course
                };

                return sendJSON(res, 200, students[index]);
            }

            // DELETE a student
            if (method === 'DELETE') {
                students.splice(index, 1);

                return sendJSON(res, 200, {
                    message: 'Student deleted successfully.'
                });
            }

            return sendJSON(res, 405, {
                message: 'Method not allowed.'
            });
        }

        // Invalid endpoint
        return sendJSON(res, 404, {
            message: 'Endpoint not found.'
        });

    } catch (error) {
        return sendJSON(res, 400, {
            message: 'Invalid request or JSON data.'
        });
    }
}

// Create the server with middleware
const server = http.createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            handleRequest(req, res);
        });
    });
});

// Start the server
server.listen(PORT, () => {
    console.log('===== N6 MIDDLEWARE API =====');
    console.log('Name: Abalos, Christian James S.');
    console.log('Section: IV-BSIT-C');
    console.log(`Server running at http://localhost:${PORT}`);
});
