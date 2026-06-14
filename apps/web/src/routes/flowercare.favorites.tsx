import { useMutation, useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { Link } from "react-router";

import type { Flower } from "@/components/flower/flower-card";
import { authClient } from "@/lib/auth-client";
import { trpc } from "@/utils/trpc";
import { normalizeFlower } from "@/utils/flowercare";
import FlowerCard from "@/components/flower/flower-card";
import FlowerGrid from "@/components/flower/flower-grid";
import Loader from "@/components/loader";
import { Button } from "@2dAgentView1/ui/components/button";

export default function FavoritesPage() {
  const { data: session, isPending: authPending } = authClient.useSession();

  const favorites = useQuery({
    ...trpc.flower.getFavorites.queryOptions(),
    enabled: !!session,
  });

  const toggleFavorite = useMutation(
    trpc.flower.toggleFavorite.mutationOptions({
      onSuccess: () => {
        favorites.refetch();
      },
      onError: () => {
        favorites.refetch();
      },
    }),
  );

  // 1. Auth loading
  if (authPending) {
    return <Loader />;
  }

  // 2. Not logged in
  if (!session) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">请先登录</p>
          <div>
            <Link
              to="/login"
              className="text-sm text-primary underline-offset-4 hover:underline"
            >
              去登录
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Loading
  if (favorites.isLoading) {
    return <Loader />;
  }

  // 4. Error
  if (favorites.isError) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center space-y-3">
          <p className="text-sm text-destructive">
            {favorites.error.message ?? "加载收藏列表失败"}
          </p>
          <Button variant="outline" size="sm" onClick={() => favorites.refetch()}>
            重试
          </Button>
        </div>
      </div>
    );
  }

  // 5. Empty
  if (!favorites.data || favorites.data.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            还没有收藏花卉，去首页看看吧
          </p>
          <div>
            <Link
              to="/flowercare"
              className="text-sm text-primary underline-offset-4 hover:underline"
            >
              去首页
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 6. Normal
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">我的收藏</h1>
      <FlowerGrid>
        {favorites.data.map((flower) => {
          const f = normalizeFlower(flower as Record<string, unknown>);
          return (
            <div key={f.id} className="relative">
              <FlowerCard flower={f} />
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute right-2 top-2 bg-background/60 backdrop-blur-sm hover:bg-background/90"
                onClick={() =>
                  toggleFavorite.mutate({ flowerId: Number(f.id) })
                }
                disabled={toggleFavorite.isPending}
                aria-label={`取消收藏 ${f.name}`}
              >
                <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" />
              </Button>
            </div>
          );
        })}
      </FlowerGrid>
    </div>
  );
}
