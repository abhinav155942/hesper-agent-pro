
import React from 'react';

type IconProps = {
  className?: string;
};

export const HesperLogoIcon: React.FC<IconProps> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="url(#paint0_linear_logo)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 7L12 12M22 7L12 12M12 22V12" stroke="url(#paint1_linear_logo)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
            <linearGradient id="paint0_linear_logo" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#E0E0E0"/><stop offset="1" stopColor="#A0A0A0"/></linearGradient>
            <linearGradient id="paint1_linear_logo" x1="12" y1="7" x2="12" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#A0A0A0"/><stop offset="1" stopColor="#606060"/></linearGradient>
        </defs>
    </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
  </svg>
);

export const AgentIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9.75v9.75" />
    </svg>
);

export const CodeIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 19.5 9l-2.25 2.25" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m6.75 15.75 2.25-2.25-2.25-2.25" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 17.25 10.5 6.75" />
    </svg>
);

export const AnalyticsIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
);

export const MemoryIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h12A2.25 2.25 0 0 0 20.25 14.25V5.25A2.25 2.25 0 0 0 18 3H6A2.25 2.25 0 0 0 3.75 3Zm0 0h14.5M3.75 6.75h11.25" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5v4.5m-3-3h6" />
    </svg>
);

export const AccessIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM4.5 9.75a8.25 8.25 0 0 1 15 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    </svg>
);

export const MonetizationIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182.553-.44 1.28-.659 2.003-.659.725 0 1.45.22 2.003.659l.879.659m0 0c1.171.879 1.171 2.303 0 3.182C13.536 14.781 12.768 15 12 15c-.725 0-1.45-.22-2.003-.659m0 0A2.25 2.25 0 0 1 12 13.5a2.25 2.25 0 0 1 1.997 1.341" />
    </svg>
);

export const ShareIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm0 0v4.5m0-4.5h4.5m-4.5 0-3.182 3.182a2.25 2.25 0 0 0 0 3.182l3.182 3.182m0-7.072a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Zm0 0v4.5m0-4.5h4.5m-4.5 0 3.182-3.182a2.25 2.25 0 0 1 3.182 0l3.182 3.182m0 0a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Zm0 0v-4.5m0 4.5h-4.5" />
    </svg>
);

export const UserAvatarIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

// General UI Icons
export const LightBulbIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-1.555c1.426-1.426 1.855-3.32 1.556-4.825a.75.75 0 0 0-1.112-.591c-1.503.299-3.4.13-4.825-1.555A5.986 5.986 0 0 0 6.75 6 5.986 5.986 0 0 0 6 7.25c-.3 1.504.13 3.399 1.555 4.825a6.01 6.01 0 0 0 1.555 1.5H12Zm0 0a2.25 2.25 0 0 1-2.25-2.25m2.25 2.25a2.25 2.25 0 0 0 2.25-2.25M12 18v-5.25" />
  </svg>
);

export const ArrowUpIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
  </svg>
);

export const UserCircleIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

export const ToolsIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.495-2.495a1.125 1.125 0 0 1 1.591 0l3.001 3.001a1.125 1.125 0 0 1 0 1.591l-2.495 2.495M11.42 15.17 3 22.592M3.75 3.75 3 4.5m0 0 3.75 3.75M3.75 3.75 7.5 3m-3.75 .75L3 3.75m0 0L.75 3M3 21l3.75-3.75M3.75 18.75 3 18m.75.75 3.75-3.75M3.75 18.75 7.5 21m-3.75-.75L3 21.75m0 0 .75.75M12.75 6.75 11.25 5.25m1.5 1.5L14.25 5.25m-1.5 1.5L11.25 8.25m1.5-1.5L14.25 8.25" />
    </svg>
);

// Chat Panel Icons
export const CheckCircleIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

export const XCircleIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

export const ArrowsPointingInIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5M15 15l5.25 5.25" />
  </svg>
);

