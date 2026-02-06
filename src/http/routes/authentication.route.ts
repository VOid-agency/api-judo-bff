import { z } from "zod";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { signIn } from "../../use-cases/authentication/singIn";
import { handleError } from "../../common/errors/customized.error";
import { authenticationReqSchema } from "../../use-cases/authentication/const/authentication-zod-schema.req";
import { logout } from "../../use-cases/authentication/logout";
import { decodeAuthToken } from "../../utils/decode-auth-token.util";

export const authenticationRoute: FastifyPluginAsyncZod = async (app) => {
  app.post(
    "/",
    {
      schema: {
        summary: "authenticate user",
        tags: ["Auth"],
        body: authenticationReqSchema,
        response: {
          201: z.object({ access_token: z.string() }),
        },
      },
    },
    async (request, reply) => {
      try {
        const { email, password } = request.body;
        const response = await signIn({
          email,
          password,
        });

        return reply.code(201).send(response);
      } catch (error) {
        handleError(error);
      }
    },
  );
  app.delete(
    "/",
    {
      schema: {
        summary: "logout user",
        tags: ["Auth"],
        headers: z.object({
          authorization: z
            .string()
            .regex(/^Bearer\s.+$/, "Authorization must be a Bearer token"),
        }),
        response: {
          204: z.void(),
        },
      },
    },
    async (request, reply) => {
      try {
        const user = decodeAuthToken(request.headers.authorization);
        await logout(user);
        return reply.code(204).send();
      } catch (error) {
        handleError(error);
      }
    },
  );
};
