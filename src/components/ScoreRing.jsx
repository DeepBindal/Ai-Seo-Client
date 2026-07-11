const getRingColor = (score) => {
  if (score >= 80) return { arc: "text-green-500", bg: "bg-green-100" };
  if (score >= 50) return { arc: "text-yellow-500", bg: "bg-yellow-100" };
  return { arc: "text-red-500", bg: "bg-red-100" };
};

export const ScoreRing = ({ score }) => {
  const { arc, bg } = getRingColor(score);

  const radius = 15.9155;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className={`relative w-10 h-10 rounded-full ${bg}`}>
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        {/* Background ring */}
        <circle
          className="text-gray-200"
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        {/* Foreground progress ring */}
        <circle
          className={arc}
          cx="18"
          cy="18"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      {/* Score Text */}
      <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-black">
        {score}
      </div>
    </div>
  );
};

