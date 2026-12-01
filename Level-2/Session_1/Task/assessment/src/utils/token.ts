import jsonwebtoken from "jsonwebtoken";
import jwt from "jsonwebtoken";
export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}
// Done
export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
  const maxAge=60*60;
  return jwt.sign({payload},process.env.JWT_SECRET as string,{expiresIn:maxAge});
  throw new Error("Not implemented");
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  // TODO: throw if invalid/expired
  return jwt.verify(token,process.env.JWT_SECRET as string) as TokenPayload;

  throw new Error("Not implemented");
};
