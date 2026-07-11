import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const DescriptionSettings = ({ setting, setSetting }) => {
  const SETTINGS = [
    "Description highlighting the key traits of products",
    "Description written in a persuasive marketing tone",
    "Minimalist, bullet-pointed description for quick scanning",
    "Technical description focused on specifications",
    "Description written in a question-answer format",
    "Localized description tailored to regional culture or slang",
  ];

  const [display, setDisplay] = useState(false);

  return (
    <div className="w-full">
      {/* Toggle Button */}
      <button
        className="flex justify-between items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-sm font-medium rounded-lg w-full transition-colors"
        onClick={() => setDisplay((prev) => !prev)}
      >
        <span>Use description generation settings</span>
        {display ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {/* Options List */}
      {display && (
        <div className="mt-2 space-y-1 border border-gray-200 rounded-lg bg-white shadow-sm p-2">
          {SETTINGS.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                setSetting(item);
                setDisplay(false); // optional: close after selecting
              }}
              className={`flex items-center justify-between w-full px-3 py-2 rounded-md text-sm text-left hover:bg-gray-100 transition ${
                setting === item ? "bg-gray-100 font-semibold" : ""
              }`}
            >
              {item}
              {setting === item && <Check className="w-4 h-4 text-green-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DescriptionSettings;
