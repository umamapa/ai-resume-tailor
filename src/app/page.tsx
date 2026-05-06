'use client';

import React, { useState } from 'react';
import ResumeForm from '@/components/ResumeForm';
import OutputDisplay from '@/components/OutputDisplay';

export default function Home() {
  const [output, setOutput] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [outputType, setOutputType] = useState('resume');

  const handleFormSubmit = async (data: {
    resume: string;
    jobDescription: string;
    outputType: string;
  }) => {
    setIsLoading(true);
    setOutputType(data.outputType);

    try {
      const response = await fetch('/api/generate-output', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume: data.resume,
          jobDescription: data.jobDescription,
          outputType: data.outputType,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate output');
      }

      const result = await response.json();
      setOutput(result.output);
    } catch (error) {
      console.error('Error:', error);
      alert(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setOutput(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">AI Resume Tailor</h1>
            <p className="text-gray-600 text-lg">
              Transform your resume with AI-powered customization powered by Claude
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {output ? (
              <OutputDisplay
                output={output}
                outputType={outputType}
                onReset={handleReset}
              />
            ) : (
              <ResumeForm
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
              />
            )}
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-gray-600 text-sm">
            <p>Powered by Claude AI | Your data is processed securely</p>
          </div>
        </div>
      </div>
    </div>
  );
}
