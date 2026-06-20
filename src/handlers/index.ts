import { Request, Response } from "express";
import { User } from "../models/User.model";
import { BcryptAdapter } from "../config/adapters/bcryptjs.adapter";
import { Slug } from "../config/adapters/slug.adapter";
import { ColoredLog } from "../config/adapters/colors.adapter";
import { RegisterUserDTO } from "../dtos/register-user.dto";



// simple controller
export class AppHandler {

    registerNewUser = async (req: Request, res: Response) => {
        const registerBody = RegisterUserDTO.createObject(req.body);
        console.log({registerBody});
        // matchedData method extracts ONLY the validated keys.
        const { email, handle, name, password } = registerBody;
        try {
            const handleSlug = Slug.slug(handle);

            const hashedPassword = await BcryptAdapter.hashPassword(password);

            const user = new User({ email, name, password: hashedPassword, handle: handleSlug });

            await user.save();

            return res.status(201).json({ message: "User created successfully" });

        } catch (error) {
            ColoredLog.error(error);
            return res.status(500).json({ message: "Sever error. Try again" });
        }
    }


}