import { index, jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createId } from "@paralleldrive/cuid2";
import { pgEnum } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { createTable } from "./table";
export const realmEnum = pgEnum("type", ["member", "editor", "admin"]);

export const realms = createTable("realms", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  type: realmEnum("type").notNull(),
});

export const users = createTable("users", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  name: text("name").notNull(),
  email: text("email").notNull(),
  password: text("password").notNull(),
  realmId: text("realm_id")
    .references(() => realms.id)
    .notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const authentication = createTable(
  "authentication",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),

    accessToken: text("access_token").notNull().unique(),

    userId: text("user_id")
      .references(() => users.id)
      .notNull(),
    realmId: text("realm_id")
      .references(() => realms.id)
      .notNull(),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (t) => ({
    userIdIdx: index("authentication_user_id_idx").on(t.userId),
    expiresAtIdx: index("authentication_expires_at_idx").on(t.expiresAt),
    tokenIdx: index("authentication_access_token_idx").on(t.accessToken),
  }),
);
