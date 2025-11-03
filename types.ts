// Fix: Import ElementType from react to resolve type error.
import type { ElementType } from 'react';

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface SectionContent {
  id: string;
  title: string;
  description: string;
  component: 'TextArea' | 'Checklist' | 'StoryBuilder' | 'KnowledgeTrapTool' | 'Recorder' | 'HumanConnectionPractice' | 'AudienceSimulator';
  props?: {
    placeholder?: string;
    items?: ChecklistItem[];
    // other props specific to components
  };
}

export interface ModuleContent {
  id: string;
  title: string;
  subtitle: string;
  // Fix: Use ElementType directly instead of React.ElementType.
  icon: ElementType;
  sections: SectionContent[];
}

export interface UserData {
  [moduleId: string]: {
    [sectionId: string]: any;
  };
}