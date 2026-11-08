import type { ContentBlock } from "@/data/articleTypes";
import { slugifyHeading } from "@/lib/headingSlug";

export function ArticleBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose prose-lg max-w-none">
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return (
            <p key={i} className="text-text leading-relaxed mb-6">
              {block.text}
            </p>
          );
        }
        if (block.type === "h2") {
          const id = slugifyHeading(block.text);
          return (
            <h2
              key={i}
              id={id}
              className="scroll-mt-24 font-display text-2xl font-bold text-text mt-10 mb-4"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          const id = slugifyHeading(block.text);
          return (
            <h3
              key={i}
              id={id}
              className="scroll-mt-24 font-display text-xl font-semibold text-text mt-8 mb-3"
            >
              {block.text}
            </h3>
          );
        }
        return (
          <ul key={i} className="list-disc list-inside text-text space-y-2 mb-6">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
