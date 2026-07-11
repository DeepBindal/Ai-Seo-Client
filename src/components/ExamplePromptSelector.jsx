import { Sparkles } from "lucide-react";

const ExamplePromptSelector = ({ setCustomPrompt }) => {
  const handlePromptSelect = (e) => {
    const value = e.target.value;

    if (value === "example1") {
      setCustomPrompt(
        "Write an SEO-friendly product description that highlights the key features, benefits, and typical use cases of this product. Keep the tone informative and professional."
      );
    } else if (value === "example2") {
      setCustomPrompt(
        "Write a catchy and trendy product description that appeals to Gen Z audiences. Use emojis, playful tone, and emphasize what makes it visually or socially appealing."
      );
    }
  };

  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="relative w-64">
        <select
          name="example-prompt"
          id="example-prompt"
          onChange={handlePromptSelect}
          className="w-full appearance-none px-4 py-2 pr-10 border border-gray-300 rounded-xl text-sm shadow-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition duration-200"
          defaultValue=""
        >
          <option value="" disabled>
            🎯 Select an Example Prompt
          </option>
          <option value="example1">🧠 SEO-Friendly Prompt</option>
          <option value="example2">🔥 Trendy Gen Z Prompt</option>
        </select>
        <Sparkles
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-500 pointer-events-none"
        />
      </div>
    </div>
  );
};

export default ExamplePromptSelector;
