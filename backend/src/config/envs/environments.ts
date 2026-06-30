import { config } from "dotenv";
import { get } from "env-var"
import { ColoredLog } from "../adapters/colors.adapter";

config({ quiet: true }); //Load .env file into process.env

export const environments = {
    MONGO_URI: get("MONGODB_CONNECTION_STRING").required().asUrlString(),
    FRONTED_URL: get("FRONTED_URL").required().asString(),
    JWT_SECRET: get("JWT_SECRET").required().asString(),
    DB_NAME: get("DB_NAME").required().asString(),
    PORT: get("PORT").required().asPortNumber(),
    PROD: get("PROD").required().asBool(),
    CLOUDINARY_CLOUD_NAME: get("CLOUDINARY_CLOUD_NAME").required().asString(),
    CLOUDINARY_API_KEY: get("CLOUDINARY_API_KEY").required().asString(),
    CLOUDINARY_API_SECRET: get("CLOUDINARY_API_SECRET").required().asString(),

};
if (!environments.PROD) {
    ColoredLog.info(JSON.stringify(environments));
}