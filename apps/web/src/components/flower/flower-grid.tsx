import type { ReactNode } from "react";

interface FlowerGridProps {
  children: ReactNode;
}

export default function FlowerGrid({ children }: FlowerGridProps) {
  const hasChildren =
    Array.isArray(children) ? children.length > 0 : Boolean(children);

  if (!hasChildren) {
    return (
      <div className="flex items-center justify-center py-16 text-sm text-muted-foreground">
        暂无花卉
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}
