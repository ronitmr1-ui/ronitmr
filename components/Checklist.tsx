
import React from 'react';
import type { ChecklistItem } from '../types';

interface ChecklistProps {
  items: ChecklistItem[];
  checkedItems: { [key: string]: boolean };
  onChange: (checkedItems: { [key: string]: boolean }) => void;
}

const Checklist: React.FC<ChecklistProps> = ({ items, checkedItems, onChange }) => {
  const handleToggle = (id: string) => {
    onChange({
      ...checkedItems,
      [id]: !checkedItems[id],
    });
  };

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <label key={item.id} className="flex items-center p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
          <input
            type="checkbox"
            className="h-5 w-5 rounded border-gray-300 bg-gray-100 text-cyan-600 focus:ring-cyan-500"
            checked={!!checkedItems[item.id]}
            onChange={() => handleToggle(item.id)}
          />
          <span className="mr-3 text-gray-800">{item.text}</span>
        </label>
      ))}
    </div>
  );
};

export default Checklist;