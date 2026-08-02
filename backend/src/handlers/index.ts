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
import { formidable } from "formidable";
import cloudinary from "../config/plugins/cloudinary";
import { UUID } from "../config/adapters/uuid.adapter";
import { isValidSlug } from "../config/utils";

// simple controller
export class AppHandler {
  registerNewUser = async (req: Request, res: Response) => {
    const registerBody = RegisterUserDTO.createObject(req.body);
    // console.log({ registerBody });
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
    const formattedUser = UserResponseDto.fromModel(user);
    // console.log({user, formattedUser});
    return res.status(200).json({ user: formattedUser });
  };

  updateProfile = async (req: AuthenticatedRequest, res: Response) => {
    try {
      let {
        name,
        handle,
        description = "",
        links,
      }: {
        name: string;
        handle: string;
        description: string;
        links: string;
      } = req.body;

      if (!isValidSlug(handle)) {
        return res.status(400).json({message:"The handle can only contain letters, numbers, hyphens, and underscores"});
      }
      // Format handle. Handle already validated user-profile-validator.middleware.ts
      const handleSlug = Slug.slug(handle);
      // console.log({ handleSlug });

      const handleTaken = await User.findOne({ handle: handleSlug });
      if (handleTaken && handleTaken.email !== req.user.email) {
        const error = new Error("Handle already taken");
        return res.status(409).json({ message: error.message });
      }
      //update user
      req.user.name = name;
      req.user.handle = handleSlug;
      req.user.description = description;
      req.user.links = links; // "links" is already an stringified array
      const updatedUser = await req.user.save();
      const formattedUser = UserResponseDto.fromModel(updatedUser);

      return res.status(200).json({ user: formattedUser });
    } catch (error) {
      // console.log(error);
      const err = new Error("Error updating profile information");
      return res.status(500).json({ message: err.message });
    }
  };

  uploadProfilePic = (req: AuthenticatedRequest, res: Response) => {
    const user = req.user;
    try {
      const form = formidable({ multiples: false });

      form.parse(req, (err, fields, files) => {
        if (err) {
          return res.status(400).json({ message: "Error parsing form data." });
        }

        const imgFile = files.image?.at(0) ?? null;

        if (!imgFile)
          return res.status(400).json({ message: "No image attached" });

        const mimeType = imgFile.mimetype;

        if (mimeType.split("/").at(0) !== "image") {
          return res
            .status(400)
            .json({ message: "The file needs to be an image" });
        }

        const imgFilePath = imgFile.filepath;

        // upload using clodinary
        cloudinary.uploader.upload(
          imgFilePath,
          { filename_override: UUID.generateUUID(), use_filename: true },
          async (clodErr, result) => {
            // console.log({ err, result });
            if (clodErr) {
              return res
                .status(500)
                .json({ message: "Error saving the image in the server" });
            }

            if (result) {
              //attach to the active user
              user.image = result.secure_url;
              await user.save();

              return res.status(200).json({
                message: "Image saved in the server",
                link: result.secure_url,
              });
            }

            return res.status(500).json({
              message:
                "An unexpected error ocurred while saving the image in the server",
            });
          },
        );
      });

      // return res.json("upload image");
    } catch (error) {
      const err = new Error("Error uploading profile picture");
      return res.status(500).json({ message: err.message });
    }
  };

  getUserByHandle = async (req: Request, res: Response) => {
    const { handle = null } = req.params;

    if (!handle)
      return res.status(400).json({ message: "Invalid handle", user: null });

    const user = await User.findOne({ handle: handle });

    if (!user)
      return res.status(404).json({ message: "User not found", user: null });

    const formattedUser = UserResponseDto.fromModel(user);

    const { email, ...userWithoutEmail } = formattedUser;

    return res
      .status(200)
      .json({ user: userWithoutEmail, message: "User found" });
  };

  isHandleAvailable = async (req: Request, res: Response) => {
    let handle = req.body?.handle ?? null;

    if (!handle)
      return res
        .status(400)
        .json({ message: "The handle is required", user: null });

    handle = Slug.slug(handle as string);

    const user = await User.findOne({ handle: handle });

    if (!user) {
      return res
        .status(200)
        .json({ message: `Handle '${handle}' available`, available: true });
    } else {
      return res
        .status(409)
        .json({
          message: `Handle '${handle}' already taken`,
          available: false,
        });
    }
  };
}
