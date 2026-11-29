import { Link } from "react-router-dom";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { blogPageUrl, getVisibleBlogPages } from "@/lib/blogPagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

type BlogPaginationProps = {
  currentPage: number;
  totalPages: number;
};

export function BlogPagination({ currentPage, totalPages }: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const items = getVisibleBlogPages(currentPage, totalPages);
  const prevDisabled = currentPage <= 1;
  const nextDisabled = currentPage >= totalPages;

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        <PaginationItem>
          {prevDisabled ? (
            <span
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pl-2.5 opacity-40")}
              aria-disabled
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </span>
          ) : (
            <Link
              to={blogPageUrl(currentPage - 1)}
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pl-2.5")}
              aria-label="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Link>
          )}
        </PaginationItem>

        {items.map((item, index) =>
          item === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <Link
                to={blogPageUrl(item)}
                aria-current={item === currentPage ? "page" : undefined}
                className={cn(
                  buttonVariants({
                    variant: item === currentPage ? "outline" : "ghost",
                    size: "icon",
                  })
                )}
              >
                {item}
              </Link>
            </PaginationItem>
          )
        )}

        <PaginationItem>
          {nextDisabled ? (
            <span
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pr-2.5 opacity-40")}
              aria-disabled
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </span>
          ) : (
            <Link
              to={blogPageUrl(currentPage + 1)}
              className={cn(buttonVariants({ variant: "ghost", size: "default" }), "gap-1 pr-2.5")}
              aria-label="Página siguiente"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
