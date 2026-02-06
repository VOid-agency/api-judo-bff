import { z } from "zod";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { handleError } from "../../common/errors/customized.error";
import { listUsersResSchema } from "../../use-cases/user/const/list-users-zod-schema.res";
import { decodeAuthToken } from "../../utils/decode-auth-token.util";
import { listUsers } from "../../use-cases/user/list-users";

export const usersRoute: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/",
    {
      schema: {
        summary: "list all users",
        tags: ["Users"],
        headers: z.object({
          authorization: z
            .string()
            .regex(/^Bearer\s.+$/, "Authorization must be a Bearer token"),
        }),
        response: {
          200: listUsersResSchema,
          403: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request) => {
      try {
        const user = decodeAuthToken(request.headers.authorization);
        return await listUsers(user);
      } catch (error) {
        handleError(error);
      }
    },
  );
};
