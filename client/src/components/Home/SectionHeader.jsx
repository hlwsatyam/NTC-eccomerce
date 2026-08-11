import { Link } from "react-router-dom";

const SectionHeader = ({
  title,
  subtitle,
  viewAllLink,
  viewAllLabel = "VIEW ALL",
  rightContent,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 sm:px-6 pt-4 pb-2 border-b border-gray-100">
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 leading-snug">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      {rightContent ? (
        rightContent
      ) : viewAllLink ? (
        <Link
          to={viewAllLink}
          className="shrink-0 px-5 py-2 text-sm font-semibold text-white bg-orange-500 hover:bg-[#212121] rounded-sm transition shadow"
        >
          {viewAllLabel}
        </Link>
      ) : null}
    </div>
  );
};

export default SectionHeader;
