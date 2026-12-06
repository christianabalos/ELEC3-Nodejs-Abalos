# ELEC 3 - Node.js Programming

**Name:** Abalos, Christian James S.  
**Section:** IV-BSIT-C  
**Course:** ELEC 3 - Node.js Programming

## Set 1 Activities

### N1 - Project Setup and Package Management
Node.js and npm setup, dependency installation, npm scripts, and Lodash example.

Run from `set1/n1-setup`:
```powershell
npm install
npm start
```

[View N1 folder](set1/n1-setup)

![N1 Output](set1/n1-setup/screenshots/n1_npm_start.png)

### N2 - Modular Calculator
Custom modules with CommonJS exports/imports, arithmetic operations, and validation.

Run from repository root:
```powershell
node set1/n2-calculator/index.js add 12 8
node set1/n2-calculator/index.js average 12 8 10
```

[View N2 folder](set1/n2-calculator)

![N2 Output](set1/n2-calculator/screenshots/n2_operations.png)

### N3 - File Manager with fs and path
Command-line file operations with safe file names and an included `files` folder.

Run from repository root:
```powershell
node set1/n3-file-manager/index.js create notes.txt "Hello"
node set1/n3-file-manager/index.js list
```

[View N3 folder](set1/n3-file-manager)

![N3 Output](set1/n3-file-manager/screenshots/n3_list.png)


## Set 2 Activities

### N4 - Basic HTTP Server

A basic Node.js HTTP server with Home, About, Contact,
and 404 pages.

Run:
`node set2/n4-server/index.js`

URL: http://localhost:8000

[View N4 Folder](set2/n4-server)
![N4 Output](set2/n4-server/screenshots/n4_home.png)

[Home](set2/n4-server/screenshots/n4_home.png) |
[About](set2/n4-server/screenshots/n4_about.png) |
[Contact](set2/n4-server/screenshots/n4_contact.png) |
[404 Page](set2/n4-server/screenshots/n4_404.png)

### N5 - REST-style API

A student REST API supporting CRUD operations using
an in-memory array and JSON responses.

Run:
`node set2/n5-api/index.js`

URL: http://localhost:8001/api/students

[View N5 Folder](set2/n5-api) |
[API Documentation](set2/n5-api/README.md)
![N5 Output](set2/n5-api/screenshots/n5_headers.png)

### N6 - Middleware and API Testing

An extended version of N5 with logger middleware,
JSON middleware, and Postman API testing.

Run:
`node set2/n6-middleware/index.js`

URL: http://localhost:8002/api/students

[View N6 Folder](set2/n6-middleware)
![N6 Output](set2/n6-middleware/screenshots/n6_logger.png)

[GET All](set2/n6-middleware/screenshots/n6_get_all.png) |
[GET by ID](set2/n6-middleware/screenshots/n6_get_by_id.png) |
[POST](set2/n6-middleware/screenshots/n6_post.png) |
[PUT](set2/n6-middleware/screenshots/n6_put.png) |
[DELETE](set2/n6-middleware/screenshots/n6_delete.png) |
[Headers](set2/n6-middleware/screenshots/n6_headers.png) |
[Logger](set2/n6-middleware/screenshots/n6_logger.png)

[Written Explanation](set2/n6-middleware/N6_answers.docx)
