import type { Request, Response, NextFunction } from "express";
declare const protect: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default protect;
//# sourceMappingURL=authware.d.ts.map