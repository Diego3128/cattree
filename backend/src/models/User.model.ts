import mongoose, { Schema, Document } from "mongoose";

//extend from document to inherit methods
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  handle: string;
  description: string;
  image: string;
  links: string; //links as a string like: '['link-1.com', 'link-2.com'...]'
}

// Define schema shape and validators
const userSchema = new Schema({
  handle: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    lowercase: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxLength: [30, "Name should me equal or less than 30 characters"],
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    maxLength: [60, "Email should be equal or less than 60 characters"],
  },
  password: {
    type: String,
    required: true,
    trim: true,
    minLength: [8, "Password must be at least 8 characters long"],
  },
  description: {
    type: String,
    required: false,
    default: "",
    maxLength: [300, "Description should be equal or less than 300 characters"],
  },
  image: {
    type: String,
    required: false,
  },
  links: {
    type: String,
    default: "[]"
  },
});

//create and export model
export const User = mongoose.model<IUser>("User", userSchema);
