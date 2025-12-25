import { Link } from "react-router-dom";

interface Props {
  medicine: any;
}

const MedicineCard: React.FC<Props> = ({ medicine }) => {
  // Handle both _id and id fields
  const medicineId = medicine._id || medicine.id;
  const price = typeof medicine.price === 'number' ? medicine.price : parseFloat(medicine.price) || 0;
  
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="h-36 w-full overflow-hidden rounded-t-2xl bg-slate-100">
        {medicine.imageUrl ? (
          <img
            src={medicine.imageUrl}
            alt={medicine.name || "Medicine"}
            className="h-full w-full object-cover"
            onError={(e) => {
              // Fallback if image fails to load
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            💊 No image
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-slate-900">
          {medicine.name || "Unknown Medicine"}
        </h3>
        <p className="text-xs text-slate-500">{medicine.category || "Uncategorized"}</p>
        <p className="line-clamp-2 text-xs text-slate-500">
          {medicine.description || "No description available"}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-base font-bold text-primary">
            ৳ {price.toFixed(2)}
          </span>
          <Link
            to={`/medicines/${medicineId}`}
            className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-white hover:bg-cyan-700"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default MedicineCard;
