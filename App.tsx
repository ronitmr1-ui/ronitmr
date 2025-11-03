
import React, { useState } from 'react';
import { MODULES } from './constants';
import type { ModuleContent, UserData } from './types';
import Module from './components/Module';
import AiSummary from './components/AiSummary';
import { BookOpenIcon, BrainIcon, SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData>({});

  const handleUpdate = (moduleId: string, sectionId: string, data: any) => {
    setUserData(prev => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        [sectionId]: data,
      },
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <BrainIcon className="h-8 w-8 text-cyan-500" />
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                ליבת המסר והשפעה
              </h1>
            </div>
            <p className="hidden md:block text-sm text-gray-600">הכלי שלך לבניית הרצאה כובשת</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="space-y-8">
          {MODULES.map((module: ModuleContent) => (
            <Module
              key={module.id}
              module={module}
              userData={userData[module.id] || {}}
              onUpdate={(sectionId, data) => handleUpdate(module.id, sectionId, data)}
            />
          ))}

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <div className="p-6 flex items-center space-x-4">
              <div className="bg-cyan-500/10 p-3 rounded-full">
                <SparklesIcon className="w-8 h-8 text-cyan-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">סיכום ושיפור בעזרת AI</h2>
                <p className="text-gray-600 mt-1">השלב הסופי: יצירת מסמך מסכם, מצגת והצעות לשיפור.</p>
              </div>
            </div>
            <div className="p-6 bg-gray-50/50">
              <AiSummary userData={userData} />
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center py-6 text-gray-700 text-sm">
        <p>&copy; {new Date().getFullYear()} ליבת המסר והשפעה. כל הזכויות שמורות.</p>
      </footer>
    </div>
  );
};

export default App;