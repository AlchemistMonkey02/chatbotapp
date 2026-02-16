import { useState, useRef, useEffect, useCallback } from 'react';
import chatbotKnowledgeBase from './chatbotKnowledgeBase.json';
import { ExternalLink } from 'lucide-react';

/**
 * Custom hook to manage chatbot logic
 * @param {Object} config - Chatbot configuration
 * @returns {Object} Chatbot state and handlers
 */
const useChatbot = (config) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [currentWorkflow, setCurrentWorkflow] = useState(null);
    const [workflowData, setWorkflowData] = useState({});

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const {
        serviceRoutes = {},
        serviceDocuments = {},
        quickQuestions = [],
        workflowMessages = {},
        initialMessage
    } = config;

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // Initialize welcome message
    useEffect(() => {
        if (isOpen && messages.length === 0 && initialMessage) {
            const welcomeMsg = {
                id: Date.now(),
                type: 'bot',
                text: initialMessage,
                quickQuestions: quickQuestions,
                timestamp: new Date()
            };
            setMessages([welcomeMsg]);
        }
    }, [isOpen, initialMessage, quickQuestions]);

    const addBotMessage = useCallback((text, buttons = [], attachments = [], serviceLink = null, documents = []) => {
        const botMessage = {
            id: Date.now(),
            type: 'bot',
            text,
            buttons,
            attachments,
            serviceLink,
            documents,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
    }, []);

    const addUserMessage = useCallback((text) => {
        const userMessage = {
            id: Date.now(),
            type: 'user',
            text,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
    }, []);

    // Get service link based on intent
    const getServiceLink = useCallback((intent) => {
        const route = serviceRoutes[intent];
        if (!route) return null;

        // Default labels and icons based on intent (can be made configurable too)
        const labels = {
            'noc': 'Apply for NOC',
            'rig': 'Register Rig',
            'meter': 'Register Meter',
            'drilling': 'Apply for Drilling Permission',
            'well-conversion': 'Apply for Well Conversion',
            'emergency': 'Apply for Emergency NOC',
            'tanker': 'Apply for Tanker NOC',
            'violation': 'Apply for Regularization',
            'renewal': 'Apply for Renewal',
            'compliance': 'View Compliance',
            'payment': 'Make Payment',
            'status': 'Check Status'
        };

        return {
            url: route,
            label: labels[intent] || 'Open Service',
            // Icons are rendered by UI, passing type helper
            type: intent
        };
    }, [serviceRoutes]);

    const getServiceDocuments = useCallback((serviceType) => {
        return serviceDocuments[serviceType] || [];
    }, [serviceDocuments]);

    const formatDocumentsList = useCallback((documents) => {
        if (!documents || documents.length === 0) return '';
        let docList = '\n\n**📄 Required Documents:**\n\n';
        documents.forEach((doc, index) => {
            const requiredBadge = doc.required ? '✔️ **Required**' : 'ℹ️ Optional';
            const noteText = doc.note ? ` (${doc.note})` : '';
            docList += `${index + 1}. **${doc.name}**\n   ${requiredBadge} | Format: ${doc.format} | Max Size: ${doc.maxSize}${noteText}\n\n`;
        });
        return docList;
    }, []);

    const detectIntent = (text) => {
        const lowerText = text.toLowerCase();
        if (lowerText.includes('noc') || lowerText.includes('permission') || lowerText.includes('apply') || lowerText.includes('borewell')) return 'noc';
        if (lowerText.includes('eligibility') || lowerText.includes('required') || lowerText.includes('need')) return 'eligibility';
        if (lowerText.includes('status') || lowerText.includes('track') || lowerText.includes('check') || lowerText.includes('application')) return 'status';
        if (lowerText.includes('rig') || lowerText.includes('drilling') || lowerText.includes('machine')) return 'rig';
        if (lowerText.includes('meter') || lowerText.includes('flow')) return 'meter';
        if (lowerText.includes('payment') || lowerText.includes('fee') || lowerText.includes('charge') || lowerText.includes('cost')) return 'payment';
        if (lowerText.includes('compliance') || lowerText.includes('monitoring') || lowerText.includes('renewal')) return 'compliance';
        return 'general';
    };

    const findAnswer = (question, intent) => {
        // Search in knowledge base
        const matched = chatbotKnowledgeBase.find(item => {
            const keywords = item.keywords || [];
            const questionLower = question.toLowerCase();
            return keywords.some(keyword => questionLower.includes(keyword.toLowerCase())) ||
                item.intent === intent ||
                item.question.toLowerCase().includes(questionLower) ||
                questionLower.includes(item.question.toLowerCase());
        });

        if (matched) {
            const serviceLink = getServiceLink(intent);
            const documents = getServiceDocuments(intent);
            let answerText = matched.answer;

            if (documents.length > 0) answerText += formatDocumentsList(documents);
            if (serviceLink) answerText += `\n\n🔗 **Ready to apply?** Click the link below to start your application:`;

            return {
                text: answerText,
                workflow: matched.workflow,
                buttons: matched.buttons || [],
                attachments: matched.attachments || [],
                serviceLink: serviceLink,
                documents: documents
            };
        }

        // Default responses
        const defaultResponse = {
            text: 'I understand you need help. Could you please provide more details?',
            link: null,
            documents: []
        };

        // Basic intent handling logic
        // This part can be expanded or made more configurable
        if (intent !== 'general') {
            const link = getServiceLink(intent);
            const docs = getServiceDocuments(intent);
            return {
                text: `I can help you with ${intent}. Would you like to proceed?` +
                    (docs.length > 0 ? formatDocumentsList(docs) : '') +
                    (link ? `\n\n🔗 **Ready to apply?** Click the link below:` : ''),
                workflow: intent,
                serviceLink: link,
                documents: docs,
                buttons: []
            };
        }

        return { ...defaultResponse, workflow: null };
    };

    const handleWorkflowStart = (workflowType) => {
        setCurrentWorkflow(workflowType);
        setWorkflowData({});

        const serviceLink = getServiceLink(workflowType);
        const documents = getServiceDocuments(workflowType);

        const workflowMsg = workflowMessages[workflowType];

        if (workflowMsg) {
            let fullText = workflowMsg.text;
            if (documents.length > 0) fullText += formatDocumentsList(documents);
            if (serviceLink) fullText += `\n\n🔗 **Ready to apply?** Click the link below to start your application:`;

            addBotMessage(fullText, workflowMsg.buttons, [], serviceLink, documents);
        } else {
            // Fallback
            let fallbackText = `I can help you with ${workflowType} services.`;
            if (documents.length > 0) fallbackText += formatDocumentsList(documents);
            if (serviceLink) fallbackText += `\n\n🔗 **Ready to apply?** Click the link below:`;
            addBotMessage(fallbackText, [], [], serviceLink, documents);
        }
    };

    const handleSend = useCallback(() => {
        if (!inputValue.trim()) return;

        const userText = inputValue.trim();
        addUserMessage(userText);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const intent = detectIntent(userText);
            const response = findAnswer(userText, intent);

            if (response.workflow && !currentWorkflow) {
                handleWorkflowStart(response.workflow);
            } else {
                addBotMessage(
                    response.text,
                    response.buttons,
                    response.attachments,
                    response.serviceLink,
                    response.documents
                );
            }
        }, 1000);
    }, [inputValue, currentWorkflow, addUserMessage, addBotMessage]);


    // Handle quick question click
    const handleQuickQuestion = (question) => {
        addUserMessage(question.text);
        setIsTyping(true);
        setTimeout(() => {
            handleWorkflowStart(question.workflow);
        }, 500);
    };

    // Handle button click
    const handleButtonClick = (button, navigate) => {
        addUserMessage(button.text);
        setIsTyping(true);

        setTimeout(() => {
            // Logic for specific button values - this is where the "custom" logic resides
            // In a truly generic version, this would be a callback provided via config

            if (['industrial', 'infrastructure', 'mining', 'commercial'].includes(button.value)) {
                setWorkflowData(prev => ({ ...prev, purpose: button.value }));
                const nocLink = getServiceLink('noc');
                const nocDocs = getServiceDocuments('noc');
                let responseText = `Great! You selected: **${button.text}**\n\n**Step 2: Location & Area Validation**\n\nPlease provide:\n• State\n• District\n• Block / Tehsil\n• Village / Ward\n\nOr type your complete address.`;
                if (nocDocs.length > 0) responseText += formatDocumentsList(nocDocs);
                if (nocLink) responseText += `\n\n🔗 **Ready to apply?** Click the link below to start your NOC application:`;

                addBotMessage(responseText, [], [], nocLink, nocDocs);

            } else if (button.value === 'start-rig' || button.value === 'open-rig') {
                const rigLink = getServiceLink('rig');
                const rigDocs = getServiceDocuments('rig');
                let responseText = 'Redirecting to Rig Registration portal...';
                if (rigDocs.length > 0) responseText += formatDocumentsList(rigDocs);
                if (rigLink) responseText += `\n\n🔗 **Click below to open Rig Registration:**`;

                addBotMessage(responseText, [
                    { text: 'Open Rig Registration Portal', value: 'navigate-rig', icon: <ExternalLink size={16} /> }
                ], [], rigLink, rigDocs);

            } else if (button.value === 'navigate-rig') {
                if (navigate) navigate('/rig-registration');
            } else if (button.value === 'start-meter' || button.value === 'open-meter') {
                const meterLink = getServiceLink('meter');
                const meterDocs = getServiceDocuments('meter');
                let responseText = 'Redirecting to Meter Registration portal...';
                if (meterDocs.length > 0) responseText += formatDocumentsList(meterDocs);
                if (meterLink) responseText += `\n\n🔗 **Click below to open Meter Registration:**`;

                addBotMessage(responseText, [
                    { text: 'Open Meter Registration Portal', value: 'navigate-meter', icon: <ExternalLink size={16} /> }
                ], [], meterLink, meterDocs);

            } else if (button.value === 'navigate-meter') {
                if (navigate) navigate('/meter-registration-system');
            } else if (button.value === 'start-noc' || button.value === 'check-eligibility') {
                const nocLink = getServiceLink('noc');
                const nocDocs = getServiceDocuments('noc');
                let responseText = 'Great! Let\'s start your NOC application.';
                if (nocDocs.length > 0) responseText += formatDocumentsList(nocDocs);
                if (nocLink) responseText += `\n\n🔗 **Click below to start your NOC application:**`;

                addBotMessage(responseText, [
                    { text: 'Apply for NOC Now', value: 'navigate-noc', icon: <ExternalLink size={16} /> }
                ], [], nocLink, nocDocs);

            } else if (button.value === 'navigate-noc') {
                if (navigate) navigate('/noc-portal');
            } else if (button.value === 'calculate') {
                addBotMessage('**Charge Calculator**\n\nPlease provide:\n1. Water requirement (KL/day)\n2. Category (Small/Medium/Large)\n3. Zone classification\n\nOr I can help you calculate based on your NOC application.', []);

            } else if (button.value === 'pay' || button.value === 'open-payment') {
                const paymentLink = getServiceLink('payment');
                addBotMessage('To make a payment, please:\n1. Log in to your account\n2. Go to Payment section\n3. Select your application\n\nWould you like me to redirect you?', [
                    { text: 'Go to Payment Portal', value: 'navigate-payment', icon: <ExternalLink size={16} /> }
                ], [], paymentLink, []);

            } else if (button.value === 'navigate-payment') {
                if (navigate) navigate('/payment');
            } else if (button.value === 'register-meter') {
                const meterLink = getServiceLink('meter');
                const meterDocs = getServiceDocuments('meter');
                let responseText = 'To register your water flow meter:';
                if (meterDocs.length > 0) responseText += formatDocumentsList(meterDocs);
                if (meterLink) responseText += `\n\n🔗 **Click below to register your meter:**`;

                addBotMessage(responseText, [
                    { text: 'Register Meter Now', value: 'navigate-meter', icon: <ExternalLink size={16} /> }
                ], [], meterLink, meterDocs);

            } else if (button.value === 'renewal') {
                const renewalLink = getServiceLink('renewal');
                const renewalDocs = getServiceDocuments('renewal');
                let responseText = 'To apply for NOC renewal:';
                if (renewalDocs.length > 0) responseText += formatDocumentsList(renewalDocs);
                if (renewalLink) responseText += `\n\n🔗 **Click below to apply for renewal:**`;

                addBotMessage(responseText, [
                    { text: 'Apply for Renewal', value: 'navigate-renewal', icon: <ExternalLink size={16} /> }
                ], [], renewalLink, renewalDocs);

            } else if (button.value === 'navigate-renewal') {
                if (navigate) navigate('/renewal');
            } else {
                addBotMessage(`You selected: ${button.text}. How can I help you further?`, []);
            }
        }, 500);
    };

    return {
        isOpen,
        setIsOpen,
        messages,
        inputValue,
        setInputValue,
        isTyping,
        messagesEndRef,
        inputRef,
        handleSend,
        handleWorkflowStart,
        handleQuickQuestion,
        handleButtonClick,
        addBotMessage,
        getServiceLink,
        getServiceDocuments,
        formatDocumentsList,
        setWorkflowData,
        workflowData
    };
};

export default useChatbot;
