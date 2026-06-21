import mongoose from "mongoose";
import { environments } from "../envs/environments";
import { ColoredLog } from "../adapters/colors.adapter";



interface ConnectionOptions {
    connection_uri: string;
    db_name: string;
}

export class MongoDatabase {
    static async connectToDB(options: ConnectionOptions) {
        const { connection_uri, db_name } = options;
        try {
            const connection = await mongoose.connect(connection_uri, { dbName: db_name });
            const mongoUrl = `${connection.connection.host}:${connection.connection.port}`
            ColoredLog.success("MongoDB connected: " + mongoUrl);
        } catch (error) {
            ColoredLog.error("Error connecting to database");
            console.log(error);
            process.exit(1); //terminate process
        }
    }

}