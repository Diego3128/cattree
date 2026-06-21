import mongoose, { Schema } from "mongoose";


export interface IUser {
    name: string;
    email: string;
    password: string;
    handle: string;
};

// Define schema shape and validators
const userSchema = new Schema({
    handle: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true
    },
    name: {
        type: String,
        required: true,
        trim: true,
        maxLength: [30, 'Name should me equal or less than 30 characters']
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        maxLength: [60, 'Email should me equal or less than 60 characters']
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minLength: [8, 'Password must be at least 8 characters long']
    }
});

//create and export model
export const User = mongoose.model<IUser>("User", userSchema);