import { Pagination } from "@heroui/react";
import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

interface Props {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

export function Pages({ page, pages, onChange }: Props) {
  const texts = useText().t.common;
  if (pages < 2) return null;
  // Five page numbers around the current one.
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, i) => first + i);
  return (
    <Pagination aria-label={texts.pages} className="justify-center p-3">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            aria-label={texts.previousPage}
            isDisabled={page === 1}
            onPress={() => onChange(page - 1)}
          >
            <Pagination.PreviousIcon />
            <span className="max-sm:hidden">{texts.previous}</span>
          </Pagination.Previous>
        </Pagination.Item>
        {numbers.map((number) => (
          <Pagination.Item key={number} className={Math.abs(number - page) > 1 ? "max-sm:hidden" : ""}>
            <Pagination.Link
              isActive={number === page}
              aria-label={fill(texts.page, { number })}
              onPress={() => onChange(number)}
            >
              {number}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next
            aria-label={texts.nextPage}
            isDisabled={page === pages}
            onPress={() => onChange(page + 1)}
          >
            <span className="max-sm:hidden">{texts.next}</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}
