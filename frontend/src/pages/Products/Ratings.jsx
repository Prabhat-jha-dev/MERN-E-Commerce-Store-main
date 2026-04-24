import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

const Ratings = ({ value, text, color }) => {
  const fullStars = Math.floor(value);
  const halfStars = value - fullStars > 0.5 ? 1 : 0;
  const emptyStar = 5 - fullStars - halfStars;
  const ratingColor = color || "#f59e0b";

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, index) => (
        <FaStar key={index} className="ml-1" style={{ color: ratingColor }} />
      ))}

      {halfStars === 1 && (
        <FaStarHalfAlt className="ml-1" style={{ color: ratingColor }} />
      )}
      {[...Array(emptyStar)].map((_, index) => (
        <FaRegStar key={index} className="ml-1" style={{ color: ratingColor }} />
      ))}

      <span className="ml-2 text-sm text-zinc-300">
        {text && text}
      </span>
    </div>
  );
};

Ratings.defaultProps = {
  color: "#f59e0b",
};

export default Ratings;
