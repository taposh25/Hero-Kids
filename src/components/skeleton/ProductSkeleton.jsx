const ProductSkeleton = () => {
  return (
    <div className="card bg-base-100 shadow-md">
      <div className="p-4">
        <div className="skeleton h-[180px] w-full rounded-md"></div>
      </div>

      <div className="card-body p-4 space-y-3">
        <div className="skeleton h-4 w-3/4"></div>
        <div className="skeleton h-4 w-1/2"></div>
        <div className="skeleton h-4 w-1/3"></div>
        <div className="skeleton h-6 w-1/2"></div>
        <div className="skeleton h-10 w-full"></div>
      </div>
    </div>
  );
};
export default ProductSkeleton