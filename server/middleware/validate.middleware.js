export const validate = (schema) => (req, res, next) => {
    try {
        req.body = schema.parse(req.body);
        next();
    } catch (error) {
        const formattedErrors = error.errors.map((err) => ({
            field: err.path[0],
            message: err.message,
        }));

        return res.status(400).json({
            success: false,
            errors: formattedErrors,
        });
    }
};