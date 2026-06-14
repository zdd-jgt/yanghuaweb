import { Button } from "@2dAgentView1/ui/components/button";
import { cn } from "@2dAgentView1/ui/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Heart, Loader2, Sun, Droplets, Thermometer } from "lucide-react";
import { useNavigate, useParams, Link } from "react-router";

import { authClient } from "@/lib/auth-client";
import { trpc } from "@/utils/trpc";
import { DIFFICULTY_MAP, difficultyConfig, getFallbackImage } from "@/utils/flowercare";

import type { Route } from "./+types/flowercare.$id";

export function meta({}: Route.MetaArgs) {
  return [{ title: "花卉详情 - FlowerCare" }];
}

const FALLBACK_IMAGE = getFallbackImage(800, 450);

export default function FlowerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const flowerId = Number(id);

  // Auth session
  const { data: session, isPending: isAuthPending } = authClient.useSession();
  const isLoggedIn = !!session;

  // Fetch flower detail
  const {
    data: flower,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    ...trpc.flower.getById.queryOptions({ id: flowerId }),
    enabled: !Number.isNaN(flowerId),
  });

  // Check if favorited (only when logged in and flower is loaded)
  const {
    data: favoritedData,
    refetch: refetchFavorited,
  } = useQuery({
    ...trpc.flower.isFavorited.queryOptions({ flowerId }),
    enabled:
      isLoggedIn && !isAuthPending && !!flower && !Number.isNaN(flowerId),
  });
  const isFavorited = favoritedData?.favorited ?? false;

  // Toggle favorite mutation
  const toggleFavoriteMutation = useMutation(
    trpc.flower.toggleFavorite.mutationOptions({
      onSuccess: () => {
        refetchFavorited();
      },
      onError: () => {
        // Toast or inline error — silently retry by refetching state
        refetchFavorited();
      },
    }),
  );

  const handleToggleFavorite = () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    if (toggleFavoriteMutation.isPending) return;
    toggleFavoriteMutation.mutate({ flowerId });
  };

  // ---- Error / Empty States ----

  if (Number.isNaN(flowerId)) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="mb-2 text-lg font-semibold">无效的 ID</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          请求的花卉 ID 无效。
        </p>
        <Link to="/">
          <Button>返回首页</Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center pt-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="mb-2 text-lg font-semibold text-destructive">
          加载失败
        </h2>
        <p className="mb-4 text-sm text-muted-foreground">{error.message}</p>
        <Button onClick={() => refetch()}>重试</Button>
      </div>
    );
  }

  if (!flower) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="mb-2 text-lg font-semibold">花卉不存在</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          未找到该花卉，可能已被删除。
        </p>
        <Link to="/">
          <Button>返回首页</Button>
        </Link>
      </div>
    );
  }

  // ---- Normal Render ----

  const difficulty = difficultyConfig[DIFFICULTY_MAP[flower.difficulty] ?? flower.difficulty] ?? {
    label: flower.difficulty,
    className:
      "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  };

  const tips: string[] = Array.isArray(flower.tips) ? flower.tips : [];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* Image */}
      <div className="mb-8 overflow-hidden rounded-lg">
        <img
          src={flower.image || FALLBACK_IMAGE}
          alt={flower.name}
          className="aspect-video w-full object-cover"
          onError={(e) => {
            const target = e.currentTarget;
            if (target.src !== FALLBACK_IMAGE) {
              target.src = FALLBACK_IMAGE;
            }
          }}
        />
      </div>

      {/* Header: name + badges + favorite button */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h1 className="mb-3 text-3xl font-bold">{flower.name}</h1>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                difficulty.className,
              )}
            >
              {difficulty.label}
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
              {flower.type}
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleToggleFavorite}
          disabled={toggleFavoriteMutation.isPending}
          aria-label={isFavorited ? "取消收藏" : "收藏"}
        >
          <Heart
            className={cn(
              "h-6 w-6 transition-colors",
              isFavorited
                ? "fill-red-500 text-red-500"
                : "text-gray-400",
            )}
          />
        </Button>
      </div>

      {/* Basic info cards: light, water, temperature */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg border p-4">
          <Sun className="h-5 w-5 text-amber-500" />
          <div>
            <p className="text-xs text-muted-foreground">光照</p>
            <p className="text-sm font-medium">{flower.light}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border p-4">
          <Droplets className="h-5 w-5 text-sky-500" />
          <div>
            <p className="text-xs text-muted-foreground">浇水</p>
            <p className="text-sm font-medium">{flower.water}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border p-4">
          <Thermometer className="h-5 w-5 text-orange-500" />
          <div>
            <p className="text-xs text-muted-foreground">温度</p>
            <p className="text-sm font-medium">{flower.temperature}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">描述</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {flower.description}
        </p>
      </div>

      {/* Tips */}
      {tips.length > 0 && (
        <div>
          <h2 className="mb-3 text-lg font-semibold">养护提示</h2>
          <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
            {tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
