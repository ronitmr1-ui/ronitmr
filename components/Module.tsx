
import React, { useState } from 'react';
import type { ModuleContent } from '../types';
import Checklist from './Checklist';
import StoryBuilder from './StoryBuilder';
import KnowledgeTrapTool from './KnowledgeTrapTool';
import Recorder from './Recorder';
import HumanConnectionPractice from './HumanConnectionPractice';
import AudienceSimulator from './AudienceSimulator';
import { ChevronDownIcon, ChevronUpIcon } from './Icons';

interface ModuleProps {
  module: ModuleContent;
  userData: { [sectionId: string]: any };
  onUpdate: (sectionId: string, data: any) => void;
}

const Section: React.FC<{
  section: ModuleContent['sections'][0];
  value: any;
  onChange: (data: any) => void;
}> = ({ section, value, onChange }) => {
  const renderComponent = () => {
    switch (section.component) {
      case 'TextArea':
        return (
          <textarea
            className="w-full h-40 p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            placeholder={section.props?.placeholder}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          ></textarea>
        );
      case 'Checklist':
        return (
          <Checklist
            items={section.props?.items || []}
            checkedItems={value || {}}
            onChange={onChange}
          />
        );
      case 'StoryBuilder':
        return <StoryBuilder value={value || {}} onChange={onChange} />;
      case 'KnowledgeTrapTool':
        return <KnowledgeTrapTool />;
      case 'Recorder':
        return <Recorder />;
      case 'HumanConnectionPractice':
        return <HumanConnectionPractice />;
      case 'AudienceSimulator':
          return <AudienceSimulator />;
      default:
        return null;
    }
  };

  return (
    <div className="py-5 border-t border-gray-200">
      <h4 className="text-lg font-semibold text-cyan-600">{section.title}</h4>
      <p className="mt-1 text-gray-700 mb-4">{section.description}</p>
      {renderComponent()}
    </div>
  );
};


const Module: React.FC<ModuleProps> = ({ module, userData, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(module.id === 'module1');
  const Icon = module.icon;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-right flex justify-between items-center bg-white hover:bg-gray-50 transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-inset"
      >
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="bg-cyan-500/10 p-3 rounded-full">
            <Icon className="w-8 h-8 text-cyan-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{module.title}</h2>
            <p className="text-gray-600 mt-1">{module.subtitle}</p>
          </div>
        </div>
        {isOpen ? <ChevronUpIcon className="w-7 h-7 text-gray-600"/> : <ChevronDownIcon className="w-7 h-7 text-gray-600"/>}
      </button>
      {isOpen && (
        <div className="px-6 pb-6 bg-gray-50/50">
          {module.sections.map((section) => (
            <Section
              key={section.id}
              section={section}
              value={userData[section.id]}
              onChange={(data) => onUpdate(section.id, data)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Module;