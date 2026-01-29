import { app, appPromise } from "../server/app";

export default async (req: any, res: any) => {
    await appPromise;
    app(req, res);
};
