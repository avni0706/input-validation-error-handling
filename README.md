# Input Validation and Error Handling API

A simple REST API built using Node.js, Express.js, and Zod.

## Features

- Validates student data using Zod.
- Checks student name, age, and email.
- Returns clear JSON validation errors.
- Uses a centralized error-handling middleware.
- Handles malformed JSON requests.
- Prevents stack traces from being exposed in API responses.

## Technologies Used

- Node.js
- Express.js
- Zod

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Run the Server

```bash
node server.js
```

Server runs at:

`http://localhost:3000`

## API Endpoint

### POST /students

Accepts student information in JSON format.

Example valid request:

```json
{
  "name": "Cherry",
  "age": 20,
  "email": "cherry@gmail.com"
}
```

Example successful response:

```json
{
  "success": true,
  "message": "Student created successfully",
  "student": {
    "name": "Cherry",
    "age": 20,
    "email": "cherry@gmail.com"
  }
}
```

Invalid requests return HTTP 400 with JSON error details.

## Error Handling

A centralized Express error handler manages validation errors, malformed JSON, and unexpected server errors.