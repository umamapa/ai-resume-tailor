'use client';

import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface OutputDisplayProps {
  output: string;
  outputType: string;
  onReset: () => void;
}

export default function OutputDisplay({ output, outputType, onReset }: OutputDisplayProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const getTitle = () => {
    const titles: Record<string, string> = {
      resume: 'Tailored Resume',
      coverLetter: 'Cover Letter',
      interviewQuestions: 'Interview Questions',
    };
    return titles[outputType] || 'Generated Output';
  };

  const exportToPDF = async () => {
    if (!contentRef.current) return;

    try {
      const canvas = await html2canvas(contentRef.current);
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      let heightLeft = canvas.height * (imgWidth / canvas.width);
      let position = 0;

      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft2 = imgHeight;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft2 -= pageHeight;

      while (heightLeft2 >= 0) {
        position = heightLeft2 - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft2 -= pageHeight;
      }

      pdf.save(`${getTitle()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to export PDF');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    alert('Copied to clipboard!');
  };

  const downloadAsText = () => {
    const element = document.createElement('a');
    const file = new Blob([output], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${getTitle()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">{getTitle()}</h2>
        <div className="flex gap-2">
          <button
            onClick={copyToClipboard}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Copy
          </button>
          <button
            onClick={downloadAsText}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Download Text
          </button>
          <button
            onClick={exportToPDF}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Export PDF
          </button>
        </div>
      </div>

      <div
        ref={contentRef}
        className="bg-white border border-gray-300 rounded-lg p-8 whitespace-pre-wrap text-sm text-gray-700 max-h-96 overflow-y-auto"
      >
        {output}
      </div>

      <button
        onClick={onReset}
        className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
      >
        Generate Something Else
      </button>
    </div>
  );
}
