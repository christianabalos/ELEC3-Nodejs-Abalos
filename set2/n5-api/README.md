
# N5 - REST-style Student API

Name: Abalos, Christian James S.
Section: IV-BSIT-C
Subject: ELEC 3 - Node.js

## Description

A simple REST-style API using the built-in Node.js HTTP module.
It manages student records stored in an in-memory array
and supports CRUD operations with JSON responses.

## How to Run

From the repository root:

`node set2/n5-api/index.js`

Base URL: http://localhost:8001

## API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/students | Retrieve all students | 200 |
| GET | /api/students/:id | Retrieve one student | 200 |
| POST | /api/students | Add a student | 201 |
| PUT | /api/students/:id | Update a student | 200 |
| DELETE | /api/students/:id | Delete a student | 200 |

## Sample JSON Request

For POST and PUT:

```json
{
  "name": "Angelyn Avalos",
  "course": "BSIT"
}
```

## Error Handling

- 400 - Invalid request or JSON data
- 404 - Student or endpoint not found
- 405 - Method not allowed for an existing student ID

## Notes

The API starts with three sample student records.
Student IDs automatically increment.
All data resets when the server restarts.

All five endpoints were successfully tested.
