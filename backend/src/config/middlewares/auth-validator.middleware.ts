import { Request, Response, NextFunction } from "express"
import { body, validationResult } from "express-validator"
import { User } from "../../models/User.model"
import { Slug } from "../adapters/slug.adapter";

export class AuthValidor {
    static registerValidationRules = [
        body('name')
            .trim()
            .toLowerCase()
            .notEmpty().withMessage("The name is required")
            .isLength({ max: 30 }).withMessage('The name must be less or equal to 30 characters'),
        body('email')
            .trim()
            .toLowerCase()
            .notEmpty().withMessage("The email is required")
            .isEmail().withMessage("The email is invalid")
            .isLength({ min: 3 }).withMessage('The email must be at least 3 characters long')
            .custom(async (value) => {
                //throw, false, reject in order to
                const userExists = await User.findOne({ email: value });
                if (userExists) throw new Error(`The email ${value} is already taken`)
            }),
        body('handle')
            .trim()
            .toLowerCase()
            .notEmpty().withMessage("The handle is required")
            .isLength({ max: 30 }).withMessage('The handle must be less or equal to 30 characters')
            .custom(async (value) => {
                //throw, false, reject in order to reject request
                const handleTaken = await User.findOne({ handle: Slug.slug(value) });
                if (handleTaken) throw new Error(`The handle ${value} is already taken`)
            }),
        body('password')
            .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
            .isLength({ max: 30 }).withMessage('Password must be less or equal to 30 characters')
    ]

    static loginValidationRules = [
        body('email')
            .trim()
            .toLowerCase()
            .notEmpty().withMessage("The email is required")
            .isEmail().withMessage("The email is invalid"),
        body('password')
            .notEmpty().withMessage("The password is required")
    ]

    /**
     * Checks the rules defined in registerValidationRules & loginValidationRules
     * On failure an error response is sent.
     * On success the next function is called.
     */
    static checkAuthValidationErrors = (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        // console.log({errors: errors.array()});
        if (!errors.isEmpty()) return res.status(400).json({ message: `Invalid data`, errors: errors.array() });
        next();
    }


}