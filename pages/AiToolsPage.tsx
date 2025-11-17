
import React, { useState, FormEvent, useRef } from 'react';
import { ChatMessage, StoryboardScene } from '../types';
import { generateChatResponse, generateImage, generateStoryboardPrompts } from '../services/geminiService';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


const AiToolsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'chatbot' | 'image' | 'storyboard'>('chatbot');

    return (
        <div className="container mx-auto px-6 py-12 animate-fadeIn">
            <h1 className="text-4xl font-extrabold text-center mb-8">AI-Powered Tools</h1>
            <div className="flex justify-center border-b border-gray-700 mb-8">
                <button onClick={() => setActiveTab('chatbot')} className={`px-6 py-3 font-semibold transition-colors duration-300 ${activeTab === 'chatbot' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-amber-400'}`}>AI Chatbot</button>
                <button onClick={() => setActiveTab('image')} className={`px-6 py-3 font-semibold transition-colors duration-300 ${activeTab === 'image' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-amber-400'}`}>Image Generator</button>
                <button onClick={() => setActiveTab('storyboard')} className={`px-6 py-3 font-semibold transition-colors duration-300 ${activeTab === 'storyboard' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-amber-400'}`}>Storyboard Generator</button>
            </div>

            <div className="max-w-4xl mx-auto">
                {activeTab === 'chatbot' && <Chatbot />}
                {activeTab === 'image' && <ImageGenerator />}
                {activeTab === 'storyboard' && <StoryboardGenerator />}
            </div>
        </div>
    );
};

// Chatbot Component
const Chatbot: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(scrollToBottom, [messages]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const botResponseText = await generateChatResponse(input);
        const botMessage: ChatMessage = { sender: 'bot', text: botResponseText };
        
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
    };

    return (
        <div className="bg-gray-900 rounded-lg shadow-xl p-4 flex flex-col h-[70vh]">
            <div className="flex-grow overflow-y-auto pr-2 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-lg px-4 py-2 rounded-xl ${msg.sender === 'user' ? 'bg-amber-400 text-black' : 'bg-gray-800 text-gray-200'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isLoading && <div className="flex justify-start"><div className="bg-gray-800 text-gray-200 px-4 py-2 rounded-xl">...</div></div>}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSubmit} className="mt-4 flex">
                <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about our cars..." className="flex-grow bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
                <button type="submit" disabled={isLoading} className="bg-amber-400 hover:bg-amber-500 text-black font-bold py-2 px-6 rounded-r-lg transition-colors duration-300 disabled:bg-gray-600">Send</button>
            </form>
        </div>
    );
};

// ImageGenerator Component
const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;
        setIsLoading(true);
        setError('');
        setImageUrl('');
        try {
            const url = await generateImage(prompt);
            setImageUrl(url);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-900 rounded-lg shadow-xl p-6">
            <form onSubmit={handleSubmit}>
                <textarea
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    placeholder="Enter a prompt to generate an image... e.g., A futuristic BMW driving on Mars"
                    className="w-full bg-gray-800 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                    rows={3}
                />
                <button type="submit" disabled={isLoading} className="w-full mt-4 bg-amber-400 hover:bg-amber-500 text-black font-bold py-3 rounded-lg transition-colors duration-300 disabled:bg-gray-600">
                    {isLoading ? 'Generating...' : 'Generate Image'}
                </button>
            </form>
            {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
            {isLoading && <div className="text-center mt-4">Generating your image, this may take a moment...</div>}
            {imageUrl && (
                <div className="mt-6">
                    <img src={imageUrl} alt="Generated" className="rounded-lg shadow-lg mx-auto max-w-full" />
                </div>
            )}
        </div>
    );
};

