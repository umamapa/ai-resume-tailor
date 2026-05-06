'use client';

import React, { useState } from 'react';

interface ResumeFormProps {
  onSubmit: (data: {
    resume: string;
    jobDescription: string;
    outputType: string;
  }) => Promise<void>;
  isLoading: boolean;
}

export default function ResumeForm({ onSubmit, isLoading }: ResumeFormProps) {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [outputType, setOutputType] = useState('resume');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!resume.trim()) {
      setError('Please provide your resume');
      return;
    }

    if (!jobDescription.trim()) {
      setError('Please provide the job description');
      return;
    }

    try {
      await onSubmit({ resume, jobDescription, outputType });
    } catch (err) {
      setError('Failed to generate output. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-2">
          Your Resume
        </label>
        <textarea
          id="resume"
          value={resume}
          onChange={(e) => setResume(e.target.value)}
          placeholder="Paste your resume here (text or markdown format)"
          className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="jobDescription" className="block text-sm font-medium text-gray-700 mb-2">
          Job Description
        </label>
        <textarea
          id="jobDescription"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here"
          className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="outputType" className="block text-sm font-medium text-gray-700 mb-2">
          What would you like to generate?
        </label>
        <select
          id="outputType"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isLoading}
        >
          <option value="resume">Tailored Resume</option>
          <option value="coverLetter">Cover Letter</option>
          <option value="interviewQuestions">Interview Questions</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
      >
        {isLoading ? 'Generating...' : 'Generate'}
      </button>
    </form>
  );
}
