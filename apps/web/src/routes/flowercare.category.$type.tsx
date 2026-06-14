import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router";

import type { Flower } from "@/components/flower/flower-card";
import { trpc } from "@/utils/trpc";
import FlowerCard from "@/components/flower/flower-card";
import FlowerGrid from "@/components/flower/flower-grid";
import CategoryNav from "@/components/flower/category-nav";
import Loader from "@/components/loader";

import type { Route } from "./+types/flowercare.category.$type";
import { CATEGORY_TYPE_MAP, normalizeFlower } from "@/utils/flowercare";
import { useCallback } from "react";

function getDbType(param?: string): string {
  if (!param) return "";
  return CATEGORY_TYPE_MAP[param] ?? param;
}

function getCategoryLabel(param?: string): string {
  if (!param) return "分类";
  return CATEGORY_TYPE_MAP[param] ?? param;
}

export function meta({ params }: Route.MetaArgs) {
  const title = getCategoryLabel(params.type);
  return [
    { title: `${title} - FlowerCare` },
    { name: "description", content: `浏览${title}花卉` },
  ];
}

export default function FlowerCategoryPage() {
  const { type } = useParams();
  const navigate = useNavigate();

  const dbType = getDbType(type);
  const {
    data: flowers,
    isLoading,
    isError,
    error,
  } = useQuery(trpc.flower.getByCategory.queryOptions({ type: dbType }));

  const categoryLabel = getCategoryLabel(type);

  const handleCategoryChange = useCallback((newType: string) => {
    if (newType === "all") {
      navigate("/flowercare");
    } else {
      navigate(`/flowercare/category/${newType}`);
    }
  }, [navigate]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6">
        <h1 className="mb-4 text-2xl font-bold">{categoryLabel}</h1>
        <CategoryNav activeType={type} onSelect={handleCategoryChange} />
      </header>

      <main>
        {isLoading ? (
          <Loader />
        ) : isError ? (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <p className="text-sm text-destructive">{error.message}</p>
            <Link to="/" className="text-sm text-primary underline">
              返回首页
            </Link>
          </div>
        ) : !flowers || flowers.length === 0 ? (
          <div className="flex items-center justify-center py-16 text-sm text-muted-foreground">
            该分类暂无花卉
          </div>
        ) : (
          <FlowerGrid>
            {flowers.map((flower) => (
              <FlowerCard key={flower.id as number} flower={normalizeFlower(flower as Record<string, unknown>)} />
            ))}
          </FlowerGrid>
        )}
      </main>
    </div>
  );
}
