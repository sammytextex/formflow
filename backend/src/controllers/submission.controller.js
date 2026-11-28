import pool from "../config/database.js";

// Handle new form submissions
export const createSubmission = async (req, res, next) => {
    try {
        const { name, email, message } = req.body;

        const result = await pool.query(
            `INSERT INTO submissions (name, email, message)
             VALUES ($1, $2, $3)
             RETURNING id, name, email, message, created_at`,
            [name, email, message]
        );

        res.status(201).json({
            success: true,
            message: "Submission received successfully",
            data: result.rows[0]
        });

   } catch (error) {
    next(error);
}
};

// Retrieve all submissions
export const getAllSubmissions = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT id, name, email, message, created_at
             FROM submissions
             WHERE deleted_at IS NULL
             ORDER BY created_at DESC`
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
    next(error);
}
};

// Update an existing submission (PUT)
export const updateSubmission = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, message } = req.body;

        // Ensure all required fields are provided
        if (
            name === undefined ||
            email === undefined ||
            message === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email, and message are required"
            });
        }

        const result = await pool.query(
            `UPDATE submissions
             SET name = $1, email = $2, message = $3
             WHERE id = $4
             AND deleted_at IS NULL
             RETURNING id, name, email, message, created_at, updated_at`,
            [name, email, message, id]
        );
        // Check whether the submission exists
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Submission not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Submission updated successfully",
            data: result.rows[0]
        });

    } catch (error) {
    next(error);
}
};

// Partially update an existing submission (PATCH)
export const patchSubmission = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, message } = req.body;

        // Collect only the fields provided
        const fields = [];
        const values = [];

        if (name !== undefined) {
            values.push(name);
            fields.push(`name = $${values.length}`);
        }

        if (email !== undefined) {
            values.push(email);
            fields.push(`email = $${values.length}`);
        }

        if (message !== undefined) {
            values.push(message);
            fields.push(`message = $${values.length}`);
        }

        // Ensure at least one field was provided
        if (fields.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one field is required for update"
            });
        }

        // Add the submission ID to the query values
        values.push(id);

        const result = await pool.query(
            `UPDATE submissions
             SET ${fields.join(", ")}
             WHERE id = $${values.length}
             AND deleted_at IS NULL
             RETURNING id, name, email, message, created_at, updated_at`,
            values
        );

        // Check whether the submission exists
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Submission not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Submission partially updated successfully",
            data: result.rows[0]
        });

    } catch (error) {
    next(error);
}
};

 // Soft-delete a submission
export const deleteSubmission = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `UPDATE submissions
             SET deleted_at = CURRENT_TIMESTAMP
             WHERE id = $1
             AND deleted_at IS NULL
             RETURNING id`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Submission not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Submission deleted successfully"
        });

    } catch (error) {
    next(error);
}
};
