import { useState } from "react";
import Checkbox from "./Checkbox";
import ExamplePromptSelector from "./ExamplePromptSelector";
import { ChevronDown, ChevronUp } from "lucide-react";

const CustomPrompt = ({ isCustom, setIsCustom, customPrompt, setCustomPrompt }) => {

  return (
    <div className="w-full mt-6 rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Toggle Header */}
      <p
        
        className="flex items-center justify-between w-full px-5 py-3 rounded-t-2xl text-sm font-medium bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <span className="text-gray-800">Use custom prompt</span>
        <input type="checkbox" onChange={() => setIsCustom((prev) => !prev)} value={isCustom}/>
      </p>

      {/* Content Area */}
      {isCustom && (
        <div className="px-5 py-6 space-y-6 border-t border-gray-200">
          {/* Textarea */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Prompt
            </label>
            <textarea
              placeholder="Write a custom prompt for how you'd like product content generated..."
              value={customPrompt}
              name="prompt"
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="w-full min-h-[120px] rounded-xl border border-gray-300 bg-gray-50 p-4 text-gray-800 placeholder:text-gray-400 resize-none shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Example Prompts Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Or choose from example prompts
            </label>
            <ExamplePromptSelector setCustomPrompt={setCustomPrompt} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomPrompt;
