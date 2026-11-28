
import express from "express";

import {
    createSubmission,
    getAllSubmissions,
    updateSubmission,
    patchSubmission,
    deleteSubmission
} from "../controllers/submission.controller.js";

import validate from "../middleware/validate.middleware.js";
import validateId from "../middleware/validate-id.middleware.js";

import {
    createSubmissionSchema,
    updateSubmissionSchema,
    patchSubmissionSchema
} from "../validators/submission.validation.js";

const router = express.Router();

// Create a submission
router.post("/", validate(createSubmissionSchema), createSubmission);

// Retrieve all submissions
router.get("/", getAllSubmissions);

// Fully update a submission
router.put("/:id", validateId, validate(updateSubmissionSchema), updateSubmission);

router.patch("/:id", validateId, validate(patchSubmissionSchema), patchSubmission);

router.delete("/:id", validateId, deleteSubmission);

export default router;
