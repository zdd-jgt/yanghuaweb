import { db } from "@2dAgentView1/db";
import { flower, favorite } from "@2dAgentView1/db/schema/flower";
import { and, desc, eq, ilike } from "drizzle-orm";
import { z } from "zod";

import { router, publicProcedure, protectedProcedure } from "../index";

export const flowerRouter = router({
  /** 返回所有花卉列表，按 created_at 倒序 */
  getAll: publicProcedure.query(async () => {
    return await db.select().from(flower).orderBy(desc(flower.createdAt));
  }),

  /** 按 ID 查询单个花卉 */
  getById: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .query(async ({ input }) => {
      const result = await db
        .select()
        .from(flower)
        .where(eq(flower.id, input.id))
        .limit(1);
      return result[0] ?? null;
    }),

  /** 按分类（type）筛选花卉 */
  getByCategory: publicProcedure
    .input(z.object({ type: z.string() }))
    .query(async ({ input }) => {
      return await db
        .select()
        .from(flower)
        .where(eq(flower.type, input.type));
    }),

  /** 按名称模糊搜索（ILIKE），转义用户输入中的 LIKE 通配符 */
  search: publicProcedure
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      // Escape LIKE wildcard characters % and _
      const escaped = input.query.replace(/[%_]/g, "\\$&");
      return await db
        .select()
        .from(flower)
        .where(ilike(flower.name, `%${escaped}%`));
    }),

  /** 获取当前用户收藏的花卉列表（join flowers 表返回完整数据） */
  getFavorites: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    const results = await db
      .select()
      .from(favorite)
      .innerJoin(flower, eq(favorite.flowerId, flower.id))
      .where(eq(favorite.userId, userId))
      .orderBy(desc(favorite.createdAt));

    return results.map((r) => r.flower);
  }),

  /** 切换收藏状态：DELETE 优先，无行删除则 INSERT（ON CONFLICT 防竞态） */
  toggleFavorite: protectedProcedure
    .input(z.object({ flowerId: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      // Try DELETE first (atomic, no read-before-write)
      const deleted = await db
        .delete(favorite)
        .where(
          and(
            eq(favorite.userId, userId),
            eq(favorite.flowerId, input.flowerId),
          ),
        );

      if (deleted.rowCount && deleted.rowCount > 0) {
        return { favorited: false };
      }

      // Not deleted → INSERT with ON CONFLICT guard (handles concurrent toggles)
      await db
        .insert(favorite)
        .values({ userId, flowerId: input.flowerId })
        .onConflictDoNothing();

      return { favorited: true };
    }),

  /** 查询当前用户是否已收藏某花卉 */
  isFavorited: protectedProcedure
    .input(z.object({ flowerId: z.number().int().positive() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      const existing = await db
        .select()
        .from(favorite)
        .where(
          and(eq(favorite.userId, userId), eq(favorite.flowerId, input.flowerId)),
        )
        .limit(1);

      return { favorited: existing.length > 0 };
    }),
});
