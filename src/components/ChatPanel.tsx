
import React, { useState, useRef, useEffect } from 'react';
import { LightBulbIcon, ArrowUpIcon, UserCircleIcon, AgentIcon, CheckCircleIcon, XCircleIcon, ArrowsPointingInIcon, ArrowsPointingOutIcon } from './icons';
import { Message, ConfirmationStatus, Tool } from '../App';

type ChatPanelProps = {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (prompt: string) => void;
  onConfirmBuild: (messageId: number) => void;
  onCancelBuild: (messageId: number) => void;
  onToggleCollapse: (messageId: number) => void;
  toolsData: Tool[];
}

const formatInlineText = (text: string) => {
    // Process bold **text**
    const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return { __html: bolded };
};

const MarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
    const elements: React.ReactNode[] = [];
    if (!text) return null;
    
    const lines = text.split('\n');
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        const trimmedLine = line.trim();

        // Check for Unordered List
        if (trimmedLine.startsWith('* ')) {
            const listItems: string[] = [];
            while (i < lines.length && lines[i].trim().startsWith('* ')) {
                listItems.push(lines[i].trim().substring(2));
                i++;
            }
            elements.push(
                <ul key={`ul-${i}`} className="list-disc list-inside space-y-1 my-2 pl-2">
                    {listItems.map((item, index) => (
                        <li key={index} dangerouslySetInnerHTML={formatInlineText(item)} />
                    ))}
                </ul>
            );
            continue;
        }

        // Check for Ordered List
        if (/^\d+\.\s/.test(trimmedLine)) {
            const listItems: string[] = [];
            while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
                listItems.push(lines[i].trim().replace(/^\d+\.\s/, ''));
                i++;
            }
             elements.push(
                <ol key={`ol-${i}`} className="list-decimal list-inside space-y-1 my-2 pl-2">
                    {listItems.map((item, index) => (
                        <li key={index} dangerouslySetInnerHTML={formatInlineText(item)} />
                    ))}
                </ol>
            );
            continue;
        }

        // Check for Table
        const isTableLine = (l: string) => l.trim().startsWith('|') && l.trim().endsWith('|');
        const isSeparatorLine = (l: string) => /^\|(?:\s*:?-+:?\s*\|)+$/.test(l.trim());

        if (isTableLine(line) && i + 1 < lines.length && isSeparatorLine(lines[i + 1])) {
            const headerLine = lines[i];
            const headers = headerLine.split('|').map(h => h.trim()).slice(1, -1);
            
            const rows: string[][] = [];
            i += 2; // Skip header and separator
            while (i < lines.length && isTableLine(lines[i])) {
                 rows.push(lines[i].split('|').map(c => c.trim()).slice(1, -1));
                 i++;
            }

            elements.push(
                <div key={`table-wrapper-${i}`} className="my-3 overflow-x-auto">
                    <table key={`table-${i}`} className="min-w-full text-sm text-left border border-zinc-700 border-collapse">
                        <thead className="bg-zinc-800">
                            <tr>
                                {headers.map((header, index) => (
                                    <th key={index} className="p-2 border-b border-zinc-700 font-semibold" dangerouslySetInnerHTML={formatInlineText(header)} />
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="border-b border-zinc-700 last:border-b-0 hover:bg-zinc-800/50">
                                    {row.map((cell, cellIndex) => (
                                        <td key={cellIndex} className="p-2" dangerouslySetInnerHTML={formatInlineText(cell)} />
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
            continue;
        }

        // Default to Paragraph
        if (line) {
            elements.push(<p key={`p-${i}`} dangerouslySetInnerHTML={formatInlineText(line)} />);
        }
        
        i++;
    }

    return <>{elements}</>;
};

const ConfirmationDisplay: React.FC<{
    message: Message;
    onConfirm: (msgId: number) => void;
    onCancel: (msgId: number) => void;
    onToggleCollapse: (msgId: number) => void;
    toolsData: Tool[];
}> = ({ message, onConfirm, onCancel, onToggleCollapse, toolsData }) => {
    const { id, plan, confirmationStatus, isCollapsed, tools } = message;

    const usedTools = tools && tools.length > 0
        ? tools.map(toolId => toolsData.find(t => t.id === toolId)).filter(Boolean) as Tool[]
        : [];

    const header = (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
                <LightBulbIcon className="h-4 w-4 text-yellow-400" />
                <span className="font-semibold text-white">Build Plan</span>
                 {confirmationStatus === 'approved' && <span className="text-xs text-green-400 bg-green-900/50 px-2 py-0.5 rounded-full">Approved</span>}
                 {confirmationStatus === 'cancelled' && <span className="text-xs text-red-400 bg-red-900/50 px-2 py-0.5 rounded-full">Cancelled</span>}
            </div>
            {confirmationStatus !== 'pending' && (
                <button onClick={() => onToggleCollapse(id)} className="p-1 text-zinc-400 hover:text-white">
                    {isCollapsed ? <ArrowsPointingOutIcon className="h-4 w-4" /> : <ArrowsPointingInIcon className="h-4 w-4" />}
                </button>
            )}
        </div>
    );
    
    if (isCollapsed) {
        return (
            <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-3">
                {header}
            </div>
        );
    }

    return (
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 space-y-4">
            {header}
            <div>
                 <div className="text-zinc-300 text-sm space-y-2">
                    <MarkdownRenderer text={plan!} />
                 </div>
            </div>

            {usedTools.length > 0 && (
                <div className="pt-3 mt-3 border-t border-zinc-700/50">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Tools Included</h4>
                    <div className="flex flex-wrap gap-2">
                        {usedTools.map(tool => (
                            <div key={tool.id} className="flex items-center gap-2 bg-zinc-700/50 px-2.5 py-1.5 rounded-md">
                                <tool.logo className="h-4 w-4 text-zinc-300" />
                                <span className="text-sm text-zinc-200 font-medium">{tool.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {confirmationStatus === 'pending' && (
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => onConfirm(id)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm text-white font-medium transition-colors"
                    >
                        <CheckCircleIcon className="h-4 w-4" />
                        <span>Confirm & Build</span>
                    </button>
                    <button
                        onClick={() => onCancel(id)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-1.5 bg-zinc-700 hover:bg-zinc-600 rounded-md text-sm text-zinc-200 font-medium transition-colors"
                    >
                        <XCircleIcon className="h-4 w-4" />
                        <span>Cancel</span>
                    </button>
                </div>
            )}
        </div>
    );
};


const ChatPanel: React.FC<ChatPanelProps> = ({ messages, isLoading, onSendMessage, onConfirmBuild, onCancelBuild, onToggleCollapse, toolsData }) => {
  const [prompt, setPrompt] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      textarea.style.height = `${scrollHeight}px`;
    }
  }, [prompt]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onSendMessage(prompt);
    setPrompt('');
  };

  const isPendingConfirmation = messages.some(m => m.confirmationStatus === 'pending');

  return (
    <aside className="w-[380px] flex-shrink-0 bg-[#161616] border-r border-zinc-800 flex flex-col p-4">
      <div className="flex-1 overflow-y-auto space-y-6 pr-2">
        {messages.map((msg) => {
          if (msg.isConfirmation) {
              return <ConfirmationDisplay 
                        key={msg.id} 
                        message={msg} 
                        onConfirm={onConfirmBuild} 
                        onCancel={onCancelBuild}
                        onToggleCollapse={onToggleCollapse}
                        toolsData={toolsData}
                     />
          }
          return (
            <div key={msg.id} className="text-zinc-300">
              {msg.author === 'user' ? (
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 flex-shrink-0 bg-zinc-700 rounded-full flex items-center justify-center">
                      <UserCircleIcon className="h-4 w-4 text-zinc-400" />
                  </div>
                  <div className="flex-1 pt-0.5"><p>{msg.content}</p></div>
                </div>
              ) : (
                  <div className="space-y-4">
                      {msg.id === 1 && (
                          <div className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
                              <LightBulbIcon className="h-4 w-4 text-yellow-400" />
                              <span>Hesper is ready</span>
                          </div>
                      )}
                      <div className="space-y-2">
                        <MarkdownRenderer text={msg.content} />
                      </div>
                  </div>
              )}
            </div>
          );
        })}
        {isLoading && messages.find(m => m.id === messages[messages.length-1].id)?.author === 'user' && (
           <div className="text-zinc-300">
             <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
                    <LightBulbIcon className="h-4 w-4 text-yellow-400 animate-pulse" />
                    <span>Thinking...</span>
                </div>
                <div className="h-10 w-full bg-zinc-800 rounded-lg animate-pulse"></div>
             </div>
           </div>
        )}
        {messages.some(m => m.confirmationStatus === 'executing') && (
           <div className="text-zinc-300">
             <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
                    <AgentIcon className="h-4 w-4 text-indigo-400 animate-pulse" />
                    <span>Executing build...</span>
                </div>
                <div className="h-10 w-full bg-zinc-800 rounded-lg animate-pulse"></div>
             </div>
           </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="mt-4 flex-shrink-0">
        <form onSubmit={handleSendMessage} className="bg-[#2a2a2a] border border-zinc-700 rounded-xl p-3">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage(e);
              }
            }}
            placeholder="Ask Hesper to make changes..."
            className="w-full bg-transparent resize-none focus:outline-none text-zinc-200 placeholder-zinc-500 max-h-40"
            rows={1}
            disabled={isLoading || isPendingConfirmation}
          />
          <div className="flex justify-end items-center mt-2">
            <button 
              type="submit" 
              className="p-2 bg-zinc-700 hover:bg-zinc-600 rounded-md text-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors"
              disabled={!prompt.trim() || isLoading || isPendingConfirmation}
              aria-label="Send message"
            >
                <ArrowUpIcon className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </aside>
  );
};

export default ChatPanel;
