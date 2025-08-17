import React, { useState } from 'react';
import ProgressBar from './components/ProgressBar';
import UploadStep from './components/UploadStep';
import PromptStep from './components/PromptStep';
import SummaryStep from './components/SummaryStep';
import EmailStep from './components/EmailStep';
import { summarizeTranscript, sendSummaryEmail } from './services/api';

function App() {
  // State management
  const [step, setStep] = useState(1);
  const [transcript, setTranscript] = useState('');
  const [prompt, setPrompt] = useState('');
  const [summary, setSummary] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  // Handle summary generation
  const handleGenerateSummary = async () => {
    if (!transcript || !prompt) return;
    
    setLoading(true);
    try {
      const result = await summarizeTranscript(transcript, prompt);
      setSummary(result.summary || 'Summary generated successfully');
      setStep(3);
    } catch (error) {
      console.error('Summary generation failed:', error);
      setSummary('Error generating summary. Please try again.');
      setStep(3);
    }
    setLoading(false);
  };

  // Handle email sending
  const handleSendEmail = async () => {
    if (!email || !summary) return;
    
    setLoading(true);
    try {
      await sendSummaryEmail(email, summary);
      setEmailSent(true);
    } catch (error) {
      console.error('Email sending failed:', error);
      alert('Failed to send email. Please try again.');
    }
    setLoading(false);
  };

  // Reset entire flow
  const resetFlow = () => {
    setStep(1);
    setTranscript('');
    setPrompt('');
    setSummary('');
    setEmail('');
    setEmailSent(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto px-4 py-8">
        <div className="w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              AI Transcript Summarizer
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transform your transcripts into professional summaries with the power of AI
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
            <div className="p-6 md:p-8">
              <ProgressBar currentStep={step} />
              
              <div className="mt-8">
                {/* Step 1: Upload Transcript */}
                {step === 1 && (
                  <UploadStep
                    transcript={transcript}
                    setTranscript={setTranscript}
                    onNext={() => setStep(2)}
                  />
                )}

                {/* Step 2: Input Prompt */}
                {step === 2 && (
                  <PromptStep
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onBack={() => setStep(1)}
                    onNext={handleGenerateSummary}
                    loading={loading}
                  />
                )}

                {/* Step 3: Review Summary */}
                {step === 3 && (
                  <SummaryStep
                    summary={summary}
                    setSummary={setSummary}
                    onBack={() => setStep(2)}
                    onNext={() => setStep(4)}
                  />
                )}

                {/* Step 4: Send Email */}
                {step === 4 && (
                  <EmailStep
                    email={email}
                    setEmail={setEmail}
                    onBack={() => setStep(3)}
                    onSend={handleSendEmail}
                    onReset={resetFlow}
                    loading={loading}
                    sent={emailSent}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;