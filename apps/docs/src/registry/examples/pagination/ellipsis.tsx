import { Fragment, useState } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@soraui/react";

export default function PaginationMany() {
  const last = 12;
  const [page, setPage] = useState(6);
  const shown = [1, page - 1, page, page + 1, last].filter(
    (number, index, all) =>
      number >= 1 && number <= last && all.indexOf(number) === index,
  );

  function go(event: { preventDefault: () => void }, next: number) {
    event.preventDefault();
    setPage(Math.min(last, Math.max(1, next)));
  }

  return (
    <Pagination>
      <PaginationContent style={{ flexWrap: "wrap", justifyContent: "center" }}>
        {shown.map((number, index) => (
          <Fragment key={number}>
            {index > 0 && number - shown[index - 1]! > 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink
                href={`?page=${number}`}
                isActive={number === page}
                onClick={(event) => go(event, number)}
              >
                {number}
              </PaginationLink>
            </PaginationItem>
          </Fragment>
        ))}
      </PaginationContent>
    </Pagination>
  );
}
