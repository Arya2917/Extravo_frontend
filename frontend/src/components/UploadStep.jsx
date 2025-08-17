
import { Upload, FileText } from 'lucide-react';
import { useState } from 'react';

const UploadStep = ({ onNext, transcript, setTranscript }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = [...e.dataTransfer.files];
    if (files.length > 0 && files[0].type === "text/plain") {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (e) => setTranscript(e.target.result);
      reader.readAsText(file);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => setTranscript(e.target.result);
      reader.readAsText(file);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-4">AI Transcript Summarizer</h1>
        <p className="text-gray-600 text-lg">Upload your transcript or paste text to get started</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* File Upload */}
        <div className="glass-card p-6">
          <div className="flex items-center mb-4">
            <Upload className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold">Upload File</h3>
          </div>
          
          <div
            className={`
              border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer
              ${dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
              }
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input').click()}
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Drop your .txt file here or click to browse</p>
            <p className="text-sm text-gray-500">Supports .txt files up to 10MB</p>
            <input
              id="file-input"
              type="file"
              accept=".txt"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>

        {/* Text Input */}
        <div className="glass-card p-6">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="text-lg font-semibold">Paste Text</h3>
          </div>
          
          <div className="relative">
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste your transcript here..."
              className="glass-input w-full h-48 p-4 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="absolute bottom-3 right-3 text-xs text-gray-500">
              {transcript.length} characters
            </div>
          </div>
        </div>
      </div>

      {transcript.trim() && (
        <div className="text-center mt-8 animate-scale-in">
          <button
            onClick={onNext}
            className="gradient-button px-8 py-3 rounded-xl font-semibold text-lg inline-flex items-center gap-2"
          >
            Continue
            <FileText className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadStep;
