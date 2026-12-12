import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { articles } from "@/lib/insights";

export type Story = Pick<
  (typeof articles)[number],
  "title" | "category" | "description" | "slug"
>;
export function Stories({ items }: { items: Story[] }) {
  return (
    <div className="stories">
      {items.map((a) => (
        <Link href={"/insights/" + a.slug} key={a.slug}>
          <span>{a.category}</span>
          <div>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </div>
          <ArrowUpRight size={22} />
        </Link>
      ))}
    </div>
  );
}
