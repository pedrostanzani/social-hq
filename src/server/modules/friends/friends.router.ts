import { z, createRoute } from "@hono/zod-openapi";

import { prisma } from "@/lib/prisma";
import { newOpenAPIHono } from "@/server/lib/router";
// import { requireAuthentication } from "@/server/middleware";

const FriendSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  title: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  xProfile: z.string().nullable(),
  instagramProfile: z.string().nullable(),
});

const CreateFriendBodySchema = z.object({
  name: z.string().min(1),
  title: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  xProfile: z.string().optional(),
  instagramProfile: z.string().optional(),
});

const UpdateFriendBodySchema = z.object({
  name: z.string().min(1).optional(),
  title: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  xProfile: z.string().optional(),
  instagramProfile: z.string().optional(),
});

const ListFriendsRoute = createRoute({
  method: "get",
  path: "/",
  // middleware: [requireAuthentication] as const,
  responses: {
    200: {
      content: {
        "application/json": {
          schema: z.array(FriendSchema),
        },
      },
      description: "Success",
    },
  },
  summary: "List Friends",
  tags: ["Friends"],
});

const CreateFriendRoute = createRoute({
  method: "post",
  path: "/",
  // middleware: [requireAuthentication] as const,
  request: {
    body: {
      content: {
        "application/json": {
          schema: CreateFriendBodySchema,
        },
      },
      required: true,
    },
  },
  responses: {
    201: {
      content: {
        "application/json": {
          schema: FriendSchema,
        },
      },
      description: "Created",
    },
  },
  summary: "Create Friend",
  tags: ["Friends"],
});

const GetFriendRoute = createRoute({
  method: "get",
  path: "/{id}",
  // middleware: [requireAuthentication] as const,
  request: {
    params: z.object({ id: z.string().uuid() }),
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: FriendSchema,
        },
      },
      description: "Success",
    },
    404: {
      description: "Not Found",
    },
  },
  summary: "Get Friend",
  tags: ["Friends"],
});

const UpdateFriendRoute = createRoute({
  method: "put",
  path: "/{id}",
  // middleware: [requireAuthentication] as const,
  request: {
    params: z.object({ id: z.string().uuid() }),
    body: {
      content: {
        "application/json": {
          schema: UpdateFriendBodySchema,
        },
      },
      required: true,
    },
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: FriendSchema,
        },
      },
      description: "Updated",
    },
    404: {
      description: "Not Found",
    },
  },
  summary: "Update Friend",
  tags: ["Friends"],
});

const DeleteFriendRoute = createRoute({
  method: "delete",
  path: "/{id}",
  // middleware: [requireAuthentication] as const,
  request: {
    params: z.object({ id: z.string().uuid() }),
  },
  responses: {
    204: {
      description: "Deleted",
    },
  },
  summary: "Delete Friend",
  tags: ["Friends"],
});

const router = newOpenAPIHono()
  .openapi(ListFriendsRoute, async (ctx) => {
    const friends = await prisma.friend.findMany({
      where: { isDeleted: false },
      orderBy: { name: "asc" },
    });
    return ctx.json(friends, 200);
  })
  .openapi(CreateFriendRoute, async (ctx) => {
    const body = ctx.req.valid("json");
    const friend = await prisma.friend.create({
      data: {
        name: body.name,
        title: body.title ?? null,
        phone: body.phone ?? null,
        email: body.email ?? null,
        xProfile: body.xProfile ?? null,
        instagramProfile: body.instagramProfile ?? null,
      },
    });
    return ctx.json(friend, 201);
  })
  .openapi(GetFriendRoute, async (ctx) => {
    const { id } = ctx.req.valid("param");
    const friend = await prisma.friend.findFirst({ where: { id, isDeleted: false } });
    if (!friend) return ctx.json({ message: "Not Found" }, 404);
    return ctx.json(friend, 200);
  })
  .openapi(UpdateFriendRoute, async (ctx) => {
    const { id } = ctx.req.valid("param");
    const body = ctx.req.valid("json");
    try {
      const friend = await prisma.friend.update({
        where: { id },
        data: {
          name: body.name,
          title: body.title ?? null,
          phone: body.phone ?? null,
          email: body.email ?? null,
          xProfile: body.xProfile ?? null,
          instagramProfile: body.instagramProfile ?? null,
        },
      });
      return ctx.json(friend, 200);
    } catch {
      return ctx.json({ message: "Not Found" }, 404);
    }
  })
  .openapi(DeleteFriendRoute, async (ctx) => {
    const { id } = ctx.req.valid("param");
    try {
      await prisma.friend.update({ where: { id }, data: { isDeleted: true } });
      return ctx.body(null, 204);
    } catch {
      return ctx.json({ message: "Not Found" }, 404);
    }
  });

export default router;
