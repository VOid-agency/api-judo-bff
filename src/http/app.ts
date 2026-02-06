import fastify from "fastify";
import fastifyCors from "@fastify/cors";
import { fastifySwaggerUi } from "@fastify/swagger-ui";
import { fastifySwagger } from "@fastify/swagger";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";

/** API-ROUTES */
import { authenticationRoute } from "./routes/authentication.route";
import { usersRoute } from "./routes/users.route";

export const app = fastify().withTypeProvider<ZodTypeProvider>();

app.register(fastifyCors, {
  origin: "*",
  methods: "*",
  allowedHeaders: "Content-Type,Authorization",
  exposedHeaders: "Authorization",
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "judo-bff",
      version: "1.0.1",
    },
    tags: [
      { name: "Auth", description: "Authentication" },
      { name: "Users", description: "Users" },
    ],
  },
  transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUi, {
  routePrefix: "/docs",
});

app.register(authenticationRoute, {
  prefix: "v1/auth",
});

app.register(usersRoute, {
  prefix: "v1/users",
});

app.ready(() => {
  console.log(app.printRoutes());
});