// StoryboardGenerator Component
const StoryboardGenerator: React.FC = () => {
    const [script, setScript] = useState('');
    const [scenes, setScenes] = useState<StoryboardScene[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [error, setError] = useState('');

    const dragItem = useRef<number | null>(null);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setScript(e.target?.result as string);
            };
            reader.readAsText(file);
        }
    };

    const handleSort = () => {
        if (dragItem.current === null || dropTargetIndex === null || dragItem.current === dropTargetIndex) {
            return;
        }
        
        const scenesClone = [...scenes];
        const draggedItemContent = scenesClone.splice(dragItem.current, 1)[0];
        scenesClone.splice(dropTargetIndex, 0, draggedItemContent);
        setScenes(scenesClone);
    };

    const handleDownloadPdf = async () => {
        if (scenes.length === 0) return;
        setIsDownloading(true);
        setError('');
        try {
            const pdf = new jsPDF('p', 'mm', 'a4');
            const sceneElements = document.querySelectorAll<HTMLDivElement>('[data-scene-id]');

            for (let i = 0; i < sceneElements.length; i++) {
                const element = sceneElements[i];
                const canvas = await html2canvas(element, { backgroundColor: '#1f2937' }); // bg-gray-800
                const imgData = canvas.toDataURL('image/png');
                
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const imgProps = pdf.getImageProperties(imgData);
                const imageWidthOnPdf = pdfWidth - 20; // 10mm margin on each side
                const imageHeightOnPdf = (imgProps.height * imageWidthOnPdf) / imgProps.width;
                const position = 15; // Initial top margin

                if (i > 0) {
                    pdf.addPage();
                }

                pdf.setFontSize(16).text(`Scene ${i + 1}`, pdfWidth / 2, 10, { align: 'center' });
                pdf.addImage(imgData, 'PNG', 10, position, imageWidthOnPdf, imageHeightOnPdf);
                
                const promptText = scenes[i].prompt;
                const textYPosition = position + imageHeightOnPdf + 5; // 5mm margin below image
                pdf.setFontSize(10);
                const splitText = pdf.splitTextToSize(`Prompt: "${promptText}"`, pdfWidth - 20);
                pdf.text(splitText, 10, textYPosition);
            }
            pdf.save('storyboard.pdf');
        } catch (err) {
            setError('Failed to generate PDF. Please try again.');
        } finally {
            setIsDownloading(false);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!script.trim()) return;
        setIsLoading(true);
        setError('');
        setScenes([]);

        try {
            const prompts = await generateStoryboardPrompts(script);
            const imagePromises = prompts.map(p => generateImage(`cinematic storyboard panel, ${p}`));
            const imageUrls = await Promise.all(imagePromises);
            
            const newScenes = prompts.map((prompt, index) => ({
                prompt,
                imageUrl: imageUrls[index]
            }));
            setScenes(newScenes);

        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const cleanupDragState = () => {
        dragItem.current = null;
        setDraggedIndex(null);
        setDropTargetIndex(null);
    };

    return (
        <div className="bg-gray-900 rounded-lg shadow-xl p-6">
            <form onSubmit={handleSubmit}>
                <textarea
                    value={script}
                    onChange={e => setScript(e.target.value)}
                    placeholder="Paste your script here or upload a .txt file"
                    className="w-full bg-gray-800 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                    rows={8}
                />
                 <div className="mt-4 flex justify-between items-center">
                    <input type="file" accept=".txt" onChange={handleFileChange} className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-amber-100 file:text-amber-800 hover:file:bg-amber-200"/>
                    <button type="submit" disabled={isLoading} className="bg-amber-400 hover:bg-amber-500 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300 disabled:bg-gray-600">
                        {isLoading ? 'Generating...' : 'Create Storyboard'}
                    </button>
                </div>
            </form>
            {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
            {isLoading && <div className="text-center mt-4">Analyzing script and generating images... This may take a while.</div>}
            
            {scenes.length > 0 && (
                <div className="mt-8">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <h3 className="text-2xl font-bold">Your Storyboard</h3>
                            <p className="text-sm text-gray-400">Drag and drop scenes to reorder.</p>
                        </div>
                        <button
                            onClick={handleDownloadPdf}
                            disabled={isDownloading}
                            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 disabled:bg-gray-500 flex items-center space-x-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                            <span>{isDownloading ? 'Downloading...' : 'Download PDF'}</span>
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {scenes.map((scene, index) => (
                            <div 
                                key={scene.imageUrl + index} 
                                data-scene-id={`scene-${index}`}
                                draggable
                                onDragStart={() => {
                                    dragItem.current = index;
                                    setDraggedIndex(index);
                                }}
                                onDragEnter={() => setDropTargetIndex(index)}
                                onDragLeave={() => setDropTargetIndex(null)}
                                onDrop={() => {
                                    handleSort();
                                    cleanupDragState();
                                }}
                                onDragOver={(e) => e.preventDefault()}
                                onDragEnd={cleanupDragState}
                                className={`bg-gray-800 rounded-lg p-4 cursor-grab active:cursor-grabbing transition-all duration-300 ease-in-out relative
                                    ${draggedIndex === index ? 'opacity-50' : 'opacity-100'}
                                `}
                            >
                                {dropTargetIndex === index && draggedIndex !== null && draggedIndex !== index && (
                                    <div className="absolute inset-0 border-2 border-dashed border-amber-400 rounded-lg bg-gray-900 bg-opacity-50 flex items-center justify-center pointer-events-none">
                                        <span className="text-amber-400 font-semibold">Drop Here</span>
                                    </div>
                                )}
                                <img src={scene.imageUrl} alt={`Scene ${index + 1}`} className="w-full rounded-md mb-2 pointer-events-none"/>
                                <p className="text-sm text-gray-300 italic">"{scene.prompt}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


export default AiToolsPage;
