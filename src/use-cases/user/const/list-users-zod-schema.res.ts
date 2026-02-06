import z from "zod";

export const listUsersResSchema = z.array(
  z.object({
    name: z.string(),
    email: z.string(),
    realm: z.string(),
  }),
);
