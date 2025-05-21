
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Search, Trash2, Send, Loader, MessageSquare } from "lucide-react";

// Mock data for history chats
const MOCK_CHATS = [
  {
    id: "1",
    title: "Improvements for example.com",
    date: new Date().toLocaleString(),
  },
  {
    id: "2", 
    title: "Improvements for mysite.org",
    date: new Date(Date.now() - 86400000).toLocaleString(), // 1 day ago
  }
];

// Chat interface
interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Recommendation interface
interface Recommendation {
  overallAnalysis: string;
  technicalImprovements: Array<{title: string, description: string}>;
  seoSuggestions: Array<{title: string, description: string}>;
  recommendedTech: Array<{name: string, reason: string}>;
}

export default function Improve() {
  const [formData, setFormData] = useState({
    websiteUrl: "",
    useCase: "",
    seoFocused: true,
    performanceFocused: true,
  });
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [error, setError] = useState("");
  const [chatHistory, setChats] = useState(MOCK_CHATS);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showChat, setShowChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData({
      ...formData,
      [name]: checked,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.websiteUrl) {
      setError("Please enter a website URL");
      return;
    }

    if (!formData.websiteUrl.match(/^(http|https):\/\/[a-zA-Z0-9-_.]+\.[a-zA-Z]{2,}(\/.*)?$/)) {
      setError("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    if (!formData.useCase) {
      setError("Please describe your website's use case");
      return;
    }

    setLoading(true);
    
    try {
      // In a real application, you would call your backend API here
      // const response = await fetch('http://localhost:4500/api/techstack/improve', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      // const data = await response.json();
      
      // Mock API response for now
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay

      const mockRecommendation = {
        overallAnalysis: "Your website is built on WordPress with various plugins that might be slowing down your performance. The site has good content structure but lacks modern SEO optimization techniques.",
        technicalImprovements: [
          {
            title: "Optimize Image Loading",
            description: "Implement lazy loading for images and use WebP format to reduce load times by up to 30%."
          },
          {
            title: "Reduce JavaScript Render-Blocking",
            description: "Current theme uses multiple render-blocking JavaScript files. Consider implementing deferred loading or using a lighter theme."
          },
          {
            title: "Implement Browser Caching",
            description: "Add proper cache headers to static resources to improve repeat visit performance."
          }
        ],
        seoSuggestions: [
          {
            title: "Improve Meta Descriptions",
            description: "20% of your pages have duplicate or missing meta descriptions. Create unique, compelling descriptions for each page."
          },
          {
            title: "Mobile Responsiveness Issues",
            description: "Various UI elements overlap on mobile devices, hurting both user experience and SEO rankings."
          }
        ],
        recommendedTech: [
          {
            name: "Next.js",
            reason: "Would provide better performance with server-side rendering while maintaining SEO benefits."
          },
          {
            name: "Cloudflare CDN",
            reason: "Global content delivery network would improve loading times for international visitors."
          },
          {
            name: "Sanity.io",
            reason: "Headless CMS that would give you more flexibility than current WordPress setup while maintaining content management capabilities."
          }
        ]
      };

      setRecommendation(mockRecommendation);
      
      // Simulate adding a new chat to history
      const newChat = {
        id: String(Date.now()),
        title: `Improvements for ${new URL(formData.websiteUrl).hostname}`,
        date: new Date().toLocaleString()
      };
      
      setChats([newChat, ...chatHistory]);
      
      // Set up initial chat message
      const initialMessage: ChatMessage = {
        role: "assistant",
        content: "Based on my analysis of your website, I've identified several areas for improvement. Let me know if you'd like more details on any specific aspect."
      };
      setChatMessages([initialMessage]);
      
      // Show the chat interface after analysis
      setShowChat(true);
    } catch (err) {
      console.error("Error analyzing website:", err);
      setError("Failed to analyze website. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const selectChat = (chatId: string) => {
    setSelectedChat(chatId);
    // In a real app, you would fetch the chat history from your backend
    // For now, we'll just set up some mock messages
    setChatMessages([
      { 
        role: "assistant", 
        content: "Based on my analysis of your website, I've identified several areas for improvement. Let me know if you'd like more details on any specific aspect." 
      },
      { 
        role: "user", 
        content: "Can you give more details about the performance issues?" 
      },
      { 
        role: "assistant", 
        content: "Your website is currently loading in about 4.2 seconds on mobile, which exceeds Google's recommended threshold of 2 seconds. The main issues are:\n\n1. Large unoptimized images (averaging 2.3MB each)\n2. Multiple render-blocking JavaScript files\n3. No browser caching implemented\n4. Unused CSS code that's being loaded\n\nImplementing a CDN, optimizing images, and using code splitting could improve loading time by 60-70%." 
      }
    ]);
    setShowChat(true);
  };

  const deleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    // In a real app, you would call your backend to delete the chat
    setChats(chatHistory.filter(chat => chat.id !== chatId));
    if (selectedChat === chatId) {
      setSelectedChat(null);
      setShowChat(false);
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim() === "") return;
    
    const userMessage: ChatMessage = {
      role: "user",
      content: newMessage
    };
    
    setChatMessages([...chatMessages, userMessage]);
    setNewMessage("");
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "Based on your website's analytics, the biggest opportunity for improvement is optimizing your product pages for mobile devices. Currently, they have a bounce rate 35% higher than desktop.",
        "Looking at your competitors, they're targeting more long-tail keywords than you are. I'd recommend expanding your content strategy to include more in-depth articles about specific topics in your industry.",
        "Your website's performance on 3G connections is particularly problematic. Consider implementing a simplified version of your site for users with slower connections.",
        "The JavaScript framework you're using adds significant overhead. Migrating to a lighter alternative like Preact instead of React could improve performance while maintaining most of the developer experience."
      ];
      
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: randomResponse
      };
      
      setChatMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  return (
    <div className="container mx-auto px-4">
      <motion.div 
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
          <motion.h1 
            className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-violet-600"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Improve Your Website's Technology
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Let our AI analyze your website and provide tailored recommendations to enhance performance, SEO, and user experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat History Sidebar */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2 text-blue-500" />
                  Analysis History
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3">
                {chatHistory.length === 0 ? (
                  <div className="text-center p-4 text-sm text-slate-500">
                    No analysis history yet
                  </div>
                ) : (
                  <div className="space-y-2">
                    {chatHistory.map((chat) => (
                      <div 
                        key={chat.id}
                        onClick={() => selectChat(chat.id)}
                        className={`p-3 rounded-md cursor-pointer transition-colors relative group ${
                          selectedChat === chat.id 
                            ? "bg-blue-50 dark:bg-blue-900/20 border-l-2 border-blue-500" 
                            : "hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`}
                      >
                        <h4 className="font-medium text-sm truncate">{chat.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{chat.date}</p>
                        
                        <button 
                          className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 hover:text-red-500 rounded-full"
                          onClick={(e) => deleteChat(chat.id, e)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {!showChat ? (
              <Card>
                <CardHeader>
                  <CardTitle>Website Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="websiteUrl">Website URL</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                        <Input
                          id="websiteUrl"
                          name="websiteUrl"
                          placeholder="https://example.com"
                          className="pl-10"
                          value={formData.websiteUrl}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="useCase">What is the primary purpose of your website?</Label>
                      <Input
                        id="useCase"
                        name="useCase"
                        placeholder="e.g., E-commerce store selling handmade crafts"
                        value={formData.useCase}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="seoFocused" 
                          checked={formData.seoFocused}
                          onCheckedChange={(checked) => 
                            handleCheckboxChange("seoFocused", checked as boolean)
                          }
                        />
                        <Label htmlFor="seoFocused" className="text-sm">Focus on SEO improvements</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="performanceFocused" 
                          checked={formData.performanceFocused}
                          onCheckedChange={(checked) => 
                            handleCheckboxChange("performanceFocused", checked as boolean)
                          }
                        />
                        <Label htmlFor="performanceFocused" className="text-sm">Focus on performance improvements</Label>
                      </div>
                    </div>

                    {error && (
                      <motion.div
                        className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-md"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {error}
                      </motion.div>
                    )}

                    <Button 
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {loading ? (
                        <>
                          <Loader size={16} className="mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>Analyze Website</>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-5">
                {recommendation && (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-5"
                    >
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex justify-between items-center">
                            <span>Analysis Results</span>
                            <button 
                              className="text-sm text-blue-600 hover:underline"
                              onClick={toggleChat}
                            >
                              {showChat ? "Hide Chat" : "Show Chat"}
                            </button>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            <h3 className="font-medium text-lg mb-2">Overall Analysis</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                              {recommendation.overallAnalysis}
                            </p>
                          </motion.div>
                          
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                          >
                            <div>
                              <h3 className="font-medium text-lg mb-3">Technical Improvements</h3>
                              <div className="space-y-3">
                                {recommendation.technicalImprovements.map((item, index) => (
                                  <motion.div
                                    key={index}
                                    className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-100 dark:border-blue-800"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + (index * 0.1) }}
                                  >
                                    <h4 className="font-medium text-blue-700 dark:text-blue-400">{item.title}</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                            
                            <div>
                              <h3 className="font-medium text-lg mb-3">SEO Suggestions</h3>
                              <div className="space-y-3">
                                {recommendation.seoSuggestions.map((item, index) => (
                                  <motion.div
                                    key={index}
                                    className="p-3 bg-green-50 dark:bg-green-900/20 rounded-md border border-green-100 dark:border-green-800"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + (index * 0.1) }}
                                  >
                                    <h4 className="font-medium text-green-700 dark:text-green-400">{item.title}</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                          
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                          >
                            <h3 className="font-medium text-lg mb-3">Recommended Technologies</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                              {recommendation.recommendedTech.map((tech, index) => (
                                <motion.div
                                  key={index}
                                  className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-md border border-purple-100 dark:border-purple-800"
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.9 + (index * 0.1) }}
                                  whileHover={{ y: -3, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                                >
                                  <h4 className="font-medium text-purple-700 dark:text-purple-400">{tech.name}</h4>
                                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{tech.reason}</p>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg">Chat with AI Assistant</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="flex flex-col h-96">
                            <div className="flex-1 overflow-y-auto p-4">
                              <div className="space-y-4">
                                {chatMessages.map((msg, i) => (
                                  <div 
                                    key={i} 
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                  >
                                    <div 
                                      className={`max-w-[80%] rounded-lg p-3 ${
                                        msg.role === 'user' 
                                          ? 'bg-blue-600 text-white' 
                                          : 'bg-slate-100 dark:bg-slate-800'
                                      }`}
                                    >
                                      <p 
                                        className="whitespace-pre-line"
                                        style={{ overflowWrap: 'break-word' }}
                                      >
                                        {msg.content}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                                <div ref={messagesEndRef} />
                              </div>
                            </div>
                            <div className="p-4 border-t">
                              <div className="flex space-x-2">
                                <Input
                                  value={newMessage}
                                  onChange={(e) => setNewMessage(e.target.value)}
                                  placeholder="Ask about your website analysis..."
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                      e.preventDefault();
                                      handleSendMessage();
                                    }
                                  }}
                                />
                                <Button 
                                  onClick={handleSendMessage}
                                  className="bg-blue-600 hover:bg-blue-700"
                                >
                                  <Send size={16} />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
