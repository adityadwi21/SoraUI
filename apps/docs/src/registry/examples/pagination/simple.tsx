import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@soraui/react";

export default function PaginationSimpleExample() {
  return (
    <Pagination>
      <PaginationContent>
        {[1, 2, 3, 4, 5].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink href={`#page-${page}`} isActive={page === 2}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  );
}
