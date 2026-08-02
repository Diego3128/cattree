import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";
import { isValidSlug } from "../utils";

export class UserProfileValidator {
  static updateProfileInfoRules = [
    body("handle")
      .trim()
      .toLowerCase()
      .notEmpty()
      .withMessage("The handle is required")
      .isLength({ max: 30 })
      .withMessage("The handle must be less or equal than 30 characters")
      .custom(async (value) => {
        //throw, false, reject in order to reject request
        if (!isValidSlug(value))
          throw new Error(
            `The handle can only contain letters (a-z), numbers (0-9), hyphens (-), and underscores ( _ ).`,
          );
      })      ,
    body("name")
      .trim()
      .toLowerCase()
      .notEmpty()
      .withMessage("The name is required")
      .isLength({ max: 30 })
      .withMessage("The name must be less or equal than 30 characters"),
    body("description")
      .notEmpty()
      .withMessage("The description is required")
      .isLength({ max: 300 })
      .withMessage("The description must be less or equal than 300 characters"),
  ];

  /**
   * Checks the rules defined in updateProfileInformationRules
   * On failure an error response is sent.
   * On success the next function is called.
   */
  static checkValidationErrors = (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const errors = validationResult(req);
    // console.log({errors: errors.array()});
    if (!errors.isEmpty())
      return res
        .status(400)
        .json({ message: `Invalid data`, errors: errors.array() });
    next();
  };
}