export const ArrowsPointingOutIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
  </svg>
);

// Preview Panel Icons
export const ArrowPathIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 11.664 0l3.18-3.185m-3.18-3.18-3.182-3.182a8.25 8.25 0 0 0-11.664 0l-3.18 3.185" />
  </svg>
);

// Tools Panel Icons
export const ChatBubbleLeftRightIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.534A9.75 9.75 0 0 1 12 15.75c-2.948 0-5.613-1.316-7.42-3.415m14.84 0A9.75 9.75 0 0 0 12 5.25c-2.948 0-5.613 1.316-7.42 3.415m14.84 0L19.5 7.5m-15 1.034L4.5 7.5m0 0a2.25 2.25 0 0 1 3.75 0M19.5 7.5a2.25 2.25 0 0 0-3.75 0" />
    </svg>
);
export const WindowMinimizeIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
    </svg>
);
export const WindowMaximizeIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
    </svg>
);
export const XMarkIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

// Tool Logos
export const WhatsAppIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12.01 2.002c-5.522 0-9.999 4.478-9.999 10.001 0 1.756.456 3.406 1.257 4.835l-1.257 4.563 4.678-1.226c1.386.757 2.923 1.183 4.55 1.183h.001c5.522 0 10-4.477 10-10s-4.478-10-10-10.001zm0 0"/> <path d="M17.373 14.623c-.225-.113-1.328-.655-1.533-.73s-.356-.113-.507.113c-.151.225-.58  .73-.71  .882-.132.15-.264.168-.488.056-.225-.113-.944-.349-1.8-1.11-.667-.593-1.11-1.328-1.242-1.553s-.02-.356.1-.47c.104-.105.225-.263.338-.395.113-.132.15-.225.225-.376.075-.15.037-.282-.018-.395-.056-.113-.507-1.222-.693-1.672-.18-.433-.368-.376-.507-.383-.131-.008-.282-.008-.433-.008s-.395.056-.6.317c-.206.263-.787.768-.787 1.875s.804 2.174.918 2.324c.113.15 1.58 2.417 3.824 3.385.54.233.96.376 1.287.48.575.18 1.103.158 1.514.095.45-.075 1.328-.542 1.514-1.067.18-.525.18-.975.132-1.067-.056-.113-.206-.168-.432-.282zm0 0" fill="#fff"/> </svg> );
export const TelegramIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="m9.417 15.181-.397 5.584c.568 0 .814-.244 1.109-.537l2.663-2.545 5.518 4.041c1.012.564 1.725.267 1.998-.931L22.833 2.998c.346-1.659-.908-2.45-2.011-1.986L.51 9.813c-1.62.63-1.612 1.535-.192 1.912l5.242 1.636 12.02-7.556c.576-.354 1.113-.162.662.221L9.417 15.181z"/> </svg> );
export const N8nIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5ZM9.006 4.71a7.25 7.25 0 0 1 5.4 5.4l-1.928.55a5.25 5.25 0 0 0-3.9-3.9l.428-1.928v-.122Zm-.55 1.928a5.25 5.25 0 0 0-3.9 3.9l-1.928-.428v.121a7.25 7.25 0 0 1 5.4-5.4Zm10.072 6.368a7.25 7.25 0 0 1-5.4 5.4l.428 1.928v.121a9.25 9.25 0 0 0 6.9-6.9l-1.928-.55Zm-6.366 5.4a5.25 5.25 0 0 0 3.9-3.9l1.928.428v-.122a7.25 7.25 0 0 1-5.4 5.4l-.428-1.928v.121Z"/> </svg> );
export const SlackIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M9.778 14.222a1.778 1.778 0 1 0 0-3.556H8a1.778 1.778 0 1 0 0 3.556h1.778zm0-5.334a1.778 1.778 0 1 0 0-3.555A1.778 1.778 0 0 0 8 7.11a1.778 1.778 0 0 0 1.778 1.778zm-3.556 0A1.778 1.778 0 1 0 2.667 7.11v1.778a1.778 1.778 0 1 0 3.555 0V8.888zm5.333 0a1.778 1.778 0 1 0 3.556 0V8a1.778 1.778 0 1 0-3.556 0v.888zm0 3.556a1.778 1.778 0 1 0 3.556 0 1.778 1.778 0 0 0-1.778-1.778 1.778 1.778 0 0 0-1.778 1.778zm0 5.333a1.778 1.778 0 1 0 3.556 0v-.888a1.778 1.778 0 1 0-3.556 0v.888zm3.556-3.555a1.778 1.778 0 1 0 0-3.556H16a1.778 1.778 0 1 0 0 3.556h-2.667zm-5.333 3.555a1.778 1.778 0 1 0 0 3.556A1.778 1.778 0 0 0 8 18.89a1.778 1.778 0 0 0 1.778-1.778z m-3.556 0a1.778 1.778 0 1 0 0 3.556v-1.778a1.778 1.778 0 1 0-3.556 0v1.778a1.778 1.778 0 1 0 3.556 0zm12.445-8.888a1.778 1.778 0 1 0-3.556 0v-.888a1.778 1.778 0 1 0 3.556 0v.888zm-5.334 0a1.778 1.778 0 1 0 0-3.555 1.778 1.778 0 0 0-1.778 1.777 1.778 1.778 0 0 0 1.778 1.778zm3.556-3.555a1.778 1.778 0 1 0-3.556 0V8a1.778 1.778 0 1 0 3.556 0V5.333zm-3.556 8.888a1.778 1.778 0 1 0 0 3.556h.889a1.778 1.778 0 1 0 0-3.556h-.889z"/> </svg> );
export const GmailIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M22 5.889V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5.889L11.438 13.4a1 1 0 0 0 1.125 0L22 5.889Z"/> <path d="m21.25 4-8.813 6.969a2 2 0 0 1-2.25 0L2.75 4H21.25Z"/> </svg> );
export const GoogleCalendarIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zM5 8V6h14v2H5z"/> </svg> );
export const GoogleSheetsIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-2 16h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V8h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V8h2v2zM13 9V3.5L18.5 9H13z"/> </svg> );
export const DiscordIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.443.804-.63 1.292a18.23 18.23 0 0 0-5.484 0 18.57 18.57 0 0 0-.63-1.292.074.074 0 0 0-.079-.037A19.791 19.791 0 0 0 3.683 4.37a.074.074 0 0 0-.034.043c-.344 1.328-.586 2.76-.708 4.295a.074.074 0 0 0 .032.067c1.423.95 2.824 1.636 4.198 2.14a.074.074 0 0 0 .085-.022c.115-.171.22-.347.314-.528a.074.074 0 0 0-.017-.084c-.431-.24-.849-.5-1.258-.777a.074.074 0 0 1-.017-.118c.115-.17.22-.347.314-.528a.074.074 0 0 1 .085-.022c2.14.65 4.408.65 6.474 0a.074.074 0 0 1 .085.022c.094.182.2.358.314.528.074.074 0 0 .017.084-.409.277-.827.537-1.258.777a.074.074 0 0 1-.017.118c.094.181.2.357.314.528a.074.074 0 0 0 .085.022c1.374-.504 2.775-1.19 4.198-2.14a.074.074 0 0 0 .032-.067c-.122-1.536-.364-2.967-.708-4.295a.074.074 0 0 0-.034-.043zM8.02 15.33c-1.183 0-2.15-1.085-2.15-2.422s.967-2.422 2.15-2.422c1.192 0 2.15 1.085 2.15 2.422s-.967 2.422-2.15 2.422zm7.96 0c-1.183 0-2.15-1.085-2.15-2.422s.967-2.422 2.15-2.422c1.192 0 2.15 1.085 2.15 2.422s-.967 2.422-2.15 2.422z"/> </svg> );
export const NotionIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12.44 3.012c.15-.002.32-.002.49 0l5.85 1.48c.51.13.88.6.88 1.13v11.83c0 .64-.46 1.17-1.08 1.28L7.49 21.39c-.31.06-.63 0-.94-.09-.5-.14-.84-.6-.84-1.12V6.36c0-.43.24-.82.6-1.01l5.8-3.03c.1-.06.2-.09.33-.11Zm4.62 13.5V6.86l-3.23.8v10.3l3.23-.81Zm-1.8-9.69L9.5 4.95v13.01l3.23 2.08V7.83Zm-.53-1.92-2.7-1.7v12.28l-2.01-.52V4.4l4.7 1.2v.3Z"/> </svg> );
export const StripeIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M19.183 2.003c.48.24.722.72.6 1.2l-2.883 12.012a.933.933 0 0 1-1.141.66l-2.463-.6-.66 2.763c-.12.48-.54.84-1.021.84h-2.16c-.66 0-1.2-.54-1.2-1.2v-.06l2.042-8.587-2.522-.6c-.48-.12-.842-.54-.842-1.02v-2.1l.002-.12c.12-.48.54-.84 1.02-.84l7.21-1.8c.18-.06.36-.06.54 0l4.8 1.202zm-5.463 3.483L9.6 15.6l1.32-.3L13.72 5.466l-2.04-.482z"/> <path d="M4.817 19.997a.933.933 0 0 1-1.14-.66L.814 7.325c-.12-.48.12-.96.6-1.2s1.02-.12 1.2.36l2.883 12.012c.12.48-.12.96-.6 1.2l-.08.02z"/> </svg> );
export const TwilioIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 24c6.628 0 12-5.372 12-12S18.628 0 12 0 0 5.372 0 12s5.372 12 12 12zM8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0zm4-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/> </svg> );
export const SendGridIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M11.38 12a5.38 5.38 0 0 0-4.08 9.35A9.61 9.61 0 0 1 12 2.39a9.61 9.61 0 0 1 4.7 18.96 5.38 5.38 0 0 0-4.08-9.35zM4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0z"/> <path d="M12 10.3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-2.6 5.3a2.6 2.6 0 1 1 5.2 0 2.6 2.6 0 0 1-5.2 0z"/> </svg> );
export const AirtableIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M21.9 8.2L12 1.8 2.1 8.2v7.6l9.9 6.4 9.9-6.4V8.2zM12 14l-4.5-2.7 4.5-2.8 4.5 2.8L12 14zm0 1.2l4.5 2.8v-2.3L12 13.1v2.1zm-4.5 2.8l4.5-2.8v-2.1L7.5 13.1v2.3zM12 4.2l6.5 4-2-1.2-4.5-2.8h-4.5z"/> </svg> );
export const HubSpotIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.23 13.56c-.52.28-1.12.44-1.78.44-1.18 0-2.19-.66-2.5-1.63H9.05v1.59c0 .03-.01.06-.01.09h-1.6V8.44h1.6c0 .02.01.05.01.07v3.29h1.9c.3-.97 1.32-1.63 2.5-1.63.66 0 1.26.16 1.78.44l.6-1.39 1.45.66-.6 1.39c.3.5.47 1.07.47 1.67s-.17 1.17-.47 1.67l.6 1.39-1.45.66-.6-1.39z"/> </svg> );
export const SalesforceIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M8.347 4.232c.677.104 1.353.208 2.03.416a9.55 9.55 0 0 1-2.912 6.552 9.71 9.71 0 0 1-6.656 2.808c-.416 0-.832-.104-1.248-.104v-2.808c.52 0 1.04.104 1.56.104a6.54 6.54 0 0 0 5.408-2.912 6.54 6.54 0 0 0 1.82-4.056zM12.89 19.344a6.55 6.55 0 0 0-1.82-4.056 6.54 6.54 0 0 0-5.408-2.912c-.52 0-1.04-.104-1.56-.104v2.808c.416 0 .832.104 1.248.104a9.71 9.71 0 0 1 6.656 2.808 9.55 9.55 0 0 1 2.912 6.552c.677-.208 1.353-.312 2.03-.416a9.54 9.54 0 0 0-4.088-7.8z"/> </svg> );
export const JiraIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12.01 0C9.925 0 8.05.728 6.561 1.942L12.01 7.23 21.6 1.94A11.93 11.93 0 0 0 12.01 0zm0 24c2.085 0 3.96-.728 5.45-1.942L12.01 16.77 2.421 22.06A11.93 11.93 0 0 0 12.01 24zM22.058 6.551l-5.83 5.312 5.83 5.312a11.93 11.93 0 0 0 0-10.624zM1.961 17.45l5.83-5.313-5.83-5.312a11.93 11.93 0 0 0 0 10.625z"/> </svg> );
export const TrelloIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM11 18H7V6h4v12zm7 0h-4V9h4v9z"/> </svg> );
export const GitHubIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}> <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.25.45.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /> </svg> );
export const OpenAIIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M20.816 17.18a1.693 1.693 0 0 1-2.932 1.693l-4.24-7.345a1.693 1.693 0 0 1 .11-1.9l2.09-3.619a.4.4 0 0 0-.346-.6H9.192a.4.4 0 0 0-.346.6l2.09 3.619a1.693 1.693 0 0 1 .11 1.9l-4.24 7.345a1.693 1.693 0 0 1-2.932-1.693l5.933-10.278a1.693 1.693 0 0 1 2.932-1.692l4.24 7.345a1.693 1.693 0 0 1-.11 1.9l-2.09 3.619a.4.4 0 0 0 .346.6h6.307a.4.4 0 0 0 .346-.6l-2.09-3.619a1.693 1.693 0 0 1-.11-1.9l4.24-7.345a1.693 1.693 0 0 1 2.932 1.692Z"/> </svg> );
export const StabilityAIIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zm-12 9.686c5.347 0 9.686-4.339 9.686-9.686S17.347 2.314 12 2.314 2.314 6.653 2.314 12 6.653 21.686 12 21.686z"/> <circle cx="12" cy="12" r="3.462"/> <circle cx="12" cy="12" r="5.769" fillOpacity=".5"/> </svg> );
export const ReplicateIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M18 10h-4V6h4v4zm-6-6v4H8V4h4zm6 6h-4v4h4v-4zm-6 0v4H8v-4h4zM6 4v4H2V4h4zm6 16v-4h4v4h-4zM6 10v4H2v-4h4zm12 6h-4v4h4v-4zm-6 0v4H8v-4h4zm-6 0v4H2v-4h4z"/> </svg> );
export const MakeIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-8a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm-4-4a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm8 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm-4 8a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"/> </svg> );
export const ZapierIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M3 13.064h6.587V10.21H3zM21 10.21h-6.587v2.854H21zM3 15.918h6.587V13.76h-2.19v-2.854h2.19V8.052h2.195V4h-2.19v2.19H7.283L3 10.21v5.708zm11.391-7.866h2.195V4h-2.195zm0 11.01v4.053h2.195v-4.053zm-2.196-2.146h-2.19v-2.854h2.19z"/> </svg> );
export const ShopifyIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M18.31 16.32c-1.35 0-2.45-1.12-2.45-2.51s1.1-2.51 2.45-2.51c1.35 0 2.45 1.12 2.45 2.51s-1.1 2.51-2.45 2.51zm0-3.61c-.57 0-1.04.48-1.04 1.1s.47 1.1 1.04 1.1c.57 0 1.04-.48 1.04-1.1s-.47-1.1-1.04-1.1zM9.54 13.81c0-1.39-1.1-2.51-2.45-2.51-1.35 0-2.45 1.12-2.45 2.51s1.1 2.51 2.45 2.51c1.35 0 2.45-1.12 2.45-2.51zm-3.48 0c0-.52.47-1.1 1.04-1.1.57 0 1.04.57 1.04 1.1s-.47 1.1-1.04 1.1c-.57 0-1.04-.57-1.04-1.1zM21.75 6.27h-4.38v2.66c0 .48-.4.88-.88.88h-8.21c-.48 0-.88-.4-.88-.88V6.27H3.14c-.48 0-.88.4-.88.88v10.5c0 .48.4.88.88.88h18.61c.48 0 .88-.4.88-.88V7.15c0-.48-.4-.88-.88-.88zM9.01 7.72h6.75c.48 0 .88-.4.88-.88V4.18c0-.48-.4-.88-.88-.88H9.01c-.48 0-.88.4-.88.88v2.66c0 .48.4.88.88.88z"/> </svg> );
export const IntercomIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M18 2H6a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h2v4l4.5-4H18a4 4 0 0 0 4-4V6a4 4 0 0 0-4-4zM8 12V8h2v4zm4 0V8h2v4zm4 0V8h2v4z"/> </svg> );
export const CalendlyIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z"/> </svg> );
export const MailchimpIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.36 9.65c-.23-.1-.49-.16-.76-.16-.62 0-1.17.33-1.48.84-.44.75-.19 1.78.56 2.22.75.44 1.78.19 2.22-.56.1-.17.17-.35.2-.54l-3.32-.93c.2-.65.73-1.1 1.4-1.1.2 0 .4.04.58.11l1.5-1.55c-.56-.23-1.16-.35-1.78-.35-1.9 0-3.46 1.3-3.88 3.06l-1.32.38c-.14-1.2-1.22-2.14-2.48-2.14-.15 0-.3.02-.44.05l-1.16-1.2c.4-.13.82-.2 1.25-.2.52 0 1.01.13 1.44.36l1.49-1.54c-.9-.5-1.97-.78-3.1-.78-2.61 0-4.85 1.76-5.55 4.15l1.63.46c.36-1.35 1.59-2.35 3-2.35.34 0 .68.06 1 .16l-2.08 2.15c-.05-.01-.1-.01-.15-.01-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5c1.1 0 2.05-.71 2.38-1.7l1.37-.39c.07.64.43 1.2 1.01 1.58.21.14.45.24.7.3.06.01.12.02.18.02.58 0 1.1-.25 1.47-.65.75-.81.63-2.05-.28-2.69-.64-.44-1.5-.55-2.28-.27l3.35.94c-.11.83-.64 1.54-1.38 1.93-.3.15-.63.23-.97.23-.52 0-1.02-.2-1.42-.55l-1.55 1.6c.99.64 2.22.98 3.52.98 2.7 0 5-1.88 5.62-4.42l-1.63-.46c-.4 1.5-1.76 2.62-3.36 2.62-.28 0-.55-.04-.81-.12l2.08-2.15s.08.01.12.01c1.38 0 2.5-1.12 2.5-2.5s-1.12-2.5-2.5-2.5z"/> </svg> );
export const ZendeskIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H8v-2h3v2zm0-4H8V9h3v4zm4 4h-3v-2h3v2zm0-4h-3V9h3v4z"/> </svg> );
export const DropboxIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="m6 8 6-4 6 4-6 4-6-4zm0 5 6-4 6 4-6 4-6-4zm6 5-6-4 6 4 6-4-6 4z"/> </svg> );
export const GoogleDriveIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="m7.71 3.5 7.43 13H24L16.29 3.5H7.71zM8.57 4.5l-6.28 11H9.72l5.14-9H8.57zM2.05 16.5l3.22 5.5h13.46l3.22-5.5H2.05z"/> </svg> );
export const FigmaIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zm-5 2H2v5c0 1.65 1.35 3 3 3s3-1.35 3-3v-5zm10 0v5c0 1.65 1.35 3 3 3s3-1.35 3-3v-5h-6zM7 7c0-1.65-1.35-3-3-3S1 5.35 1 7s1.35 3 3 3h3V7z"/> </svg> );
export const AsanaIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <circle cx="12" cy="6" r="3"/> <circle cx="18" cy="18" r="3"/> <circle cx="6" cy="18" r="3"/> </svg> );
export const MondayIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M4 11h4v10H4zM10 4h4v17h-4zM16 7h4v14h-4z"/> </svg> );
export const WordPressIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.64 12.55-1.78-3.95-1.78 3.95h-1.68l-2.48-5.5h1.7l1.6 3.56 1.78-3.95h1.78l1.78 3.95 1.6-3.56h1.7l-2.48 5.5h-1.68zM6.5 8.5h1.78l.89 2.78.89-2.78h1.78v7h-1.78V9.89l-1 3.11h-.78l-1-3.11V15.5H6.5v-7z"/> </svg> );
export const WebflowIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12s4.48 10 10 10 10-4.48 10-10zm-3.5 0c0-1.92-.84-3.61-2.13-4.75L12 12l4.37 4.75c1.29-1.14 2.13-2.83 2.13-4.75zM12 3.5c1.92 0 3.61.84 4.75 2.13L12 12 7.25 5.63C8.39 4.34 10.08 3.5 12 3.5zM3.5 12c0 1.92.84 3.61 2.13 4.75L12 12 5.63 7.25C4.34 8.39 3.5 10.08 3.5 12zm8.5 8.5c-1.92 0-3.61-.84-4.75-2.13L12 12l4.75 6.37c-1.14 1.29-2.83 2.13-4.75 2.13z"/> </svg> );
export const TypeformIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M14 4h-4v10h4v-3h3v-4h-3V4zM4 14h10v3H4v-3z"/> </svg> );
export const ZoomIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M20 5H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-8 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm7-5h-3v-2h3v2z"/> </svg> );
export const MicrosoftTeamsIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8 14H6v-2h7v2zm4-4H6v-2h11v2zm0-4H6V8h11v2z"/> </svg> );
export const OutlookIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM8 12H4V8h4v4zm6 0h-4V8h4v4zm6 0h-4V8h4v4z"/> </svg> );
export const PipedriveIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/> </svg> );
export const FreshdeskIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-11H9v6h2v-6zm4 0h-2v6h2v-6z"/> </svg> );
export const ClickUpIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="m3 14 9-11 9 11-9 7-9-7z"/> </svg> );
export const MiroIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2l-10 6v8l10 6 10-6v-8L12 2zm-8 7.5L12 15l8-5.5L12 4 4 9.5z"/> </svg> );
export const ConfluenceIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H8v4H6V9h2v4h3V9h2v10h-2z"/> </svg> );
export const DatadogIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm-7-3h4v-2H5v2zm14 0h-4v-2h4v2z"/> </svg> );
export const SentryIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/> </svg> );
export const VercelIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2L2 12l10 10 10-10L12 2z"/> </svg> );
export const NetlifyIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="m12 2-10 6v8l10 6 10-6v-8L12 2zm8 13.5L12 20l-8-4.5V9.5L12 5l8 4.5v4z"/> </svg> );
export const FirebaseIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M5 22h14v-2H5v2zm7-2-7-12h14l-7 12z"/> </svg> );
export const SupabaseIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2L2 8v8l10 6 10-6V8l-10-6zm-8 7.5L12 15l8-5.5L12 4 4 9.5z"/> </svg> );
export const MongoDBIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H8v4H6V9h2v4h3V9h2v10h-2z"/> </svg> );
export const PostgreSQLIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm-1-8c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/> </svg> );
export const AWSIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/> </svg> );
export const GoogleCloudIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/> </svg> );
export const CloudflareIcon: React.FC<IconProps> = (props) => ( <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}> <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/> </svg> );
