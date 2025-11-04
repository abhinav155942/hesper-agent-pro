
import React, { useState, useRef, useEffect } from 'react';
import { ArrowPathIcon } from './icons';
import { ActiveTab, AgentVersion } from '../App';

type PreviewPanelProps = {
  activeTab: ActiveTab;
  version: number;
  agentVersion: AgentVersion;
  updateAgentUI: (index: number, newCode: string) => void;
};


const PreviewPanel: React.FC<PreviewPanelProps> = ({ activeTab, version, agentVersion, updateAgentUI }) => {
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const debounceTimeoutRef = useRef<number | null>(null);
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    // When the version changes (i.e., new agent UI is generated), force the iframe to re-render.
    setIframeKey(prevKey => prevKey + 1);
  }, [version]);

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.target.value;
    updateAgentUI(version, newCode);

    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = window.setTimeout(() => {
      setIsUpdating(true);
      setTimeout(() => {
        setIframeKey(prevKey => prevKey + 1); // Force iframe to re-render with new content
        setIsUpdating(false);
      }, 1000);
    }, 1500);
  };
  
  // Clean up debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const currentAgentUI = agentVersion.ui || '';
  const showCodeEditor = activeTab === 'code';

  const renderContent = () => {
    if (showCodeEditor) {
      return (
        <textarea
          value={currentAgentUI}
          onChange={handleCodeChange}
          spellCheck="false"
          className="w-full h-full bg-[#1c1c1c]/90 backdrop-blur-sm border border-zinc-700 rounded-lg p-6 font-mono text-sm text-zinc-300 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
          aria-label="Code editor"
        />
      );
    }
    
    // Default is 'agent' tab
    return (
      <div className="w-full h-full relative">
        <iframe
            key={iframeKey}
            srcDoc={currentAgentUI}
            title="Agent UI Preview"
            sandbox="allow-scripts allow-forms allow-same-origin"
            className="w-full h-full bg-transparent rounded-lg shadow-2xl border border-zinc-700/50"
        />
      </div>
    );
  };
  
  return (
    <div className="flex-1 p-8 relative bg-grid-pattern overflow-auto flex items-center justify-center">
       <div className="w-full h-full relative">
          {renderContent()}
          {isUpdating && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center rounded-lg z-10">
              <div className="flex items-center gap-3 text-lg text-zinc-200">
                <ArrowPathIcon className="h-6 w-6 animate-spin" />
                <span>Updating Agent Preview...</span>
              </div>
            </div>
          )}
        </div>
      
      <style>{`
        .bg-grid-pattern {
            background-image: linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
            background-size: 20px 20px;
        }
      `}</style>
    </div>
  );
};

export default PreviewPanel;
