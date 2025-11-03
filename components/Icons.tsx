
import React from 'react';

export const Icon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" />
);

export const BookOpenIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path d="M5 3c-1.105 0-2 .895-2 2v10c0 1.105.895 2 2 2h10c1.105 0 2-.895 2-2V5c0-1.105-.895-2-2-2H5zm0 2h10v10H5V5z" clipRule="evenodd" fillRule="evenodd"></path>
        <path d="M10 6H6v2h4V6zm0 4H6v2h4v-2zm-4 4h4v2H6v-2z"></path>
    </Icon>
);

export const PuzzlePieceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path d="M12.5 8.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm1.75 1.5a.75.75 0 100-1.5.75.75 0 000 1.5zM15 8.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm-5 1.5a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm1.5 1.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 15a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 9.75a.75.75 0 100-1.5.75.75 0 000 1.5zm.75 1.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm1.5-1.5a.75.75 0 100-1.5.75.75 0 000 1.5zM9.75 12a.75.75 0 100-1.5.75.75 0 000 1.5zm.75 1.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm1.5-1.5a.75.75 0 100-1.5.75.75 0 000 1.5z"></path>
        <path clipRule="evenodd" d="M3 4.75A.75.75 0 013.75 4h12.5a.75.75 0 01.75.75v10.5a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V4.75zM4.5 5.5v9h11v-9h-11z" fillRule="evenodd"></path>
    </Icon>
);

export const MegaphoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path clipRule="evenodd" d="M12.25 3.25a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5zM10 5.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM15 6a.75.75 0 000-1.5h1.5a.75.75 0 000 1.5H15zM12.25 8.75a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5zM10 10.75a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM15 12a.75.75 0 000-1.5h1.5a.75.75 0 000 1.5H15zM3.25 3.25a.75.75 0 00-1.5 0v13.5a.75.75 0 001.5 0V3.25zM5 8.75a.75.75 0 00-1.5 0v2.5a.75.75 0 001.5 0v-2.5zM7.5 7.25a.75.75 0 00-1.5 0v5.5a.75.75 0 001.5 0v-5.5z" fillRule="evenodd"></path>
    </Icon>
);

export const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></Icon>
);

export const ChevronUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd"></path></Icon>
);

export const LightBulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path d="M9 18a1 1 0 01-1-1v-1a1 1 0 112 0v1a1 1 0 01-1 1zm-5.5-2.5a.5.5 0 010-1h1a.5.5 0 010 1h-1zm10 0a.5.5 0 010-1h1a.5.5 0 010 1h-1zM6 13a4 4 0 118 0H6z"></path>
        <path clipRule="evenodd" d="M10 2a7 7 0 100 14 7 7 0 000-14zM4.136 5.864a5 5 0 117.728 6.272.75.75 0 00-1.06-1.06A3.5 3.5 0 106.25 6.25a.75.75 0 00-1.06 1.061 5 5 0 01-1.054-1.447z" fillRule="evenodd"></path>
    </Icon>
);

export const MicrophoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-1a6 6 0 11-12 0H3a7.001 7.001 0 006 6.93V17H7a1 1 0 100 2h6a1 1 0 100-2h-2v-2.07z" clipRule="evenodd"></path></Icon>
);
export const StopIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd"></path></Icon>
);
export const PlayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></Icon>
);
export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M5 2a1 1 0 011 1v1.586l.707-.707a1 1 0 011.414 1.414l-.707.707H9a1 1 0 110 2H7.586l.707.707a1 1 0 01-1.414 1.414l-.707-.707V12a1 1 0 11-2 0V9.586l-.707.707a1 1 0 01-1.414-1.414l.707-.707H4a1 1 0 110-2h1.586l-.707-.707a1 1 0 011.414-1.414l.707.707V3a1 1 0 011-1zm10 2a1 1 0 011 1v1.586l.707-.707a1 1 0 111.414 1.414l-.707.707H19a1 1 0 110 2h-1.586l.707.707a1 1 0 11-1.414 1.414l-.707-.707V12a1 1 0 11-2 0V9.586l-.707.707a1 1 0 01-1.414-1.414l.707-.707H14a1 1 0 110-2h1.586l-.707-.707a1 1 0 011.414-1.414l.707.707V5a1 1 0 011-1zM10 14a1 1 0 011 1v1.586l.707-.707a1 1 0 111.414 1.414l-.707.707H15a1 1 0 110 2h-1.586l.707.707a1 1 0 11-1.414 1.414l-.707-.707V22a1 1 0 11-2 0v-1.586l-.707.707a1 1 0 11-1.414-1.414l.707-.707H8a1 1 0 110-2h1.586l-.707-.707a1 1 0 011.414-1.414l.707.707V15a1 1 0 011-1z" clipRule="evenodd"></path></Icon>
);

