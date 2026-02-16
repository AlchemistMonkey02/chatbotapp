import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Send, X, Bot, User, ExternalLink, FileText } from 'lucide-react';
import useChatbot from './useChatbot.jsx';
import defaultConfig from './defaultConfig.jsx'; // Fallback config
import './Chatbot.css';

const Chatbot = ({ config = defaultConfig }) => {
    const navigate = useNavigate();

    // Use the custom hook
    const {
        isOpen,
        setIsOpen,
        messages,
        inputValue,
        setInputValue,
        isTyping,
        messagesEndRef,
        inputRef,
        handleSend,
        handleQuickQuestion,
        handleButtonClick
    } = useChatbot(config);

    // Handle key press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Theme variables
    const themeStyles = {
        '--chatbot-primary': config.theme?.primaryColor || '#3b82f6',
        '--chatbot-secondary': config.theme?.secondaryColor || '#2563eb',
        '--chatbot-bg': config.theme?.backgroundColor || '#ffffff',
        '--chatbot-header-text': config.theme?.headerTextColor || '#ffffff',
        '--chatbot-bot-msg-bg': config.theme?.botMessageColor || '#ffffff',
        '--chatbot-bot-msg-text': config.theme?.botMessageTextColor || '#1e293b',
        '--chatbot-user-msg-bg': config.theme?.userMessageColor || '#3b82f6',
        '--chatbot-user-msg-text': config.theme?.userMessageTextColor || '#ffffff',
        '--chatbot-close-btn': config.theme?.closeButtonColor || '#ef4444',
        '--chatbot-font-family': config.theme?.fontFamily || 'inherit',
    };

    return (
        <div style={themeStyles} className="chatbot-theme-wrapper">
            {/* Chatbot Toggle Button */}
            {!isOpen && (
                <button
                    className="chatbot-toggle-btn"
                    onClick={() => setIsOpen(true)}
                    title="Open Chatbot Assistant"
                >
                    <MessageCircle size={24} />
                    <span className="chatbot-badge">Need Help?</span>
                </button>
            )}

            {/* Chatbot Window */}
            {isOpen && (
                <div className="chatbot-container">
                    <div className="chatbot-header">
                        <div className="chatbot-header-info">
                            <div className="chatbot-avatar">
                                <Bot size={20} />
                            </div>
                            <div>
                                <h3>{config.title || 'Chatbot Assistant'}</h3>
                                <p>{config.subtitle || 'Virtual Assistant'}</p>
                            </div>
                        </div>
                        <button className="chatbot-close-btn" onClick={() => setIsOpen(false)}>
                            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>&#10005;</span>
                        </button>
                    </div>

                    <div className="chatbot-messages">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`chat-message ${msg.type}`}>
                                <div className="message-avatar">
                                    {msg.type === 'bot' ? <Bot size={18} /> : <User size={18} />}
                                </div>
                                <div className="message-content">
                                    <div className="message-text" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                    {msg.timestamp && (
                                        <span className="message-time">
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    )}

                                    {/* Service Link */}
                                    {msg.serviceLink && (
                                        <div className="service-link-container">
                                            <a
                                                href={msg.serviceLink.url}
                                                className="service-link-btn"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    navigate(msg.serviceLink.url);
                                                }}
                                            >
                                                {/* Note: Icon rendering might need adjustment if generic icon desired, or passing icon component in config */}
                                                <span className="link-icon"><ExternalLink size={14} /></span>
                                                <span>{msg.serviceLink.label}</span>
                                                <ExternalLink size={14} />
                                            </a>
                                        </div>
                                    )}

                                    {/* Documents List */}
                                    {msg.documents && msg.documents.length > 0 && (
                                        <div className="documents-list">
                                            <div className="documents-header">
                                                <FileText size={16} />
                                                <strong>Required Documents:</strong>
                                            </div>
                                            {msg.documents.map((doc, idx) => (
                                                <div key={idx} className={`document-item ${doc.required ? 'required' : 'optional'}`}>
                                                    <div className="doc-info">
                                                        <span className="doc-number">{idx + 1}.</span>
                                                        <span className="doc-name">{doc.name}</span>
                                                        {doc.required ? (
                                                            <span className="doc-badge required-badge">Required</span>
                                                        ) : (
                                                            <span className="doc-badge optional-badge">Optional</span>
                                                        )}
                                                    </div>
                                                    <div className="doc-details">
                                                        <span className="doc-format">Format: {doc.format}</span>
                                                        <span className="doc-size">Max: {doc.maxSize}</span>
                                                        {doc.note && <span className="doc-note">{doc.note}</span>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Buttons */}
                                    {msg.buttons && msg.buttons.length > 0 && (
                                        <div className="message-buttons">
                                            {msg.buttons.map((btn, idx) => (
                                                <button
                                                    key={idx}
                                                    className="message-btn"
                                                    onClick={() => handleButtonClick(btn, navigate)}
                                                >
                                                    {btn.icon && <span className="btn-icon">{btn.icon}</span>}
                                                    {btn.text}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {/* Quick Questions */}
                                    {msg.quickQuestions && (
                                        <div className="quick-questions">
                                            {msg.quickQuestions.map((q) => (
                                                <button
                                                    key={q.id}
                                                    className="quick-question-btn"
                                                    onClick={() => handleQuickQuestion(q)}
                                                >
                                                    {q.icon && <span className="btn-icon">{q.icon}</span>}
                                                    {q.text}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="chat-message bot">
                                <div className="message-avatar">
                                    <Bot size={18} />
                                </div>
                                <div className="message-content">
                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="chatbot-input-container">
                        <input
                            ref={inputRef}
                            type="text"
                            className="chatbot-input"
                            placeholder="Type your message..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <button className="chatbot-send-btn" onClick={handleSend} disabled={!inputValue.trim()}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chatbot;
