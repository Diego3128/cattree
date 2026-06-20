import { MongoDatabase } from "./config/db/mongo-database";
import { environments } from "./config/envs/environments";
import { Server } from "./server";
import { AppRouter } from "./router";

const { MONGO_URI, PORT, PROD, DB_NAME } = environments;

(async () => {

    await MongoDatabase.connectToDB({ connection_uri: MONGO_URI, db_name: DB_NAME });

    const routes = new AppRouter().routes;

    const server = new Server({
        PUBLIC_PATH: "public",
        PORT: PORT,
        ROUTES: routes
    });

    server.start();

})()