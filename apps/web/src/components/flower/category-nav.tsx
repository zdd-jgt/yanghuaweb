import { Button } from "@2dAgentView1/ui/components/button";

export interface Category {
  type: string;
  label: string;
}

interface CategoryNavProps {
  categories?: Category[];
  activeType?: string;
  onSelect: (type: string) => void;
}

const DEFAULT_CATEGORIES: Category[] = [
  { type: "foliage", label: "观叶植物" },
  { type: "succulent", label: "多肉植物" },
  { type: "flowering", label: "开花植物" },
  { type: "indoor", label: "室内植物" },
  { type: "outdoor", label: "室外植物" },
];

function CategoryButton({
  category,
  isActive,
  onSelect,
}: {
  category: Category;
  isActive: boolean;
  onSelect: (type: string) => void;
}) {
  return (
    <Button
      variant={isActive ? "default" : "outline"}
      size="sm"
      onClick={() => onSelect(category.type)}
      aria-pressed={isActive}
    >
      {category.label}
    </Button>
  );
}

export default function CategoryNav({
  categories = DEFAULT_CATEGORIES,
  activeType,
  onSelect,
}: CategoryNavProps) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="花卉分类">
      <CategoryButton
        category={{ type: "all", label: "全部" }}
        isActive={!activeType || activeType === "all"}
        onSelect={onSelect}
      />
      {categories.map((category) => (
        <CategoryButton
          key={category.type}
          category={category}
          isActive={activeType === category.type}
          onSelect={onSelect}
        />
      ))}
    </nav>
  );
}
