import { Request, Response, NextFunction } from "express";
import { ColoredLog } from "../adapters/colors.adapter";

export class URLInformation {
    static printReqFullUrl(req: Request, res: Response, next: NextFunction) {
        // 1. Get the path and query string (e.g., "/search?item=book")
        const relativeUrl = req.originalUrl;
        // 2. Get the path only, ignoring queries (e.g., "/search")
        const pathOnly = req.path;
        // 3. Construct the absolute full URL (e.g., "http://localhost:3000/search?item=book")
        const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
        ColoredLog.warn(fullUrl);
        next();
    };
}