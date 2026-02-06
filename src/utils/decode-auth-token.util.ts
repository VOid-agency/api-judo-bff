import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface JwtPayload {
  id: string;
  name: string;
  email: string;
  realm: string;
  iat: number;
  exp: number;
}

export function decodeAuthToken(authorization?: string): JwtPayload {
  if (!authorization) {
    throw new Error("Authorization header not provided");
  }

  const [type, token] = authorization.split(" ");

  if (type !== "Bearer" || !token) {
    throw new Error("Invalid authorization format");
  }

  try {
    const decoded = jwt.verify(token, env.SECRET_KEY as string) as JwtPayload;

    return decoded;
  } catch {
    throw new Error("Invalid or expired token");
  }
}
