import React, { useState, useEffect, useRef } from 'react';

const SupportChatWidget = ({ prefersReducedMotion = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'support',
      text: 'Hello! Welcome to Developer Alliance. How can I help you today?',
      timestamp: new Date().toISOString(),
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [isEmailFormAnimating, setIsEmailFormAnimating] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const quickReplies = [
    'Tell me about your services',
    'Request a quote',
    'Schedule a consultation',
    'Technical support',
    'Pricing information'
  ];

  const serviceKeywords = {
    'web development': 'We offer comprehensive web development services including React, Vue, and custom solutions. Would you like to discuss your specific requirements?',
    'mobile app': 'Our mobile app development covers iOS, Android, and cross-platform solutions. What platform are you targeting?',
    'consulting': 'Our IT consulting services include digital transformation, architecture design, and technology strategy. What challenges are you facing?',
    'quote': 'I can help you get a quote! Could you tell me about your project requirements and timeline?',
    'pricing': 'Our pricing varies based on project scope and complexity. Let me connect you with our team for a detailed estimate.',
    'contact': 'You can reach us at developerallianceteam@gmail.com or call us at +250 792 431 460. Would you like me to schedule a call?'
  };

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [messages, isOpen, prefersReducedMotion]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [keyword, response] of Object.entries(serviceKeywords)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return 'Hello! How can I assist you with your digital needs today?';
    }
    
    if (lowerMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can help you with?";
    }
    
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return 'Thank you for contacting Developer Alliance! Have a great day!';
    }
    
    return 'I understand you\'re interested in our services. Let me connect you with the right information or would you like to speak with a human expert?';
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() && attachedFiles.length === 0) return;

    let messageText = newMessage.trim();
    
    // Add file attachment information to the message
    if (attachedFiles.length > 0) {
      const fileNames = attachedFiles.map(file => file.name).join(', ');
      messageText = messageText ? `${messageText}\n\n📎 Attached files: ${fileNames}` : `📎 Attached files: ${fileNames}`;
    }

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageText,
      timestamp: new Date().toISOString(),
      files: attachedFiles.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file)
      }))
    };

    setMessages(prev => [...prev, userMsg]);
    setNewMessage('');
    setAttachedFiles([]);
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      let responseText = 'I understand your message';
      
      if (userMsg.files && userMsg.files.length > 0) {
        responseText = `Thank you for sharing ${userMsg.files.length} file${userMsg.files.length > 1 ? 's' : ''}. `;
        responseText += 'I have received your attachment(s) and our team will review them. ';
        responseText += 'Is there anything specific you would like to discuss about these files?';
      } else {
        responseText = generateResponse(newMessage);
      }

      const botResponse = {
        id: (Date.now() + 1).toString(),
        sender: 'support',
        text: responseText,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickReply = (reply) => {
    setNewMessage(reply);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert(`File ${file.name} is too large. Maximum size is 10MB.`);
        return false;
      }
      return true;
    });
    
    setAttachedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    const iconMap = {
      // Images
      'jpg': 'bi-file-image', 'jpeg': 'bi-file-image', 'png': 'bi-file-image', 
      'gif': 'bi-file-image', 'svg': 'bi-file-image', 'webp': 'bi-file-image',
      // Documents
      'pdf': 'bi-file-pdf', 'doc': 'bi-file-word', 'docx': 'bi-file-word',
      'xls': 'bi-file-excel', 'xlsx': 'bi-file-excel', 'ppt': 'bi-file-ppt',
      'pptx': 'bi-file-ppt', 'txt': 'bi-file-text',
      // Archives
      'zip': 'bi-file-zip', 'rar': 'bi-file-zip', '7z': 'bi-file-zip',
      // Code
      'js': 'bi-file-code', 'html': 'bi-file-code', 'css': 'bi-file-code',
      'json': 'bi-file-code', 'xml': 'bi-file-code',
      // Default
      'default': 'bi-file-earmark'
    };
    return iconMap[extension] || iconMap['default'];
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const minimizeChat = () => {
    setIsMinimized(!isMinimized);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (userName && userEmail) {
      // Send email to developerallianceteam@gmail.com
      const emailData = {
        to: 'developerallianceteam@gmail.com',
        from: userEmail,
        subject: `New Contact Request from ${userName}`,
        body: `Name: ${userName}\nEmail: ${userEmail}\nMessage: User requested contact through chatbot.\n\nTime: ${new Date().toLocaleString()}`,
      };

      // Create mailto link
      const mailtoLink = `mailto:${emailData.to}?subject=${encodeURIComponent(emailData.subject)}&body=${encodeURIComponent(emailData.body)}`;
      window.open(mailtoLink);

      const infoMsg = {
        id: Date.now().toString(),
        sender: 'support',
        text: `Thank you ${userName}! I've received your email (${userEmail}) and our team will contact you shortly. Is there anything else I can help you with?`,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, infoMsg]);
      
      // Animate form closing
      setIsEmailFormAnimating(true);
      setTimeout(() => {
        setShowEmailForm(false);
        setIsEmailFormAnimating(false);
        setUserEmail('');
        setUserName('');
      }, 300);
    }
  };

  const toggleEmailForm = () => {
    if (showEmailForm) {
      // Close with animation
      setIsEmailFormAnimating(true);
      setTimeout(() => {
        setShowEmailForm(false);
        setIsEmailFormAnimating(false);
      }, 300);
    } else {
      // Open with animation
      setShowEmailForm(true);
      setIsEmailFormAnimating(false);
    }
  };

  const widgetClasses = `support-chat-widget ${isOpen ? 'support-chat-widget--open' : ''} ${isMinimized ? 'support-chat-widget--minimized' : ''}`;
  const toggleClasses = `support-chat-toggle ${isOpen ? 'support-chat-toggle--open' : ''}`;

  return (
    <>
      <button
        className={toggleClasses}
        onClick={toggleChat}
        aria-label={isOpen ? 'Close support chat' : 'Open support chat'}
      >
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} aria-hidden="true"></i>
        {!isOpen && <span className="support-chat-badge">Support</span>}
      </button>

      {isOpen && (
        <div className={widgetClasses}>
          <div className="support-chat-header">
            <div className="support-chat-info">
              <div className="support-chat-avatar">
                <i className="bi bi-headset" aria-hidden="true"></i>
              </div>
              <div className="support-chat-meta">
                <h3>Support Team</h3>
                <p>Usually replies instantly</p>
              </div>
            </div>
            <div className="support-chat-controls">
              <button 
                className="support-chat-minimize" 
                onClick={minimizeChat}
                aria-label="Minimize chat"
              >
                <i className="bi bi-dash-lg"></i>
              </button>
              <button 
                className="support-chat-close" 
                onClick={toggleChat}
                aria-label="Close chat"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              <div className="support-chat-body">
                <div className="support-chat-messages" role="log">
                  {messages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`support-chat-message ${message.sender === 'user' ? 'support-chat-message--user' : 'support-chat-message--support'}`}
                    >
                      <div className="support-chat-bubble">
                        <p>{message.text}</p>
                        {message.files && message.files.length > 0 && (
                          <div className="support-chat-message-attachments">
                            {message.files.map((file, index) => (
                              <div key={index} className="support-chat-message-attachment">
                                <i className={`bi ${getFileIcon(file.name)}`}></i>
                                <div className="support-chat-message-attachment-info">
                                  <span className="support-chat-message-attachment-name">{file.name}</span>
                                  <span className="support-chat-message-attachment-size">{formatFileSize(file.size)}</span>
                                </div>
                                {file.type.startsWith('image/') ? (
                                  <img 
                                    src={file.url} 
                                    alt={file.name}
                                    className="support-chat-message-attachment-preview"
                                  />
                                ) : (
                                  <button 
                                    className="support-chat-message-attachment-download"
                                    onClick={() => {
                                      const a = document.createElement('a');
                                      a.href = file.url;
                                      a.download = file.name;
                                      a.click();
                                    }}
                                    aria-label={`Download ${file.name}`}
                                  >
                                    <i className="bi bi-download"></i>
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                        <span className="support-chat-time">
                          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="support-chat-message support-chat-message--support">
                      <div className="support-chat-bubble support-chat-bubble--typing">
                        <div className="support-chat-typing">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {messages.length === 1 && (
                  <div className="support-chat-quick-replies">
                    <p>Quick replies:</p>
                    <div className="support-chat-quick-buttons">
                      {quickReplies.map((reply, index) => (
                        <button
                          key={index}
                          className="support-chat-quick-btn"
                          onClick={() => handleQuickReply(reply)}
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {showEmailForm && (
                  <div className={`support-chat-email-form ${isEmailFormAnimating ? 'support-chat-email-form--closing' : ''}`}>
                    <form onSubmit={handleEmailSubmit}>
                      <div className="support-chat-form-group">
                        <label htmlFor="user-name">Name</label>
                        <input
                          id="user-name"
                          type="text"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div className="support-chat-form-group">
                        <label htmlFor="user-email">Email</label>
                        <input
                          id="user-email"
                          type="email"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                      <div className="support-chat-form-actions">
                        <button type="submit" className="support-chat-submit-btn">
                          Submit
                        </button>
                        <button 
                          type="button" 
                          className="support-chat-cancel-btn"
                          onClick={toggleEmailForm}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>

              {attachedFiles.length > 0 && (
                <div className="support-chat-attachments">
                  <div className="support-chat-attachments-list">
                    {attachedFiles.map((file, index) => (
                      <div key={index} className="support-chat-attachment">
                        <i className={`bi ${getFileIcon(file.name)}`}></i>
                        <div className="support-chat-attachment-info">
                          <span className="support-chat-attachment-name">{file.name}</span>
                          <span className="support-chat-attachment-size">{formatFileSize(file.size)}</span>
                        </div>
                        <button 
                          className="support-chat-attachment-remove"
                          onClick={() => removeFile(index)}
                          aria-label={`Remove ${file.name}`}
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="support-chat-input">
                <div className="support-chat-input-wrapper">
                  <input
                    ref={inputRef}
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    aria-label="Type your message"
                  />
                  <button
                    className="support-chat-attach-btn"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Attach file"
                  >
                    <i className="bi bi-paperclip"></i>
                  </button>
                  <button
                    className="support-chat-send-btn"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() && attachedFiles.length === 0}
                    aria-label="Send message"
                  >
                    <i className="bi bi-send-fill"></i>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.7z,.js,.html,.css,.json,.xml"
                    style={{ display: 'none' }}
                  />
                </div>
                <div className="support-chat-actions">
                  <button 
                    className={`support-chat-action-btn ${showEmailForm ? 'support-chat-action-btn--email-active' : ''}`}
                    onClick={toggleEmailForm}
                  >
                    <i className="bi bi-envelope"></i>
                    Leave email
                  </button>
                  <button 
                    className="support-chat-action-btn"
                    onClick={() => window.open('tel:+250792431460')}
                  >
                    <i className="bi bi-telephone"></i>
                    Call us
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default SupportChatWidget;
