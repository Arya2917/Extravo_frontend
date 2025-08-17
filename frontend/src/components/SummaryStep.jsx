
import { ArrowLeft, CheckCircle, Edit3, Mail } from 'lucide-react';
import { useState } from 'react';

const SummaryStep = ({ onNext, onBack, summary, setSummary }) => {
  const [isEditing, setIsEditing] = useState(false);

  // Sample AI-generated summary
  const defaultSummary = `# Meeting Summary

## Key Discussion Points
- Project timeline review and milestone adjustments
- Budget allocation for Q4 initiatives
- Team resource planning and hiring needs
- Integration challenges with new software platform

## Decisions Made
- Approved 15% budget increase for development team
- Decided to postpone Phase 2 launch to Q1 2024
- Agreed to hire 2 additional frontend developers

## Action Items
- [ ] Sarah to finalize budget proposal by Friday
- [ ] Mike to schedule technical review session
- [ ] Team leads to submit hiring requirements by EOW

## Next Steps
- Weekly check-ins every Tuesday at 2 PM
- Final project review scheduled for December 15th
- Implementation begins January 2024`;

  const currentSummary = summary || defaultSummary;

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <CheckCircle className="w-8 h-8 text-green-500" />
          <h2 className="text-3xl font-bold gradient-text">Summary Generated!</h2>
        </div>
        <p className="text-gray-600">Review and edit your summary before sending</p>
      </div>

      <div className="glass-card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Your Summary</h3>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            {isEditing ? 'Save' : 'Edit'}
          </button>
        </div>

        <div className="relative">
          {isEditing ? (
            <textarea
              value={currentSummary}
              onChange={(e) => setSummary(e.target.value)}
              className="glass-input w-full h-96 p-4 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            />
          ) : (
            <div className="bg-gray-50 rounded-xl p-4 h-96 overflow-y-auto border">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-sans">
                {currentSummary}
              </pre>
            </div>
          )}
          
          <div className="absolute bottom-3 right-3 text-xs text-gray-500 bg-white px-2 py-1 rounded">
            {currentSummary.length} characters
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <button
          onClick={onNext}
          className="gradient-button px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
        >
          Send via Email
          <Mail className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SummaryStep;
