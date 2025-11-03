
import React, { useState } from 'react';
import { checkCurseOfKnowledge } from '../services/geminiService';
import { LightBulbIcon } from './Icons';

const KnowledgeTrapTool: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult('');
    const analysis = await checkCurseOfKnowledge(text);
    setResult(analysis);
    setIsLoading(false);
  };

  return (
    <div className="space-y-4">
      <textarea
        className="w-full h-40 p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
        placeholder="הדביקו כאן את הטקסט שברצונכם לנתח..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAnalyze}
        disabled={isLoading || !text}
        className="w-full flex items-center justify-center px-4 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-300"
      >
        <LightBulbIcon className="w-5 h-5 ml-2" />
        {isLoading ? 'מנתח...' : 'נתח טקסט'}
      </button>
      {result && (
        <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h5 className="font-bold text-lg text-cyan-700 mb-2">תוצאות הניתוח:</h5>
          <pre className="whitespace-pre-wrap text-gray-800 font-sans">{result}</pre>
        </div>
      )}
    </div>
  );
};

export default KnowledgeTrapTool;