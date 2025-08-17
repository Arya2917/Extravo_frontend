
import { Upload, FileText, Wand2, Mail } from 'lucide-react';

const ProgressBar = ({ currentStep }) => {
  const steps = [
    { icon: Upload, label: 'Upload', number: 1 },
    { icon: FileText, label: 'Prompt', number: 2 },
    { icon: Wand2, label: 'Summary', number: 3 },
    { icon: Mail, label: 'Email', number: 4 }
  ];

  return (
    <div className="glass-card p-6 mb-8 animate-fade-in">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-8 right-8 h-0.5 bg-gray-200 rounded">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded transition-all duration-500 animate-progress-slide"
            style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
          />
        </div>
        
        {/* Steps */}
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep >= step.number;
          const isCurrent = currentStep === step.number;
          
          return (
            <div key={step.number} className="flex flex-col items-center relative z-10">
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300
                ${isActive 
                  ? 'gradient-button border-transparent' 
                  : 'bg-white border-gray-300'
                }
                ${isCurrent ? 'scale-110 shadow-lg' : ''}
              `}>
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              </div>
              <span className={`
                mt-2 text-sm font-medium transition-colors duration-300 hidden sm:block
                ${isActive ? 'gradient-text' : 'text-gray-500'}
              `}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;