export const DocumentTextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <Icon {...props}><path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 2a1 1 0 00-1 1v1a1 1 0 001 1h8a1 1 0 001-1V7a1 1 0 00-1-1H6zm1 4a1 1 0 100 2h6a1 1 0 100-2H7zm-1 3a1 1 0 00-1 1v1a1 1 0 001 1h4a1 1 0 001-1v-1a1 1 0 00-1-1H6z" clipRule="evenodd"></path></Icon>
);

export const RocketLaunchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><path d="M10 2a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 2zM10 15a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 15zM4.636 4.636a.75.75 0 011.06 0l1.06 1.06a.75.75 0 01-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zm10.728 10.728a.75.75 0 01-1.06 0l-1.06-1.06a.75.75 0 011.06-1.06l1.06 1.06a.75.75 0 010 1.06zM15.364 4.636a.75.75 0 010 1.06l-1.06 1.06a.75.75 0 01-1.06-1.06l1.06-1.06a.75.75 0 011.06 0zm-10.728 10.728a.75.75 0 010-1.06l1.06-1.06a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 01-1.06 0zM18 10a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5A.75.75 0 0118 10zM3.75 10.75a.75.75 0 010-1.5h1.5a.75.75 0 010 1.5h-1.5z"></path><path clipRule="evenodd" d="M10 4.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM8.5 10a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" fillRule="evenodd"></path></Icon>
);
// Fix: Add ArrowPathIcon to resolve import errors.
export const ArrowPathIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path fillRule="evenodd" d="M10 2a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V4.432a6.5 6.5 0 106.07 7.74.75.75 0 011.233.82 8 8 0 11-9.398-10.435.75.75 0 01.845.223z" clipRule="evenodd" />
    </Icon>
);
export const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}>
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
        <path clipRule="evenodd" d="M2.5 9.5A5.5 5.5 0 018 4h4a5.5 5.5 0 015.5 5.5v2A5.5 5.5 0 0112 17H8a5.5 5.5 0 01-5.5-5.5v-2zM8 5.5A4.5 4.5 0 003.5 10v2A4.5 4.5 0 008 16.5h4A4.5 4.5 0 0016.5 12v-2A4.5 4.5 0 0012 5.5H8z" fillRule="evenodd"></path>
    </Icon>
);

export const VideoCameraIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 8a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H8a1 1 0 01-1-1V8z" clipRule="evenodd"></path><path d="M1.25 6.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5h-1.5zM17.25 6.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5h-1.5z"></path></Icon>
);

export const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><path d="M7 8a3 3 0 100-6 3 3 0 000 6zM14.5 8a3 3 0 100-6 3 3 0 000 6zM4.085 9.914a3.502 3.502 0 00-2.001 3.585A1.5 1.5 0 003.5 15h7a1.5 1.5 0 001.416-1.5 3.502 3.502 0 00-2.001-3.585A3.001 3.001 0 017 8.5a3.001 3.001 0 012.915 1.414zM13.416 13.5a1.5 1.5 0 001.415-1.5 3.502 3.502 0 00-2.001-3.585A3 3 0 0114.5 7a3 3 0 01.585 5.914 3.502 3.502 0 00-2.001 3.585A1.5 1.5 0 0014.5 18h.5a.75.75 0 00.75-.75v-3a.75.75 0 00-.75-.75h-.584z"></path></Icon>
);
