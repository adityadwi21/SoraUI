import {
  DirectionProvider,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@soraui/react";

export default function PaginationRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#previous">السابق</PaginationPrevious>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#1">١</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#2" isActive>
              ٢
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#next">التالي</PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </DirectionProvider>
  );
}
