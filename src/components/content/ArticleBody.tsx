import { Fragment } from "react";
import type { ContentBlock } from "@/data/articleTypes";
import { ArticleRichText } from "@/components/content/ArticleRichText";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { QuizCTA } from "@/components/quiz/QuizCTA";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";
import { slugifyHeading } from "@/lib/headingSlug";

export function ArticleBody({ blocks }: { blocks: ContentBlock[] }) {
  let paragraphCount = 0;

  return (
    <div className="prose prose-lg max-w-none">
      {blocks.map((block, i) => {
        if (block.type === "p") {
          paragraphCount += 1;
          const showQuizCta = paragraphCount === 3;
          return (
            <Fragment key={i}>
              <p className="text-text leading-relaxed mb-6">
                <ArticleRichText text={block.text} />
              </p>
              {showQuizCta && <QuizCTA />}
            </Fragment>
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
          <ul key={i} className="list-disc list-inside text-text space-y-3 mb-6">
            {block.items.map((item) => {
              const chapter = parseScriptureReference(item);
              return (
                <li key={item} className={chapter ? "list-none ml-0" : undefined}>
                  {chapter ? (
                    <div className="rounded-xl border border-border/80 bg-surface/50 px-4 py-3 not-prose">
                      <div className="text-text leading-relaxed">
                        <ArticleRichText text={item} />
                      </div>
                      <div className="mt-2 border-t border-border/60 pt-2">
                        <ReadScriptureChapterLink reference={item} />
                      </div>
                    </div>
                  ) : (
                    <ArticleRichText text={item} />
                  )}
                </li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}
