
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
    ChevronDownIcon, 
    ChatBubbleLeftRightIcon, WindowMinimizeIcon, WindowMaximizeIcon, XMarkIcon, 
    ArrowUpIcon
} from './icons';
import { Tool } from '../App';

type AssistantMessage = {
    author: 'user' | 'assistant';
    content: string;
};

const ToolAssistant: React.FC<{ tool: Tool; onClose: () => void; }> = ({ tool, onClose }) => {
    const [messages, setMessages] = useState<AssistantMessage[]>([]);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const [isMinimized, setIsMinimized] = useState(false);
    const [position, setPosition] = useState({ x: window.innerWidth - 420, y: 80 });
    const dragStartPos = useRef<{ x: number; y: number } | null>(null);
    const dragStartOffset = useRef<{ x: number; y: number } | null>(null);

    useEffect(() => {
        setMessages([{
            author: 'assistant',
            content: `Hello! I'm the assistant for the **${tool.name}** tool. How can I help you with its setup or capabilities?`
        }]);
    }, [tool]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;
        
        const newUserMessage: AssistantMessage = { author: 'user', content: prompt };
        const updatedMessages = [...messages, newUserMessage];
        setMessages(updatedMessages);
        setPrompt('');
        setIsLoading(true);

        const systemPrompt = `You are a helpful and concise AI assistant expert on the "${tool.name}" tool integration.
        Your purpose is to help users understand how to get API keys or webhooks, configure settings, and use the available agent capabilities for this tool.
        Your knowledge is strictly limited to the "${tool.name}" tool. Do not answer questions about other tools.
        
        Tool Information:
        - Name: ${tool.name}
        - Description: ${tool.description}
        - Connection Type: ${tool.connectionType}
        - Available Actions: ${tool.actions.map(a => a.description).join(', ')}.
        - Setup Instructions: ${tool.documentation || "No specific instructions provided, but you can give general advice for this type of tool."}
        
        Keep your answers short and to the point. Use markdown for formatting if needed.`;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-flash-lite-latest',
                contents: [{ role: 'user', parts: [{ text: `CONTEXT:\n${systemPrompt}\n\nQUESTION:\n${prompt}` }] }],
            });
            const assistantResponse: AssistantMessage = {
                author: 'assistant',
                content: response.text
            };
            setMessages(prev => [...prev, assistantResponse]);
        } catch (error) {
            console.error("Tool Assistant Error:", error);
            const errorMessage: AssistantMessage = {
                author: 'assistant',
                content: "Sorry, I ran into an issue. Please try again."
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    // Drag handlers
    const onDragStart = (e: React.MouseEvent<HTMLDivElement>) => {
        dragStartPos.current = { x: e.clientX, y: e.clientY };
        dragStartOffset.current = { x: position.x, y: position.y };
        document.addEventListener('mousemove', onDragMove);
        document.addEventListener('mouseup', onDragEnd);
    };

    const onDragMove = (e: MouseEvent) => {
        if (!dragStartPos.current || !dragStartOffset.current) return;
        const dx = e.clientX - dragStartPos.current.x;
        const dy = e.clientY - dragStartPos.current.y;
        setPosition({
            x: dragStartOffset.current.x + dx,
            y: dragStartOffset.current.y + dy,
        });
    };

    const onDragEnd = () => {
        dragStartPos.current = null;
        dragStartOffset.current = null;
        document.removeEventListener('mousemove', onDragMove);
        document.removeEventListener('mouseup', onDragEnd);
    };

    return (
        <div 
            className="fixed z-50 bg-[#212121] border border-zinc-700/80 rounded-lg shadow-2xl flex flex-col transition-all duration-300"
            style={{ 
                left: `${position.x}px`, 
                top: `${position.y}px`, 
                width: isMinimized ? '300px' : '380px',
                height: isMinimized ? '48px' : '500px',
                maxHeight: '80vh',
            }}
        >
            <div 
                className="h-12 bg-[#2a2a2a] rounded-t-lg flex items-center justify-between px-3 border-b border-zinc-700/80 cursor-grab"
                onMouseDown={onDragStart}
            >
                <div className="flex items-center gap-2">
                    <tool.logo className="h-5 w-5 text-zinc-300" />
                    <span className="font-bold text-sm text-white">{tool.name} Assistant</span>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={() => setIsMinimized(!isMinimized)} className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded">
                        {isMinimized ? <WindowMaximizeIcon className="h-4 w-4" /> : <WindowMinimizeIcon className="h-4 w-4" />}
                    </button>
                     <button onClick={onClose} className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded">
                        <XMarkIcon className="h-4 w-4" />
                    </button>
                </div>
            </div>
             {!isMinimized && (
                <>
                    <div className="flex-1 overflow-y-auto p-3 space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-start gap-2.5 text-sm ${msg.author === 'user' ? 'justify-end' : ''}`}>
                                {msg.author === 'assistant' && <div className="w-6 h-6 flex-shrink-0 bg-zinc-700 rounded-full flex items-center justify-center"><tool.logo className="h-4 w-4 text-zinc-300"/></div>}
                                <div className={`p-2.5 rounded-lg max-w-xs ${msg.author === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-zinc-700 text-zinc-200 rounded-bl-none'}`}>
                                    <p dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-start gap-2.5 text-sm">
                                <div className="w-6 h-6 flex-shrink-0 bg-zinc-700 rounded-full flex items-center justify-center"><tool.logo className="h-4 w-4 text-zinc-300"/></div>
                                <div className="p-2.5 rounded-lg bg-zinc-700 text-zinc-200 rounded-bl-none">
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-2 bg-zinc-400 rounded-full animate-pulse-dot" style={{animationDelay: '0s'}}></div>
                                        <div className="h-2 w-2 bg-zinc-400 rounded-full animate-pulse-dot" style={{animationDelay: '0.2s'}}></div>
                                        <div className="h-2 w-2 bg-zinc-400 rounded-full animate-pulse-dot" style={{animationDelay: '0.4s'}}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>
                    <div className="p-2 border-t border-zinc-700/80">
                        <form onSubmit={handleSendMessage} className="relative">
                            <input
                                ref={textareaRef}
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Ask a question..."
                                className="w-full bg-[#2a2a2a] border border-zinc-700 rounded-md py-1.5 pl-3 pr-9 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                disabled={isLoading}
                            />
                            <button
                                type="submit"
                                className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 bg-zinc-600 hover:bg-zinc-500 rounded-md text-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500"
                                disabled={!prompt.trim() || isLoading}
                            >
                                <ArrowUpIcon className="h-3 w-3" />
                            </button>
                        </form>
                    </div>
                </>
             )}
        </div>
    );
};

const ToolCard: React.FC<{ tool: Tool; onOpenAssistant: (tool: Tool) => void; }> = ({ tool, onOpenAssistant }) => {
    const [apiKey, setApiKey] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [enabledActions, setEnabledActions] = useState<Set<string>>(new Set());
    const [actionConfigs, setActionConfigs] = useState<Record<string, string>>({});
    const [isActionsVisible, setIsActionsVisible] = useState(false);

    const handleSaveSettings = () => {
        if (apiKey.trim()) {
            setIsConnected(true);
        }
    };
    
    const handleDisconnect = () => {
        setIsConnected(false);
        setApiKey('');
        setEnabledActions(new Set());
        setActionConfigs({});
    };

    const handleToggleAction = (actionId: string) => {
        setEnabledActions(prev => {
            const newSet = new Set(prev);
            if (newSet.has(actionId)) newSet.delete(actionId);
            else newSet.add(actionId);
            return newSet;
        });
    };

    const handleActionConfigChange = (actionId: string, value: string) => {
        setActionConfigs(prev => ({ ...prev, [actionId]: value }));
    };

    const placeholderText = tool.connectionType === 'api' ? 'Enter API Key' : 'Enter Webhook URL';

    return (
        <div className="bg-[#1c1c1c] border border-zinc-800 rounded-lg p-4 flex flex-col">
            <div className="flex-grow">
                <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex-shrink-0 bg-zinc-800 rounded-lg flex items-center justify-center">
                            <tool.logo className="h-5 w-5 text-zinc-400" />
                        </div>
                        <h3 className="font-semibold text-white">{tool.name}</h3>
                    </div>
                    <button onClick={() => onOpenAssistant(tool)} className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded-full" title={`Ask ${tool.name} Assistant`}>
                        <ChatBubbleLeftRightIcon className="h-4 w-4" />
                    </button>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{tool.description}</p>
            </div>
            
            {tool.actions.length > 0 && (
                 <div className="border-t border-zinc-700/50 mt-auto pt-4">
                    <button onClick={() => setIsActionsVisible(!isActionsVisible)} className="flex justify-between items-center w-full text-left">
                        <h4 className="text-sm font-semibold text-zinc-300">Agent Capabilities</h4>
                        <ChevronDownIcon className={`h-4 w-4 text-zinc-400 transition-transform ${isActionsVisible ? 'rotate-180' : ''}`} />
                    </button>
                    {isActionsVisible && (
                        <div className="mt-3 space-y-3 pr-2 max-h-40 overflow-y-auto">
                            {tool.actions.map(action => (
                                <div key={action.id}>
                                    <label className="flex items-start gap-2 text-sm text-zinc-300 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={enabledActions.has(action.id)}
                                            onChange={() => handleToggleAction(action.id)}
                                            className="mt-0.5 h-4 w-4 rounded bg-zinc-700 border-zinc-600 text-indigo-500 focus:ring-indigo-600"
                                            disabled={!apiKey.trim() && !isConnected}
                                        />
                                        <span>{action.description}</span>
                                    </label>
                                    {enabledActions.has(action.id) && action.config && (
                                        <div className="mt-2 pl-6">
                                             <input
                                                type={action.config.type}
                                                placeholder={action.config.label}
                                                value={actionConfigs[action.id] || ''}
                                                onChange={(e) => handleActionConfigChange(action.id, e.target.value)}
                                                className="w-full bg-[#2a2a2a] border border-zinc-700 rounded-md px-2 py-1 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                                disabled={!apiKey.trim() && !isConnected}
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
            
            <div className="mt-4">
                <input
                    type={tool.connectionType === 'api' ? 'password' : 'text'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder={placeholderText}
                    className="w-full bg-[#2a2a2a] border border-zinc-700 rounded-md px-3 py-1.5 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    disabled={isConnected}
                />
                <button
                    onClick={isConnected ? handleDisconnect : handleSaveSettings}
                    className={`w-full mt-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                        isConnected
                            ? 'bg-red-800/50 text-red-300 hover:bg-red-800/80'
                            : 'bg-indigo-600 text-white hover:bg-indigo-500 disabled:bg-zinc-700 disabled:text-zinc-400'
                    }`}
                    disabled={!apiKey.trim() && !isConnected}
                >
                    {isConnected ? 'Disconnect' : 'Save Settings'}
                </button>
            </div>
        </div>
    );
};

type ToolsPanelProps = {
    toolsData: Tool[];
};

const ToolsPanel: React.FC<ToolsPanelProps> = ({ toolsData }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState<'all' | 'api' | 'webhook'>('all');
    const [categoryFilter, setCategoryFilter] = useState<'all' | string>('all');
    const [assistantTool, setAssistantTool] = useState<Tool | null>(null);

    const categories = useMemo(() => {
        const uniqueCategories = [...new Set(toolsData.map(t => t.category))];
        return uniqueCategories.sort();
    }, [toolsData]);

    const categoriesToRender = categoryFilter === 'all' ? categories : [categoryFilter];

    let totalFilteredTools = 0;

    return (
        <div className="flex-1 flex flex-col bg-[#111111] overflow-hidden">
            {assistantTool && <ToolAssistant tool={assistantTool} onClose={() => setAssistantTool(null)} />}
            <div className="p-8 pb-4">
                <h1 className="text-2xl font-bold text-white">Tool Integrations</h1>
                <p className="text-zinc-400 mt-1">Connect Hesper to your favorite tools to enhance your agents' capabilities.</p>
                <div className="mt-6 flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Search by name or capability (e.g., send email)..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full max-w-lg bg-[#2a2a2a] border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                         <div className="flex items-center gap-2 p-1 bg-zinc-800/50 rounded-lg">
                            <button onClick={() => setTypeFilter('all')} className={`px-3 py-1 text-sm rounded-md transition-colors ${typeFilter === 'all' ? 'bg-zinc-700 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700/50'}`}>All</button>
                            <button onClick={() => setTypeFilter('api')} className={`px-3 py-1 text-sm rounded-md transition-colors ${typeFilter === 'api' ? 'bg-zinc-700 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700/50'}`}>API</button>
                            <button onClick={() => setTypeFilter('webhook')} className={`px-3 py-1 text-sm rounded-md transition-colors ${typeFilter === 'webhook' ? 'bg-zinc-700 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700/50'}`}>Webhook</button>
                        </div>
                        <div className="flex items-center gap-2 p-1 bg-zinc-800/50 rounded-lg flex-wrap">
                            <button onClick={() => setCategoryFilter('all')} className={`px-3 py-1 text-sm rounded-md transition-colors ${categoryFilter === 'all' ? 'bg-zinc-700 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700/50'}`}>All Categories</button>
                            {categories.map(cat => (
                                <button key={cat} onClick={() => setCategoryFilter(cat)} className={`px-3 py-1 text-sm rounded-md transition-colors ${categoryFilter === cat ? 'bg-zinc-700 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700/50'}`}>{cat}</button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 pt-4">
                {categoriesToRender.map(category => {
                    const toolsForCategory = toolsData.filter(tool => {
                        if (tool.category !== category) return false;

                        const typeMatch = typeFilter === 'all' || tool.connectionType === typeFilter;
                        if (!typeMatch) return false;

                        if (!searchTerm.trim()) return true;

                        const lowercasedTerm = searchTerm.toLowerCase();
                        const nameMatch = tool.name.toLowerCase().includes(lowercasedTerm);
                        const descriptionMatch = tool.description.toLowerCase().includes(lowercasedTerm);
                        const capabilityMatch = tool.actions.some(action => action.description.toLowerCase().includes(lowercasedTerm));
                        return nameMatch || descriptionMatch || capabilityMatch;
                    });

                    totalFilteredTools += toolsForCategory.length;

                    if (toolsForCategory.length === 0) return null;

                    return (
                        <div key={category} className="mb-10">
                            <h2 className="text-xl font-semibold text-white mb-4 border-b border-zinc-800 pb-2">{category}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {toolsForCategory.map(tool => (
                                    <ToolCard key={tool.id} tool={tool} onOpenAssistant={setAssistantTool} />
                                ))}
                            </div>
                        </div>
                    )
                })}
                 {totalFilteredTools === 0 && (
                    <div className="text-center py-16">
                        <p className="text-zinc-400">No tools found for your search and filter criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ToolsPanel;
