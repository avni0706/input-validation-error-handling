const express = require('express');
const { z } = require('zod');

const app = express();

app.use(express.json());

// Student validation schema
const studentsSchema = z.object({
    name: z.string().min(2, "Name must have at least 2 characters"),
    age: z.number().min(1).max(100),
    email: z.string().email("Please enter a valid email address")
});

// POST route
app.post('/students', (req, res, next) => {

    const result = studentsSchema.safeParse(req.body);

    if (!result.success) {
        const error = new Error("Validation failed");
        error.status = 400;
        error.details = result.error.issues;

        return next(error);
    }

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        student: result.data
    });

});

// Central error handler
app.use((err, req, res, next) => {

    console.error(err.message);

    const statusCode = err.status || 500;

    const response = {
        success: false,
        error: err.message === "Validation failed"
            ? "Invalid student data"
            : statusCode === 400
                ? "Invalid JSON request body"
                : "Internal server error"
    };

    if (err.details) {
        response.details = err.details;
    }

    res.status(statusCode).json(response);

});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});