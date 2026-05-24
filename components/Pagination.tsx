type PaginationProps = {
  currentPage: number;
  count: number;
  perPage: number;
  colorActive?: string;
  colorPage?: string;
  id?: string;
  optionPerPage?: number[];
};

const Pagination = ({ currentPage, count, perPage, colorActive = "bg-slate-900", colorPage = "bg-slate-500", id = "pagination", optionPerPage = [10, 20, 50] }: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(count / perPage));

  const makeQuery = (page: number, quantity: number) => {
    const searchParams = new URLSearchParams();
    searchParams.set("page", String(page));
    searchParams.set("quantity", String(quantity));
    return `?${searchParams.toString()}`;
  };

  return (
    <div id={id} className="flex flex-col gap-2 py-4">
      <div className="flex items-center gap-2">
        <span>Per page:</span>
        {optionPerPage.map((opt) => (
          <a key={opt} href={makeQuery(1, opt)} className={`px-2 py-1 rounded text-white ${perPage === opt ? colorActive : colorPage}`}>
            {opt}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <a href={makeQuery(1, perPage)} className="px-2 py-1 rounded bg-gray-300 text-black" aria-disabled={currentPage <= 1}>
          First
        </a>
        <a href={makeQuery(Math.max(1, currentPage - 1), perPage)} className="px-2 py-1 rounded bg-gray-300 text-black" aria-disabled={currentPage <= 1}>
          Prev
        </a>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <a
            key={page}
            href={makeQuery(page, perPage)}
            className={`px-2 py-1 rounded text-white ${page === currentPage ? colorActive : colorPage}`}>
            {page}
          </a>
        ))}

        <a href={makeQuery(Math.min(totalPages, currentPage + 1), perPage)} className="px-2 py-1 rounded bg-gray-300 text-black" aria-disabled={currentPage >= totalPages}>
          Next
        </a>
        <a href={makeQuery(totalPages, perPage)} className="px-2 py-1 rounded bg-gray-300 text-black" aria-disabled={currentPage >= totalPages}>
          Last
        </a>
      </div>
    </div>
  );
};

export default Pagination;
