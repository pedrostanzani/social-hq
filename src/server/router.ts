import { OpenAPIHono } from "@hono/zod-openapi";
import friendsRouter from "@/server/modules/friends/friends.router";

const router = new OpenAPIHono().route("/friends", friendsRouter);

export default router;
