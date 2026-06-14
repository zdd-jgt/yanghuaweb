import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import CategoryNav from "@/components/flower/category-nav";
import type { Category } from "@/components/flower/category-nav";
import FlowerCard from "@/components/flower/flower-card";
import type { Flower } from "@/components/flower/flower-card";
import FlowerGrid from "@/components/flower/flower-grid";
import SearchBar from "@/components/flower/search-bar";
import { trpc } from "@/utils/trpc";
import {
  CATEGORY_TYPE_MAP,
  REVERSE_CATEGORY_TYPE_MAP,
  normalizeFlower,
} from "@/utils/flowercare";

const CATEGORIES: Category[] = Object.entries(CATEGORY_TYPE_MAP).map(
  ([type, label]) => ({ type, label }),
);

export default function FlowercareIndex() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const hasSearch = searchQuery.trim().length > 0;
  const hasCategory = activeCategory !== null;

  // 根据搜索和分类状态选择合适的 API 查询
  const queryOptions = useMemo(() => {
    if (hasSearch) {
      return trpc.flower.search.queryOptions({ query: searchQuery });
    }
    if (hasCategory) {
      return trpc.flower.getByCategory.queryOptions({ type: activeCategory });
    }
    return trpc.flower.getAll.queryOptions();
  }, [hasSearch, hasCategory, searchQuery, activeCategory]);

  const { data: flowers, isLoading, error } = useQuery(queryOptions);

  // 当同时有搜索词和分类筛选时，对搜索结果进行前端过滤
  const filteredFlowers = useMemo(() => {
    if (!flowers) return [];
    if (hasSearch && hasCategory) {
      return flowers.filter((flower) => flower.type === activeCategory);
    }
    return flowers;
  }, [flowers, hasSearch, hasCategory, activeCategory]);

  // 将 API 返回的花卉数据规范化，适配 FlowerCard 的 prop 类型
  const normalizedFlowers: Flower[] = useMemo(
    () => filteredFlowers.map((f) => normalizeFlower(f as Record<string, unknown>)),
    [filteredFlowers],
  );

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleCategorySelect = useCallback((type: string) => {
    if (type === "all") {
      setActiveCategory(null);
    } else {
      setActiveCategory(CATEGORY_TYPE_MAP[type] ?? type);
    }
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="mb-8">
        <CategoryNav
          categories={CATEGORIES}
          activeType={
            activeCategory
              ? REVERSE_CATEGORY_TYPE_MAP[activeCategory] ?? activeCategory
              : undefined
          }
          onSelect={handleCategorySelect}
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : error ? (
        <div className="flex items-center justify-center py-16 text-sm text-red-500">
          加载失败，请稍后重试
        </div>
      ) : (
        <FlowerGrid>
          {normalizedFlowers.map((flower) => (
            <FlowerCard key={flower.id} flower={flower} />
          ))}
        </FlowerGrid>
      )}
    </div>
  );
}
