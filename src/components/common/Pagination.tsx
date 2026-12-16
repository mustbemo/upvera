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
    <div className="mt-8 mb-4 flex items-center justify-center gap-3 text-[#222222]">
      <button
        className="rounded-lg bg-[#222222] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      {pageNumbers?.map((num) => (
        <button
          key={num}
          className={`rounded-lg border border-[#e7d6da] px-3 py-2 text-xs ${
            currentPage === num ? "bg-[#0071E3] font-bold text-white" : "bg-white"
          }`}
          onClick={() => onPageChange(num)}
        >
          {num}
        </button>
      ))}

      <button
        className="rounded-lg bg-[#222222] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
        disabled={currentPage === totalPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
