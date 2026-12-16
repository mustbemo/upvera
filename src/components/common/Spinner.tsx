const Spinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f9f7f7] text-[#222222]">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#0071E3]"></div>
        <p>Loading...</p>
      </div>
    </div>
  );
};

export default Spinner;
