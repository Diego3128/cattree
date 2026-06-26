import { Request, Response } from "express";
import { User } from "../models/User.model";
import { BcryptAdapter } from "../config/adapters/bcryptjs.adapter";
import { Slug } from "../config/adapters/slug.adapter";
import { ColoredLog } from "../config/adapters/colors.adapter";
import { RegisterUserDTO } from "../dtos/auth/register-user.dto";
import { LoginUserDTO } from "../dtos/auth/login-user.dto";
import { JWTAdapter } from "../config/adapters/jwt.adapter";
import { UserResponseDto } from "../dtos/auth/user-response.dto";
import { AuthenticatedRequest } from "../config/types/express";

// simple controller
export class AppHandler {
  registerNewUser = async (req: Request, res: Response) => {
    const registerBody = RegisterUserDTO.createObject(req.body);
    console.log({ registerBody });
    // matchedData method extracts ONLY the validated keys.
    const { email, handle, name, password } = registerBody;
    try {
      const handleSlug = Slug.slug(handle);

      const hashedPassword = await BcryptAdapter.hashPassword(password);

      const user = new User({
        email,
        name,
        password: hashedPassword,
        handle: handleSlug,
      });

      await user.save();

      return res.status(201).json({ message: "User created successfully" });
    } catch (error) {
      ColoredLog.error(error);
      return res.status(500).json({ message: "Sever error. Try again" });
    }
  };

  loginUser = async (req: Request, res: Response) => {
    const loginBody = LoginUserDTO.createObject(req.body);
    const { email, password } = loginBody;
    try {
      const userExists = await User.findOne({ email: email });
      if (!userExists)
        return res
          .status(404)
          .json({ message: `The email ${email} is not registered` });

      const validMatch = await BcryptAdapter.checkPassword(
        password,
        userExists.password,
      );

      if (!validMatch)
        return res.status(401).json({ message: `Invalid credentials` });

      const jwt = JWTAdapter.generateJWT({ id: userExists.id });

      return res
        .status(200)
        .json({ message: "User logged in successfully", jwt });
    } catch (error) {
      ColoredLog.error(error);
      return res.status(500).json({ message: "Sever error. Try again" });
    }
  };

  getUser = async (req: AuthenticatedRequest, res: Response) => {
    const user = req.user;
    return res.status(200).json({user});
  };
}