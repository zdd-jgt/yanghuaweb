import { relations } from "drizzle-orm";
import {
  pgTable,
  serial,
  text,
  jsonb,
  timestamp,
  integer,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export const flower = pgTable("flower", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  difficulty: text("difficulty").notNull(),
  light: text("light").notNull(),
  water: text("water").notNull(),
  temperature: text("temperature").notNull(),
  description: text("description").notNull(),
  image: text("image"),
  tips: jsonb("tips").default([]).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const favorite = pgTable(
  "favorite",
  {
    id: serial("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    flowerId: integer("flower_id")
      .notNull()
      .references(() => flower.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("favorite_user_id_flower_id_unique").on(
      table.userId,
      table.flowerId,
    ),
  ],
);

export const flowerRelations = relations(flower, ({ many }) => ({
  favorites: many(favorite),
}));

export const favoriteRelations = relations(favorite, ({ one }) => ({
  user: one(user, {
    fields: [favorite.userId],
    references: [user.id],
  }),
  flower: one(flower, {
    fields: [favorite.flowerId],
    references: [flower.id],
  }),
}));
