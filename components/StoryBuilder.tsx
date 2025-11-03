
import React from 'react';

const STORY_ELEMENTS = {
  hero: { label: 'גיבור', placeholder: 'מי הגיבור ומה מיוחד בו?' },
  goal: { label: 'מטרה', placeholder: 'מה הגיבור רוצה להשיג?' },
  obstacle: { label: 'מכשול', placeholder: 'מה עומד בדרכו?' },
  crisis: { label: 'משבר', placeholder: 'מהי נקודת השפל או הדילמה הקשה?' },
  effort: { label: 'מאמצים', placeholder: 'אילו צעדים הוא נוקט כדי להתגבר?' },
  climax: { label: 'שיא', placeholder: 'מהו רגע השיא של המתח?' },
  resolution: { label: 'התרה', placeholder: 'איך הסיפור נפתר ומה התובנה לקהל?' },
};

type StoryElements = keyof typeof STORY_ELEMENTS;

interface StoryBuilderProps {
  value: { [key in StoryElements]?: string };
  onChange: (value: { [key in StoryElements]?: string }) => void;
}

const StoryBuilder: React.FC<StoryBuilderProps> = ({ value, onChange }) => {
  const handleChange = (field: StoryElements, text: string) => {
    onChange({
      ...value,
      [field]: text,
    });
  };

  return (
    <div className="space-y-4">
      {Object.entries(STORY_ELEMENTS).map(([key, { label, placeholder }]) => (
        <div key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
          <input
            type="text"
            className="w-full p-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            placeholder={placeholder}
            value={value[key as StoryElements] || ''}
            onChange={(e) => handleChange(key as StoryElements, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
};

export default StoryBuilder;