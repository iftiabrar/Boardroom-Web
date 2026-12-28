import Link from "next/link";
import type { ApiMeta } from "@/lib/types";

type Props = {
  meta: ApiMeta;
  path: string;
  query?: Record<string, string | undefined>;
};

export function Pagination({ meta, path, query = {} }: Props) {
  function href(page: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);
    params.set("page", String(page));
    return path + "?" + params;
  }

  if (meta.totalPages <= 1) return null;

  return (
    <nav aria-label="Pages" className="flex items-center gap-3">
      {meta.page > 1 && <Link href={href(meta.page - 1)}>Previous</Link>}
      <span>Page {meta.page} of {meta.totalPages}</span>
      {meta.page < meta.totalPages && <Link href={href(meta.page + 1)}>Next</Link>}
    </nav>
  );
}