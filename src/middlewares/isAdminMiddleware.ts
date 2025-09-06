import { Request, Response, NextFunction } from "express";

export const isAdminMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const currentUser = req.user as { id: string; role: string };
  if (currentUser.role !== "admin")
    return res.status(403).json({ error: "Admin access only" });

  next();
};
