import z from "zod";

export const authenticationReqSchema = z.object({
  email: z.string(),
  password: z.string(),
});
