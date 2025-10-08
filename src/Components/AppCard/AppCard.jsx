import { useNavigate } from "react-router-dom";

const AppCard = ({ app }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/app/${app.id}`)}
      className="bg-white rounded-xl shadow hover:shadow-lg transition p-3 cursor-pointer"
    >
      <img
        src={app.image}
        alt={app.title}
        className="w-full h-48 object-cover rounded-lg"
      />
      <h3 className="font-semibold text-gray-800 mt-2 text-sm md:text-base">
        {app.title}
      </h3>
      <div className="flex justify-between items-center mt-2 text-sm">
        <span className="flex items-center gap-1 text-green-600">
          <i className="fa-solid fa-download"></i> {(app.downloads / 1000000).toFixed(1)}M
        </span>
        <span className="flex items-center gap-1 text-orange-500">
          <i className="fa-solid fa-star"></i> {app.ratingAvg}
        </span>
      </div>
    </div>
  );
};

export default AppCard;
