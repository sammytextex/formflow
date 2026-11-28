
import { z } from "zod";

// Shared validation rules for submission fields
const submissionFields = {
    name: z.string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(100, "Name cannot exceed 100 characters"),

    email: z.string()
        .trim()
        .email("Please provide a valid email address")
        .max(255, "Email cannot exceed 255 characters"),

    message: z.string()
        .trim()
        .min(1, "Message cannot be empty")
        .max(5000, "Message cannot exceed 5000 characters")
};

// POST: All three fields are required
export const createSubmissionSchema = z.object(
    submissionFields
).strict();

// PUT: All three fields are required
export const updateSubmissionSchema = z.object(
    submissionFields
).strict();

// PATCH: At least one field is required
export const patchSubmissionSchema = z.object(
    submissionFields
)
.partial()
.strict()
.refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "At least one field is required for update"
    }
);
