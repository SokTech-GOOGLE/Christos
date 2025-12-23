
import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { ModuleContainer } from './components/ModuleContainer';
import { 
  askChristos, 
  visualizeVerse, 
  getBiblicalInsights 
} from './services/geminiService';
import { 
  Search, 
  Send, 
  Sparkles, 
  Play, 
  Download, 
  RefreshCw,
  Gift,
  Cross,
  MessageCircle,
  Image as ImageIcon,
  Zap,
  Book,
  Heart,
  Crown,
  Flame,
  ArrowRight,
  Star
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('daily-manna');
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<any>(null);
  const [chatHistory, setChatHistory] = useState<{ role: string, content: string }[]>([]);

  // State for Daily Manna
  const [dailyVerse, setDailyVerse] = useState<{ref: string, text: string, insight: string} | null>(null);

  useEffect(() => {
    if (activeTab === 'daily-manna' && !dailyVerse) {
      handleDailyManna();
    }
  }, [activeTab]);

  const handleDailyManna = async () => {
    setIsLoading(true);
    try {
      // Specifically asking for KJV as requested
      const data = await getBiblicalInsights("A profound verse from the King James Bible (KJV) for spiritual growth");
      setDailyVerse({
        ref: data.verses[0].ref + " (KJV)",
        text: data.verses[0].text,
        insight: data.summary
      });
    } catch (e) {
      console.error(e);
    }
    setIsLoading(false);
  };

  const handleTeachings = async (category: string) => {
    setIsLoading(true);
    setResult(null);
    try {
      const prompt = `List the major teachings of Jesus Christ regarding ${category}. Include 3 primary KJV Bible verses with their references and a brief explanation of the theological significance for each teaching.`;
      const res = await askChristos(prompt, "You are a master theologian. Structure your response with clear headers and bullet points for readability.");
      setResult(res);
    } catch (e) {
      setResult("Error fetching divine wisdom. Please try again.");
    }
    setIsLoading(false);
  };

  const handleAction = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    setResult(null);

    try {
      if (activeTab === 'search') {
        const res = await askChristos(
          `Find the verse: ${input} in the KJV Bible. Explain its context and theological importance.`,
          "You are a biblical scholar specializing in the New Testament."
        );
        setResult(res);
      } else if (activeTab === 'theological-chat') {
        const history = [...chatHistory, { role: 'user', content: input }];
        setChatHistory(history);
        const res = await askChristos(input, "You are 'Christos Guide', a compassionate theological counselor. Speak with grace.");
        setChatHistory([...history, { role: 'model', content: res || '' }]);
        setInput('');
      } else if (activeTab === 'verse-visualizer') {
        const img = await visualizeVerse(input);
        setResult(img);
      } else if (activeTab === 'christmas-story') {
        const res = await askChristos(
          `Explain ${input} in the context of the Christmas story. Include Matthew/Luke differences, theological significance, and origins of related traditions.`,
          "You are a historian of the Nativity of Christ."
        );
        setResult(res);
      } else if (activeTab === 'prayer-gen') {
        const res = await askChristos(`Write a KJV-style prayer for: ${input}`, "You are a prayer intercessor.");
        setResult(res);
      } else {
        const res = await askChristos(input, "Provide insights based on the King James Bible.");
        setResult(res);
      }
    } catch (error) {
      setResult("A technical trial occurred. Please refresh the path.");
    }
    setIsLoading(false);
  };

  const renderModule = () => {
    switch (activeTab) {
      case 'daily-manna':
        return (
          <div className="space-y-8 text-center py-6">
            {isLoading ? (
              <div className="flex flex-col items-center py-20">
                <RefreshCw className="animate-spin text-purple-600 mb-4" size={48} />
                <p className="text-gray-500 italic">Gathering KJV Manna...</p>
              </div>
            ) : dailyVerse && (
              <div className="animate-in fade-in zoom-in-95 duration-500">
                <div className="bg-gradient-to-br from-amber-50 to-white p-12 rounded-[2.5rem] border border-amber-100 shadow-inner">
                  <span className="inline-block p-4 bg-amber-100 text-amber-700 rounded-full mb-8">
                    <Book size={40} />
                  </span>
                  <h3 className="text-3xl font-serif italic text-gray-800 mb-8 leading-relaxed px-4">
                    "{dailyVerse.text}"
                  </h3>
                  <div className="flex flex-col items-center space-y-2 mb-12">
                    <p className="text-amber-800 font-black tracking-[0.2em] uppercase text-sm">— {dailyVerse.ref}</p>
                    <div className="h-0.5 w-12 bg-amber-300 rounded-full"></div>
                  </div>
                  
                  <div className="text-left bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-amber-50 shadow-sm">
                    <h4 className="font-bold text-amber-900 mb-3 flex items-center space-x-2">
                      <Sparkles size={18} />
                      <span>Spiritual Application</span>
                    </h4>
                    <p className="text-gray-600 leading-relaxed italic">{dailyVerse.insight}</p>
                  </div>
                </div>
                <button 
                  onClick={handleDailyManna}
                  className="mt-8 flex items-center space-x-2 mx-auto text-amber-700 hover:text-amber-900 font-bold transition-all uppercase tracking-tighter text-sm"
                >
                  <RefreshCw size={16} />
                  <span>Seek Another Word</span>
                </button>
              </div>
            )}
          </div>
        );

      case 'jesus-teachings':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'love', label: 'Love & Compassion', icon: <Heart className="text-red-500" />, color: 'hover:border-red-200' },
                { id: 'kingdom', label: 'Kingdom of God', icon: <Crown className="text-yellow-600" />, color: 'hover:border-yellow-200' },
                { id: 'prayer', label: 'Prayer & Faith', icon: <Zap className="text-blue-500" />, color: 'hover:border-blue-200' },
                { id: 'forgiveness', label: 'Forgiveness', icon: <Flame className="text-orange-500" />, color: 'hover:border-orange-200' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleTeachings(cat.label)}
                  className={`p-6 bg-white border border-gray-100 rounded-2xl text-left flex items-center justify-between group transition-all duration-300 shadow-sm hover:shadow-md ${cat.color}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-white transition-colors">
                      {cat.icon}
                    </div>
                    <span className="font-bold text-gray-800 text-lg">{cat.label}</span>
                  </div>
                  <ArrowRight size={20} className="text-gray-300 group-hover:text-gray-900 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>

            <div className="prose prose-purple max-w-none mt-4 text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-3xl border border-gray-100 min-h-[300px]">
              {isLoading ? (
                <div className="flex flex-col items-center py-20">
                  <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin mb-4"></div>
                  <p className="italic text-gray-500">Compiling the Master's Word...</p>
                </div>
              ) : result ? (
                <div className="whitespace-pre-wrap font-serif text-lg">{result}</div>
              ) : (
                <div className="text-center py-20 text-gray-400">
                  <Zap size={48} className="mx-auto mb-4 opacity-30" />
                  <p className="font-medium">Select a theme to explore the Gospel truth.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'christmas-story':
        return (
          <div className="space-y-6">
             <div className="bg-red-50 p-8 rounded-3xl border border-red-100 mb-8">
                <h4 className="text-red-800 font-bold mb-4 flex items-center space-x-2">
                  <Gift size={20} />
                  <span>The Treasury of the Incarnation</span>
                </h4>
                <p className="text-red-700/80 text-sm leading-relaxed mb-6">
                  Explore the fulfillment of prophecy and the glorious accounts of the birth of our Savior Jesus Christ.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['The Magi', 'Shepherds Vigil', 'Matthew vs Luke', 'Symbols & Symbols', 'Traditions Origin'].map(tag => (
                    <button 
                      key={tag}
                      onClick={() => { setInput(tag); handleAction(); }}
                      className="px-4 py-2 bg-white text-red-600 text-xs font-bold rounded-full hover:bg-red-600 hover:text-white transition-all border border-red-200"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
             </div>

             <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Specific Nativity inquiry (e.g. Star of Bethlehem)..."
                className="flex-1 bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-red-500"
              />
              <button 
                onClick={handleAction}
                disabled={isLoading}
                className="bg-red-600 text-white px-8 rounded-2xl hover:bg-red-700 disabled:opacity-50 flex items-center space-x-2 transition-all shadow-lg shadow-red-100"
              >
                {isLoading ? <RefreshCw className="animate-spin" /> : <Play />}
                <span className="font-semibold">Explore</span>
              </button>
            </div>
            
            <div className="prose prose-red max-w-none mt-8 text-gray-700 leading-relaxed bg-white p-8 rounded-3xl border border-gray-100 min-h-[300px] shadow-sm">
              {isLoading ? (
                <div className="flex flex-col items-center py-20">
                  <div className="w-12 h-12 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mb-4"></div>
                  <p className="italic text-red-600">Illuminating the Nativity...</p>
                </div>
              ) : result ? (
                <div className="whitespace-pre-wrap">{result}</div>
              ) : (
                <div className="text-center py-20 text-gray-300">
                  {/* Fixed missing import by adding Star to lucide-react imports */}
                  <Star size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Search for specific figures, symbols, or traditions.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'theological-chat':
        return (
          <div className="flex flex-col h-[600px]">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2 custom-scrollbar">
              {chatHistory.length === 0 && (
                <div className="text-center py-20">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                    <MessageCircle className="text-purple-600" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Peace be with you</h3>
                  <p className="text-gray-500 max-w-xs mx-auto text-sm">Ask any question about faith, scripture, or the walk with Christ.</p>
                </div>
              )}
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                  <div className={`max-w-[85%] px-5 py-3 rounded-[1.5rem] shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-purple-700 text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                  }`}>
                    <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 px-4 py-2 rounded-2xl border border-gray-200 animate-pulse">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="relative mt-auto">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Seek theological guidance..."
                onKeyDown={(e) => e.key === 'Enter' && handleAction()}
                className="w-full bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-600 pr-16 shadow-inner"
              />
              <button 
                onClick={handleAction}
                disabled={isLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-purple-700 text-white p-2 rounded-xl hover:bg-purple-800 disabled:opacity-50 transition-colors shadow-lg"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        );

      case 'verse-visualizer':
        return (
          <div className="space-y-6">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter a verse reference (KJV)..."
                className="flex-1 bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-600"
              />
              <button 
                onClick={handleAction}
                disabled={isLoading}
                className="bg-purple-700 text-white px-8 rounded-2xl hover:bg-purple-800 disabled:opacity-50 flex items-center space-x-2 transition-all shadow-lg"
              >
                {isLoading ? <RefreshCw className="animate-spin" /> : <Sparkles />}
                <span className="font-semibold">Visualize</span>
              </button>
            </div>
            
            <div className="mt-8 rounded-[2rem] overflow-hidden min-h-[450px] bg-gray-50 flex items-center justify-center border-2 border-dashed border-gray-200 relative group shadow-inner">
              {isLoading ? (
                <div className="text-center">
                  <RefreshCw className="animate-spin text-purple-600 mx-auto mb-4" size={32} />
                  <p className="text-gray-500 italic">Painting the glory of the Word...</p>
                </div>
              ) : result ? (
                <div className="relative w-full h-full animate-in fade-in duration-1000">
                  <img src={result} alt="Scripture Visualization" className="w-full h-auto object-cover rounded-[2rem] shadow-2xl" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                    <button className="bg-white/90 text-gray-900 p-3 rounded-full hover:bg-white transition-all shadow-xl">
                      <Download size={24} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-12">
                  <ImageIcon size={64} className="text-gray-300 mx-auto mb-4 opacity-40" />
                  <h3 className="text-lg font-bold text-gray-400">Envision the Glory</h3>
                  <p className="text-gray-400 text-sm max-w-xs mx-auto">Transform KJV scriptures into modern sacred art.</p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Search for ${activeTab === 'search' ? 'Scripture' : activeTab}...`}
                className="flex-1 bg-gray-100 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-purple-600"
              />
              <button 
                onClick={handleAction}
                disabled={isLoading}
                className="bg-purple-700 text-white px-8 rounded-2xl hover:bg-purple-800 disabled:opacity-50 flex items-center space-x-2"
              >
                {isLoading ? <RefreshCw className="animate-spin" /> : <Play />}
                <span className="font-semibold">Explore</span>
              </button>
            </div>
            
            <div className="prose prose-purple max-w-none mt-8 text-gray-700 leading-relaxed bg-gray-50 p-8 rounded-3xl border border-gray-100 min-h-[300px]">
              {isLoading ? (
                <div className="flex flex-col items-center py-20">
                  <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin mb-4"></div>
                  <p className="italic text-gray-500">Connecting to the Archives...</p>
                </div>
              ) : result ? (
                <div className="whitespace-pre-wrap">{result}</div>
              ) : (
                <div className="text-center py-20 text-gray-400">
                  <Search size={48} className="mx-auto mb-4 opacity-30" />
                  <p>Awaiting your exploration...</p>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'daily-manna': return 'Daily Manna (KJV)';
      case 'search': return 'Scripture Explorer';
      case 'jesus-teachings': return "The Teachings of Jesus";
      case 'christmas-story': return 'The Nativity Treasury';
      case 'prayer-gen': return 'Intercession & Grace';
      case 'verse-visualizer': return 'Word Visualizer';
      case 'theological-chat': return 'Christos Guide';
      case 'prophecy-tracker': return 'The Prophetic Map';
      case 'carol-theology': return 'Gospel in Song';
      case 'biblical-profiles': return 'Saints & Prophets';
      case 'parable-explainer': return 'Parable Secrets';
      default: return 'Explore';
    }
  };

  const getSubtitle = () => {
    switch (activeTab) {
      case 'daily-manna': return 'Sacred King James Version scriptures to nourish your journey.';
      case 'jesus-teachings': return "A categorized repository of the Master's wisdom from the Gospels.";
      case 'christmas-story': return 'The biblical accounts, symbols, and theological weight of the Incarnation.';
      case 'verse-visualizer': return 'Using vision to deepen the meditation of holy words.';
      case 'theological-chat': return 'Deep spiritual dialogue with a scripturally-grounded companion.';
      default: return 'Advanced AI-assisted tools for deepening your faith.';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex selection:bg-purple-100 selection:text-purple-900">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 min-h-screen relative overflow-x-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-purple-300/10 blur-[150px] -z-10 rounded-full"></div>
        <div className="absolute bottom-[-50px] left-[-50px] w-[400px] h-[400px] bg-red-200/10 blur-[120px] -z-10 rounded-full"></div>

        <div className="px-10 py-6 border-b border-gray-100 bg-white/80 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-3">
             <div className="w-9 h-9 rounded-xl bg-purple-700 flex items-center justify-center shadow-lg shadow-purple-200">
                <Cross size={18} className="text-white" />
             </div>
             <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-sm tracking-tight leading-none mb-0.5">Yeshua's Light</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Digital Ministry</span>
             </div>
          </div>
          <div className="flex items-center space-x-4">
             <div className="px-4 py-1.5 bg-red-50 text-red-600 text-xs font-black rounded-full flex items-center space-x-2 animate-pulse border border-red-100 shadow-sm">
                <Gift size={12} />
                <span className="tracking-tighter">THE NATIVITY EDITION</span>
             </div>
          </div>
        </div>

        <div className="pt-4">
          <ModuleContainer title={getTitle()} subtitle={getSubtitle()}>
            {renderModule()}
          </ModuleContainer>
        </div>

        <footer className="mt-20 p-12 text-center border-t border-gray-100 bg-white">
          <div className="flex justify-center mb-8">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center grayscale opacity-50">
              <Cross size={24} className="text-gray-400" />
            </div>
          </div>
          <p className="text-gray-500 text-sm font-medium">© {new Date().getFullYear()} Christos - The Living Word.</p>
          <p className="text-gray-400 text-xs mt-2 uppercase tracking-widest font-bold">Ad Maiorem Dei Gloriam</p>
          <div className="flex justify-center space-x-8 mt-6">
            <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors text-xs font-bold uppercase tracking-tighter">Scripture Index</a>
            <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors text-xs font-bold uppercase tracking-tighter">Ministry Ethics</a>
            <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors text-xs font-bold uppercase tracking-tighter">Theological Basis</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
