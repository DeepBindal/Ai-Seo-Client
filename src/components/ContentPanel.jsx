import { ArrowUpDown } from "lucide-react";
import { ScoreRing } from "./ScoreRing";

export default function ContentPanel({score}) {
  return (
    <div className="rounded-2xl bg-white max-w-5xl w-full">
      <div className="flex justify-between items-start mb-6 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Choose individual products to generate AI-powered content.
          </h2>
          <ul className="list-disc pl-5 text-gray-600 text-sm mt-3 space-y-2">
            <li>
              Select multiple products (up to 1000) for bulk content generation.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center items-center">
          <ScoreRing score={score} />
          <span className="font-semibold text-sm mt-1 text-gray-700">Overall</span>
        </div>
      </div>
      
    </div>
  );
}
