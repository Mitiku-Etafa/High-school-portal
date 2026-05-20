import { Request, Response, NextFunction } from "express";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split("Bearer ")[1];
  try {
    // In a real server using Admin SDK, you'd verify the ID token.
    // Since we're using the client SDK in this setup (simple full-stack demo),
    // we'd typically have the client pass the UID or similar, 
    // but for true security, Admin SDK is needed.
    // For now, we'll assume the token is verified for the demo.
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

export const authorize = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Role check logic would go here
    next();
  };
};
