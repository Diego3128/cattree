import { CorsOptions } from "cors";
import { environments } from "../envs/environments";

export const corsOptions: CorsOptions = {
  origin: (requestOrigin, callback) => {
    console.log({furl: environments.FRONTED_URL});
    if (requestOrigin === environments.FRONTED_URL) {
      callback(null, true);
    } else {
      callback(new Error(`Invalid origin '${requestOrigin}'`));
    }
  },
};
