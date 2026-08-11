const Pagination = ({
  currentPage,
  totalItem,
  limit,
  onPageChange,
}: {
  currentPage: number;
  totalItem: number;
  limit: number;
  onPageChange: (page: number) => void;
}) => {
  const totalPage = Math.ceil(totalItem / limit);
  const pageNumbers = [];

  for (let i = 1; i <= totalPage; i++) {
    pageNumbers.push(i);
  }
  return (
    <div className="mt-8 mb-4 flex items-center justify-center gap-3 text-[#163300]">
      <button
        className="rounded-lg bg-[#163300] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      {pageNumbers?.map((num) => (
        <button
          key={num}
          className={`rounded-lg border border-[#C7D6C4] px-3 py-2 text-xs ${
            currentPage === num ? "bg-[#9FE870] font-bold text-[#163300]" : "bg-white"
          }`}
          onClick={() => onPageChange(num)}
        >
          {num}
        </button>
      ))}

      <button
        className="rounded-lg bg-[#163300] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
        disabled={currentPage === totalPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
