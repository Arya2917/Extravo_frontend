
import { ArrowLeft, Wand2, Loader2 } from 'lucide-react';
import { useState } from 'react';

const PromptStep = ({ onNext, onBack, prompt, setPrompt }) => {
  const [isLoading, setIsLoading] = useState(false);

  const templates = [
    {
      title: "Executive Summary",
      description: "Key points and action items",
      prompt: "Create an executive summary with key points, decisions made, and action items. Focus on business outcomes and next steps."
    },
    {
      title: "Meeting Notes",
      description: "Structured meeting recap",
      prompt: "Summarize this as structured meeting notes with participants, agenda items discussed, decisions made, and follow-up actions."
    },
    {
      title: "Quick Overview",
      description: "Brief high-level summary",
      prompt: "Provide a concise overview highlighting the main topics discussed and key takeaways in bullet points."
    }
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    onNext();
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">Customize Your Summary</h2>
        <p className="text-gray-600">Choose a template or write custom instructions</p>
      </div>

      {/* Templates */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {templates.map((template, index) => (
          <div
            key={index}
            onClick={() => setPrompt(template.prompt)}
            className="glass-card p-4 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-200 group"
          >
            <h3 className="font-semibold text-gray-800 mb-2 group-hover:gradient-text transition-all">
              {template.title}
            </h3>
            <p className="text-sm text-gray-600">{template.description}</p>
          </div>
        ))}
      </div>

      {/* Custom Prompt */}
      <div className="glass-card p-6 mb-8">
        <div className="flex items-center mb-4">
          <Wand2 className="w-5 h-5 text-purple-600 mr-2" />
          <h3 className="text-lg font-semibold">Custom Instructions</h3>
        </div>
        
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe how you want your transcript summarized..."
            className="glass-input w-full h-32 p-4 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-500">
            {prompt.length} characters
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isLoading}
          className="gradient-button px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              Generate Summary
              <Wand2 className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptStep;
