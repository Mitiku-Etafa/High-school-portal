import { Request, Response, NextFunction } from "express";

export const checkPermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // In a real application, you would check the user's role/permissions
    // against the required permission from the database or JWT claims.
    console.log(`Checking permission: ${permission} for user`);
    next();
  };
};

export const roles = {
  ADMIN: "admin",
  TEACHER: "teacher",
  STUDENT: "student",
  PARENT: "parent",
};
