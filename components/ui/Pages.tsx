import { useTranslation } from "react-i18next";
import { Pagination } from "@heroui/react";

interface Props {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

export function Pages({ page, pages, onChange }: Props) {
  const { t } = useTranslation();
  if (pages < 2) return null;
  // Five page numbers around the current one.
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, i) => first + i);
  return (
    <Pagination aria-label={t("common.pages")} className="justify-center p-3">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            aria-label={t("common.previousPage")}
            isDisabled={page === 1}
            onPress={() => onChange(page - 1)}
          >
            <Pagination.PreviousIcon />
            <span className="max-sm:hidden">{t("common.previous")}</span>
          </Pagination.Previous>
        </Pagination.Item>
        {numbers.map((number) => (
          <Pagination.Item key={number} className={Math.abs(number - page) > 1 ? "max-sm:hidden" : ""}>
            <Pagination.Link
              isActive={number === page}
              aria-label={t("common.page", { number })}
              onPress={() => onChange(number)}
            >
              {number}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next
            aria-label={t("common.nextPage")}
            isDisabled={page === pages}
            onPress={() => onChange(page + 1)}
          >
            <span className="max-sm:hidden">{t("common.next")}</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}
