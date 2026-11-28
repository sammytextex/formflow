
const validateId = (req, res, next) => {
    const { id } = req.params;

    // Check that the ID contains only positive whole-number digits
    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid submission ID"
        });
    }

    next();
};

export default validateId;
