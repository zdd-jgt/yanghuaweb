import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@2dAgentView1/ui/components/card";
import { cn } from "@2dAgentView1/ui/lib/utils";
import { Link } from "react-router";

import { difficultyConfig, getFallbackImage } from "@/utils/flowercare";

export interface Flower {
  id: string | number;
  name: string;
  type: string;
  difficulty: "easy" | "medium" | "hard";
  image?: string;
  description: string;
}

interface FlowerCardProps {
  flower: Flower;
}

const FALLBACK_IMAGE = getFallbackImage(300, 200);

export default function FlowerCard({ flower }: FlowerCardProps) {
  const difficulty = difficultyConfig[flower.difficulty] ?? difficultyConfig.medium;

  return (
    <Link to={`/flowercare/${flower.id}`} className="block">
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader className="p-0">
          <img
            src={flower.image || FALLBACK_IMAGE}
            alt={flower.name}
            className="aspect-[3/2] w-full rounded-t-none object-cover"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== FALLBACK_IMAGE) {
                target.src = FALLBACK_IMAGE;
              }
            }}
          />
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-sm">{flower.name}</CardTitle>
            <span
              className={cn(
                "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-medium",
                difficulty.className,
              )}
            >
              {difficulty.label}
            </span>
          </div>
          <CardDescription className="line-clamp-2 text-xs">
            {flower.description}
          </CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
