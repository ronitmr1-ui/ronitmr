
import React, { useState } from 'react';
import { generateAiSummary } from '../services/geminiService';
import type { UserData } from '../types';
import { SparklesIcon } from './Icons';

interface AiSummaryProps {
  userData: UserData;
}

const AiSummary: React.FC<AiSummaryProps> = ({ userData }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setSummary('');
    const result = await generateAiSummary(userData);
    setSummary(result);
    setIsLoading(false);
  };

  const isDataEntered = Object.keys(userData).length > 0;

  return (
    <div className="space-y-4">
       {!isDataEntered && (
         <div className="text-center p-4 bg-yellow-50 text-yellow-800 border border-yellow-200 rounded-lg">
           <p>כדי להפיק סיכום, יש למלא תחילה את השדות במודולים השונים.</p>
         </div>
        )}
      <button
        onClick={handleGenerate}
        disabled={isLoading || !isDataEntered}
        className="w-full flex items-center justify-center px-4 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-300"
      >
        <SparklesIcon className="w-5 h-5 ml-2" />
        {isLoading ? 'מפיק סיכום, זה עשוי לקחת רגע...' : 'הפק סיכום, מצגת והצעות שיפור'}
      </button>

      {summary && (
        <div className="mt-4 p-6 bg-gray-100 border border-gray-200 rounded-lg prose max-w-none prose-p:text-gray-800 prose-headings:text-cyan-700">
          <h3 className="font-bold text-xl text-cyan-700 mb-2">הסיכום שלך מוכן:</h3>
          <pre className="whitespace-pre-wrap text-gray-800 font-sans">{summary}</pre>
        </div>
      )}
    </div>
  );
};

export default AiSummary;