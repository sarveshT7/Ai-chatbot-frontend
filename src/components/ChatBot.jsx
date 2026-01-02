import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, CheckCircle, AlertCircle, Wrench, Package, Tag } from "lucide-react";
import AssetListCard from "./AssetListCard";
import AssetDetailCard from "./AssetDetailCard";
import MaintenanceUpdateCard from "./MaintenanceUpdateCard";

const ChatBot = () => {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const chatBoxRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const sendMessage = async () => {
        if (!message.trim() || loading) return;

        const userMessage = message.trim();
        setMessages(prev => [...prev, { sender: "user", text: userMessage, timestamp: new Date() }]);
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8000/api/v1/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMessage })
            });

            if (!response.ok) throw new Error("Network response was not ok");

            const data = await response.json();
            console.log("API Response:", data);

            setMessages(prev => [
                ...prev,
                {
                    sender: "bot",
                    responseType: data.type || "text",
                    text: data.message || data.reply || "No response received",
                    data: data.data || null,
                    timestamp: new Date()
                }
            ]);
        } catch (error) {
            console.error("API Error:", error);
            setMessages(prev => [
                ...prev,
                { sender: "bot", text: "Unable to connect. Please check your connection and try again.", timestamp: new Date() }
            ]);
        } finally {
            setLoading(false);
            inputRef.current?.focus();
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const renderBotMessage = (msg) => {
        if (msg.responseType === "list" && msg.data && Array.isArray(msg.data)) {
            return <AssetListCard assets={msg.data} title={msg.text} />;
        }

        if (msg.responseType === "detail" && msg.data) {
            return <AssetDetailCard asset={msg.data} />;
        }

        if (msg.responseType === "update" && msg.data) {
            return <MaintenanceUpdateCard asset={msg.data} message={msg.text} />;
        }

        return (
            <div className="bg-white border border-slate-200 rounded-xl rounded-tl-sm px-4 py-3 shadow-sm">
                <p className="text-slate-800 text-sm leading-relaxed">{msg.text}</p>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ height: "90vh", maxHeight: "800px" }}>

                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-400 px-6 py-4 flex items-center gap-3 shadow-lg">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                        <h1 className="text-white font-semibold text-lg m-0">AI Asset Assistant</h1>
                        <p className="text-blue-100 text-xs m-0">Ask me anything about your assets</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-white text-xs font-medium">Online</span>
                    </div>
                </div>

                {/* Chat Area */}
                <div
                    ref={chatBoxRef}
                    className="flex-1 overflow-y-auto px-6 py-6 space-y-4 bg-slate-50/30"
                >
                    {messages.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-center px-4">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-4">
                                <Bot className="w-10 h-10 text-blue-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-slate-800 mb-2">Welcome to AI Asset Assistant</h2>
                            <p className="text-slate-500 text-sm max-w-md mb-4">Start a conversation by asking about any asset. Try these examples:</p>
                            <div className="flex flex-wrap gap-2 justify-center">
                                <button
                                    onClick={() => setMessage("Show all assets")}
                                    className="px-3 py-1.5 bg-blue-200! border border-slate-200 rounded-lg text-xs text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors"
                                >
                                    Show all assets
                                </button>
                                <button
                                    onClick={() => setMessage("Find asset ID 1023")}
                                    className="px-3 py-1.5 border bg-blue-200! border-slate-200 rounded-lg text-xs text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors"
                                >
                                    Find asset ID 1023
                                </button>
                                <button
                                    onClick={() => setMessage("Fix the Dell laptop")}
                                    className="px-3 py-1.5 bg-blue-200! border border-slate-200 rounded-lg text-xs text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors"
                                >
                                    Fix the Dell laptop
                                </button>
                            </div>
                        </div>
                    )}

                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex gap-3 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"} animate-fadeIn`}
                        >
                            {/* Avatar */}
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === "user"
                                ? "bg-gradient-to-br from-blue-500 to-indigo-600"
                                : "bg-gradient-to-br from-slate-200 to-slate-300"
                                }`}>
                                {msg.sender === "user" ? (
                                    <User className="w-4 h-4 text-white" />
                                ) : (
                                    <Bot className="w-4 h-4 text-slate-700" />
                                )}
                            </div>

                            {/* Message Bubble */}
                            <div className={`max-w-[85%] sm:max-w-[80%] flex flex-col gap-1 ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                                {msg.sender === "user" ? (
                                    <div className="px-4 py-3 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl rounded-tr-sm text-sm leading-relaxed">
                                        {msg.text}
                                    </div>
                                ) : (
                                    renderBotMessage(msg)
                                )}
                                <span className="text-xs text-slate-400 px-1">
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="flex gap-3 animate-fadeIn">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-slate-700" />
                            </div>
                            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.15s" }}></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }}></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="border-t border-slate-200 bg-white px-4 py-4">
                    <div className="flex gap-2 items-end">
                        <div className="flex-1 relative">
                            <textarea
                                ref={inputRef}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={handleKeyPress}
                                placeholder="Ask about an asset (e.g., Asset ID 1023)..."
                                rows="1"
                                className="w-full px-4 py-3 pr-12 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none resize-none text-sm text-slate-800"
                                style={{ maxHeight: "120px" }}
                            />
                            {message.length > 0 && (
                                <div className="absolute right-2 bottom-2 text-xs text-slate-400">
                                    {message.length} chars
                                </div>
                            )}
                        </div>
                        <button
                            onClick={sendMessage}
                            disabled={loading || !message.trim()}
                            className={`px-5 py-3 rounded-xl font-medium text-sm bg-blue-950! transition-all flex items-center gap-2 ${loading || !message.trim()
                                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                                : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl active:scale-95"
                                }`}
                        >
                            <Send className="w-4 h-4" />
                            <span className="hidden sm:inline">Send</span>
                        </button>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 text-center">
                        Press Enter to send • Shift + Enter for new line
                    </p>
                </div>
            </div>
        </div>
    );
};


// Status Badge Component
const StatusBadge = ({ status }) => {
    const getStatusClasses = () => {
        const statusLower = (status || "").toLowerCase();
        switch (statusLower) {
            case 'active':
            case 'operational':
                return "bg-green-100 text-green-700 border-green-200";
            case 'under maintenance':
            case 'maintenance':
                return "bg-amber-100 text-amber-700 border-amber-200";
            case 'inactive':
            case 'retired':
                return "bg-slate-100 text-slate-700 border-slate-200";
            case 'error':
            case 'failed':
                return "bg-red-100 text-red-700 border-red-200";
            default:
                return "bg-blue-100 text-blue-700 border-blue-200";
        }
    };

    const getStatusIcon = () => {
        const statusLower = (status || "").toLowerCase();
        switch (statusLower) {
            case 'active':
            case 'operational':
                return <CheckCircle className="w-3 h-3" />;
            case 'under maintenance':
            case 'maintenance':
                return <Wrench className="w-3 h-3" />;
            case 'inactive':
            case 'retired':
            case 'error':
            case 'failed':
                return <AlertCircle className="w-3 h-3" />;
            default:
                return null;
        }
    };

    return (
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${getStatusClasses()}`}>
            {getStatusIcon()}
            {status}
        </span>
    );
};

export default ChatBot;