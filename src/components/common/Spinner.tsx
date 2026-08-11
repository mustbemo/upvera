const Spinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7F2] text-[#163300]">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#49A010]"></div>
        <p>Loading...</p>
      </div>
    </div>
  );
};

export default Spinner;
