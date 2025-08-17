import React from 'react';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';

export default function EmailStep({ email, setEmail, onBack, onSend, onReset, loading, sent }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {sent ? 'Email Sent Successfully!' : 'Send Your Summary'}
        </h2>
        <p className="text-gray-600">
          {sent ? 'Your summary has been delivered' : 'Enter an email address to receive the summary'}
        </p>
      </div>
      
      {!sent ? (
        <>
          <div className="max-w-md mx-auto space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter email address"
                />
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-medium text-blue-800 mb-1">What you'll receive:</h4>
              <ul className="text-sm text-blue-600 space-y-1">
                <li>• Your complete summary</li>
                <li>• Original transcript (as attachment)</li>
                <li>• Processing timestamp</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-3 max-w-md mx-auto">
            <button
              onClick={onBack}
              className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={onSend}
              disabled={!email || loading}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  Send Email
                </>
              )}
            </button>
          </div>
        </>
      ) : (
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-green-800 mb-2">Email Delivered!</h3>
            <p className="text-green-600 text-sm">
              Your summary has been sent to <strong>{email}</strong>
            </p>
          </div>
          <button
            onClick={onReset}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-8 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
          >
            Start New Summary
          </button>
        </div>
      )}
    </div>
  );
}