import React, { useState, useEffect, useRef } from "react";
import { 
  BookOpen, 
  Sparkles, 
  Globe, 
  Volume2, 
  Search, 
  Award, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Send, 
  Check, 
  Loader2, 
  HelpCircle, 
  Lightbulb, 
  ArrowRight, 
  History, 
  Sparkle, 
  Play, 
  Flame, 
  Bookmark, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare,
  X,
  BookOpenCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { sentences20, phrasesA1, PhraseItem } from "./data";
import { getSynonymsAndAlternatives } from "./synonyms";

export default function App() {
  // Navigation & Tabs
  const [activeTab, setActiveTab] = useState<"sentences" | "phrases" | "quiz">("sentences");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<PhraseItem | null>(null);
  
  // Favorites / Bookmarks (persisted in localStorage)
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("esp-arm-favorites");
    return saved ? JSON.parse(saved) : [];
  });
  
  // User Stats (persisted in localStorage)
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem("esp-arm-stats");
    return saved ? JSON.parse(saved) : { streak: 1, completedCount: 0, scoreTotal: 0, attempts: 0 };
  });

  // Active sub-tab inside sentence/phrase details (explanation Armenian, word breakdown, or synonyms)
  const [detailTab, setDetailTab] = useState<"arm" | "breakdown" | "synonyms">("arm");

  // AI Chat Tutor Drawer state
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "model"; text: string }>>([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Quiz States
  const [quizMode, setQuizMode] = useState<"card" | "choice" | "writing">("choice");
  const [quizList, setQuizList] = useState<PhraseItem[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  
  // Flashcard Flip State
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Multiple Choice State
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isChoiceSubmitted, setIsChoiceSubmitted] = useState(false);
  const [choiceOptions, setChoiceOptions] = useState<string[]>([]);
  
  // Free Writing State
  const [writingInput, setWritingInput] = useState("");
  const [isWritingSubmitting, setIsWritingSubmitting] = useState(false);
  const [writingResult, setWritingResult] = useState<{
    score: number;
    isCorrect: boolean;
    feedback: string;
    alternative: string;
  } | null>(null);

  // Persist Favorites
  useEffect(() => {
    localStorage.setItem("esp-arm-favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Persist Stats
  useEffect(() => {
    localStorage.setItem("esp-arm-stats", JSON.stringify(stats));
  }, [stats]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  // Handle TTS Pronunciation
  const speakSpanish = (text: string) => {
    if (!window.speechSynthesis) {
      alert("Ձեր բրաուզերը չի աջակցում ձայնային արտասանությունը։");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.85; // Comfortable speed for learners
    window.speechSynthesis.speak(utterance);
  };

  // Toggle favorite
  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Handle opening AI Tutor for a phrase
  const openAiTutor = (item: PhraseItem) => {
    setSelectedItem(item);
    setIsAiDrawerOpen(true);
    setChatMessages([
      {
        role: "model",
        text: `Բարև՛։ Ես քո իսպաներենի անձնական օգնականն եմ։ 🇪🇸✨\n\nԵս պատրաստ եմ քեզ բացատրել հետևյալ նախադասությունը՝\n**«${item.armenian}»**\n**«${item.spanish}»**\n\nԿարող ես ինձ հարցնել ցանկացած բան այս նախադասության քերականության, բառերի կամ կիրառության մասին։`
      }
    ]);
  };

  // Send message to AI Tutor
  const sendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || !selectedItem || isChatLoading) return;

    const userText = chatInput;
    setChatInput("");
    setChatMessages(prev => [...prev, { role: "user", text: userText }]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          armenian: selectedItem.armenian,
          spanish: selectedItem.spanish,
          question: userText,
          history: chatMessages.slice(-6) // Send recent history to keep context
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setChatMessages(prev => [...prev, { role: "model", text: data.text }]);
      } else {
        setChatMessages(prev => [
          ...prev, 
          { role: "model", text: `Կներեք, տեղի ունեցավ սխալ. ${data.error || "Անհայտ խնդիր"}` }
        ]);
      }
    } catch (err: any) {
      setChatMessages(prev => [
        ...prev, 
        { role: "model", text: "Չհաջողվեց կապ հաստատել սերվերի հետ։ Խնդրում ենք համոզվել, որ GEMINI_API_KEY-ը ճիշտ է նշված Սեկրետներում։" }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Quick prompt presets for AI
  const handleQuickPrompt = async (promptText: string) => {
    setChatInput(promptText);
    setTimeout(() => {
      // Small timeout to allow input setting state to register, or just trigger manually:
    }, 50);
  };

  // Generate Multiple Choice Options
  const generateChoiceOptions = (correctAnswer: string, fullList: PhraseItem[]) => {
    const options = [correctAnswer];
    const pool = fullList.filter(item => item.spanish !== correctAnswer);
    
    // Shuffle pool and take 3 random options
    const shuffledPool = [...pool].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(3, shuffledPool.length); i++) {
      options.push(shuffledPool[i].spanish);
    }
    
    // Shuffle the final 4 options
    setChoiceOptions(options.sort(() => Math.random() - 0.5));
  };

  // Start or Reset Quiz
  const startQuiz = (mode: "card" | "choice" | "writing") => {
    const list = activeTab === "sentences" ? [...sentences20] : [...phrasesA1];
    const shuffled = list.sort(() => Math.random() - 0.5).slice(0, 10); // Take 10 random phrases
    setQuizList(shuffled);
    setCurrentQuizIndex(0);
    setQuizScore(0);
    setQuizCompleted(false);
    setQuizMode(mode);
    setIsFlipped(false);
    setSelectedChoice(null);
    setIsChoiceSubmitted(false);
    setWritingInput("");
    setWritingResult(null);

    if (mode === "choice" && shuffled.length > 0) {
      generateChoiceOptions(shuffled[0].spanish, list);
    }
  };

  // Handle moving to next quiz item
  const nextQuizItem = () => {
    if (currentQuizIndex + 1 < quizList.length) {
      const nextIdx = currentQuizIndex + 1;
      setCurrentQuizIndex(nextIdx);
      setIsFlipped(false);
      setSelectedChoice(null);
      setIsChoiceSubmitted(false);
      setWritingInput("");
      setWritingResult(null);

      if (quizMode === "choice") {
        const fullList = activeTab === "sentences" ? sentences20 : phrasesA1;
        generateChoiceOptions(quizList[nextIdx].spanish, fullList);
      }
    } else {
      setQuizCompleted(true);
      // Update statistics
      setStats(prev => ({
        ...prev,
        completedCount: prev.completedCount + quizList.length,
        scoreTotal: prev.scoreTotal + quizScore,
        attempts: prev.attempts + 1
      }));
    }
  };

  // Submit Multiple Choice Answer
  const submitChoiceAnswer = (choice: string) => {
    if (isChoiceSubmitted) return;
    setSelectedChoice(choice);
    setIsChoiceSubmitted(true);
    
    const isCorrect = choice === quizList[currentQuizIndex].spanish;
    if (isCorrect) {
      setQuizScore(prev => prev + 10);
    }
  };

  // Submit Free Writing AI Grading
  const submitFreeWriting = async () => {
    if (!writingInput.trim() || isWritingSubmitting) return;

    setIsWritingSubmitting(true);
    const activeItem = quizList[currentQuizIndex];

    try {
      const response = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          armenian: activeItem.armenian,
          correctSpanish: activeItem.spanish,
          userTranslation: writingInput
        })
      });

      const data = await response.json();
      if (response.ok) {
        setWritingResult(data);
        if (data.score) {
          setQuizScore(prev => prev + Math.round(data.score / 10));
        }
      } else {
        alert("Սերվերի սխալ. " + (data.error || "Չհաջողվեց գնահատել թարգմանությունը։"));
      }
    } catch (err) {
      alert("Հաղորդակցման սխալ։ Խնդրում ենք ստուգել կապը և GEMINI_API_KEY-ը։");
    } finally {
      setIsWritingSubmitting(false);
    }
  };

  // Filter current list based on search and favorites
  const getFilteredList = () => {
    const list = activeTab === "sentences" ? sentences20 : phrasesA1;
    return list.filter(item => {
      const matchesSearch = 
        item.armenian.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.explanationArm.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  };

  const filteredList = getFilteredList();

  return (
    <div id="app_root" className="min-h-screen bg-[#F3F4F6] text-[#1F2937] font-sans flex flex-col transition-colors duration-300">
      
      {/* HEADER NAVBAR */}
      <header id="app_header" className="sticky top-0 z-40 bg-white border-b border-gray-200 py-3.5 px-4 md:px-8 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            L
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-gray-900 flex items-center">
              LinguArmenia <span className="text-indigo-600 ml-1.5 font-bold">Español</span>
              <span className="ml-2 text-[10px] bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-full border border-indigo-100">A1-A2</span>
            </h1>
            <p className="text-[11px] text-gray-400">Իսպաներեն նախադասությունների կառուցվածքի բացատրիչ</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex space-x-2 bg-gray-100/80 p-1 rounded-full">
          <button
            id="tab_sentences"
            onClick={() => { setActiveTab("sentences"); setSelectedItem(null); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
              activeTab === "sentences" 
                ? "bg-white text-gray-900 shadow-xs" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            20 Նախադասություն
          </button>
          <button
            id="tab_phrases"
            onClick={() => { setActiveTab("phrases"); setSelectedItem(null); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
              activeTab === "phrases" 
                ? "bg-white text-gray-900 shadow-xs" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            A1 Խոսակցական
          </button>
          <button
            id="tab_quiz"
            onClick={() => { setActiveTab("quiz"); startQuiz("choice"); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all flex items-center space-x-1 ${
              activeTab === "quiz" 
                ? "bg-indigo-600 text-white shadow-xs" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Գիտելիքի Ստուգում</span>
          </button>
        </nav>

        {/* Stats badges */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
            <Flame className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" />
            <span>{stats.streak} օր</span>
          </div>
          <div className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>{stats.completedCount} թարգմանություն</span>
          </div>
        </div>
      </header>

      {/* MOBILE TABS FOOTER */}
      <div id="mobile_tabs" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 grid grid-cols-3 p-1 text-center shadow-md">
        <button
          onClick={() => { setActiveTab("sentences"); setSelectedItem(null); }}
          className={`py-2 text-[11px] font-semibold flex flex-col items-center space-y-1 ${
            activeTab === "sentences" ? "text-indigo-600" : "text-gray-400"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Նախադասություններ</span>
        </button>
        <button
          onClick={() => { setActiveTab("phrases"); setSelectedItem(null); }}
          className={`py-2 text-[11px] font-semibold flex flex-col items-center space-y-1 ${
            activeTab === "phrases" ? "text-indigo-600" : "text-gray-400"
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Ա1 Խոսակցական</span>
        </button>
        <button
          onClick={() => { setActiveTab("quiz"); startQuiz("choice"); }}
          className={`py-2 text-[11px] font-semibold flex flex-col items-center space-y-1 ${
            activeTab === "quiz" ? "text-indigo-600" : "text-gray-400"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Ստուգում</span>
        </button>
      </div>

      {/* HERO SECTION / MOTIVATION */}
      <AnimatePresence mode="wait">
        {activeTab !== "quiz" && (
          <motion.section 
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="bg-white border-b border-gray-200 py-8 px-4 md:px-12 text-center relative overflow-hidden"
          >
            <div className="max-w-3xl mx-auto relative z-10">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                {activeTab === "sentences" ? "Նախադասությունների Լաբորատորիա" : "Ա1 Խոսակցական"}
              </span>
              <h2 className="text-xl md:text-3xl font-bold tracking-tight text-gray-900 mt-3 mb-2">
                {activeTab === "sentences" ? "Ընտրեք նախադասությունը" : "Ամենօրյա Խոսակցական Արտահայտություններ"}
              </h2>
              <p className="text-xs md:text-sm text-gray-500 max-w-xl mx-auto">
                {activeTab === "sentences" 
                  ? "Սեղմեք ցանկացած հայերեն նախադասության վրա՝ տեսնելու դրա իսպաներեն թարգմանությունը, բառացի վերլուծությունը և քերականական կառուցվածքի բացատրությունը։"
                  : "Ամենակարևոր և ամենօրյա 30 խոսակցական արտահայտությունները՝ ձայնային արտասանությամբ և մանրակրկիտ վերլուծությամբ։"}
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-6 pb-24 md:pb-8">
        
        {/* LEFT COLUMN: LISTS & BROWSER */}
        {activeTab !== "quiz" ? (
          <div className="flex-grow md:w-3/5 lg:w-2/3 flex flex-col space-y-4">
            
            {/* Search & Favorites Controls */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Փնտրել հայերեն կամ իսպաներեն..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-1.5 w-full text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">
                    Մաքրել
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-2 text-[11px] text-gray-400 w-full sm:w-auto justify-end">
                <span>Ցուցադրված է՝ <b>{filteredList.length}</b> տարր</span>
              </div>
            </div>

            {/* List of Items */}
            <div className="grid grid-cols-1 gap-3">
              <AnimatePresence>
                {filteredList.map((item, index) => {
                  const isExpanded = selectedItem?.id === item.id && activeTab === (item.id <= 20 ? "sentences" : "phrases");
                  const isFav = favorites.includes(item.id);

                  return (
                    <motion.div
                      key={`${item.id}-${index}`}
                      layout="position"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      id={`item_${item.id}`}
                      onClick={() => {
                        setSelectedItem(item);
                        setDetailTab("arm");
                      }}
                      className={`sentence-card group border rounded-xl p-4 cursor-pointer transition-all duration-250 bg-white ${
                        isExpanded 
                          ? "border-indigo-600 ring-1 ring-indigo-500/25 bg-indigo-50/10 shadow-xs" 
                          : "border-gray-200 hover:border-indigo-300 hover:translate-x-1"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 group-hover:bg-indigo-50 group-hover:text-indigo-700 text-gray-400 text-xs font-bold flex items-center justify-center border border-gray-150 transition">
                            {item.id < 10 ? `0${item.id}` : item.id}
                          </span>
                          <div>
                            <p className="font-medium text-gray-800 text-sm md:text-base leading-relaxed">
                              {item.armenian}
                            </p>
                            {isExpanded && (
                              <motion.div 
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-3 bg-white border border-gray-200 rounded-xl p-4 relative overflow-hidden shadow-xs"
                              >
                                <div className="absolute top-2.5 right-2.5 flex space-x-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      speakSpanish(item.spanish);
                                    }}
                                    className="p-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-700 transition flex items-center space-x-1"
                                    title="Արտասանել"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                    <span className="text-[10px] font-semibold hidden sm:inline">Արտասանել</span>
                                  </button>
                                  <button
                                    onClick={(e) => { e.stopPropagation(); openAiTutor(item); }}
                                    className="p-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-150 rounded-lg text-indigo-700 transition flex items-center space-x-1"
                                    title="Հարցնել Օգնականին"
                                  >
                                    <MessageSquare className="w-3.5 h-3.5" />
                                    <span className="text-[10px] font-semibold hidden sm:inline">Լեզվի Օգնական</span>
                                  </button>
                                </div>

                                <p className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded w-max mb-1">Traducción</p>
                                <p className="text-xl md:text-2xl font-serif text-gray-900 leading-tight pr-24 mt-2">
                                  {item.spanish}
                                </p>
                              </motion.div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-1">
                          <button
                            onClick={(e) => toggleFavorite(item.id, e)}
                            className={`p-2 rounded-lg hover:bg-gray-50 transition ${
                              isFav ? "text-indigo-600" : "text-gray-300"
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${isFav ? "fill-indigo-600 text-indigo-600" : ""}`} />
                          </button>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 transition" />
                          )}
                        </div>
                      </div>

                      {/* Expanding Content Details */}
                      {isExpanded && (
                        <div onClick={(e) => e.stopPropagation()} className="mt-4 pt-4 border-t border-gray-150">
                          {/* Inner Tabs Selector */}
                          <div className="flex border-b border-gray-200 text-xs md:text-sm font-medium mb-4 overflow-x-auto whitespace-nowrap scrollbar-none">
                            <button
                              onClick={() => setDetailTab("arm")}
                              className={`pb-2 px-3 border-b-2 transition ${
                                detailTab === "arm" 
                                  ? "border-indigo-600 text-indigo-700 font-semibold" 
                                  : "border-transparent text-gray-400 hover:text-gray-600"
                              }`}
                            >
                              Հայերեն Բացատրություն
                            </button>
                            <button
                              onClick={() => setDetailTab("breakdown")}
                              className={`pb-2 px-3 border-b-2 transition ${
                                detailTab === "breakdown" 
                                  ? "border-indigo-600 text-indigo-700 font-semibold" 
                                  : "border-transparent text-gray-400 hover:text-gray-600"
                              }`}
                            >
                              Բառացի Վերլուծություն
                            </button>
                            <button
                              onClick={() => setDetailTab("synonyms")}
                              className={`pb-2 px-3 border-b-2 transition ${
                                detailTab === "synonyms" 
                                  ? "border-indigo-600 text-indigo-700 font-semibold" 
                                  : "border-transparent text-gray-400 hover:text-gray-600"
                              }`}
                            >
                              Հոմանիշներ և Տարբերակներ
                            </button>
                          </div>

                          {/* Detail Content */}
                          <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-150">
                            {detailTab === "arm" && (
                              <div className="text-gray-700 text-sm leading-relaxed space-y-2">
                                <p className="font-bold text-indigo-600 text-[10px] uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded w-max mb-1">Կառուցվածքի Վերլուծություն</p>
                                <p className="text-gray-600">{item.explanationArm}</p>
                              </div>
                            )}

                            {detailTab === "breakdown" && (
                              <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-xs md:text-sm">
                                  <thead>
                                    <tr className="bg-gray-100/70">
                                      <th className="px-3 py-2 text-left font-semibold text-gray-600">Բառ (Palabra)</th>
                                      <th className="px-3 py-2 text-left font-semibold text-gray-600">Թարգմանություն</th>
                                      <th className="px-3 py-2 text-left font-semibold text-gray-600">Նշումներ</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-gray-150">
                                    {item.breakdown.map((b, bIdx) => (
                                      <tr key={bIdx} className="hover:bg-gray-100/40 transition">
                                        <td className="px-3 py-2 font-semibold font-mono text-indigo-600">{b.word}</td>
                                        <td className="px-3 py-2 text-gray-800 font-medium">{b.translation}</td>
                                        <td className="px-3 py-2 text-gray-500 text-xs">{b.note}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}

                            {detailTab === "synonyms" && (() => {
                              const synData = getSynonymsAndAlternatives(activeTab, item.id);
                              return (
                                <div className="text-gray-700 text-xs md:text-sm leading-relaxed space-y-4">
                                  {/* Deep explanation */}
                                  <div className="bg-white p-3.5 rounded-xl border border-gray-150">
                                    <p className="font-bold text-indigo-600 text-[9px] uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded w-max mb-1.5">Լրացուցիչ Բացատրություն</p>
                                    <p className="text-gray-700 font-medium">{synData.deepExplanation}</p>
                                  </div>

                                  {/* Synonyms list */}
                                  {synData.synonyms && synData.synonyms.length > 0 && (
                                    <div>
                                      <p className="font-bold text-indigo-600 text-[9px] uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded w-max mb-2">Համարժեք բառեր (Հոմանիշներ)</p>
                                      <div className="grid grid-cols-1 gap-2">
                                        {synData.synonyms.map((s, sIdx) => (
                                          <div key={sIdx} className="bg-white p-3 rounded-xl border border-gray-150 flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                                            <div className="md:w-1/3 flex items-center space-x-1">
                                              <span className="font-mono text-indigo-600 font-semibold text-sm">{s.word}</span>
                                              <span className="text-gray-400">→</span>
                                              <span className="font-mono text-emerald-600 font-semibold text-sm">{s.synonyms.join(", ")}</span>
                                            </div>
                                            <div className="md:w-2/3 text-gray-600 text-xs leading-normal border-t md:border-t-0 border-gray-100 pt-1.5 md:pt-0">
                                              {s.explanation}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {/* Alternative sentences */}
                                  {synData.alternatives && synData.alternatives.length > 0 && (
                                    <div>
                                      <p className="font-bold text-indigo-600 text-[9px] uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded w-max mb-2">Այլընտրանքային տարբերակներ</p>
                                      <div className="grid grid-cols-1 gap-2">
                                        {synData.alternatives.map((alt, aIdx) => (
                                          <div key={aIdx} className="bg-white p-3.5 rounded-xl border border-gray-150 space-y-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                                            <div className="flex items-center justify-between gap-2 border-b border-gray-50 pb-1.5">
                                              <span className="font-serif text-indigo-950 font-bold text-sm md:text-base">{alt.spanish}</span>
                                              <button
                                                onClick={() => speakSpanish(alt.spanish)}
                                                className="p-1.5 bg-gray-50 hover:bg-indigo-50 border border-gray-200 hover:border-indigo-200 rounded-lg text-indigo-600 transition"
                                                title="Լսել արտասանությունը"
                                              >
                                                <Volume2 className="w-3.5 h-3.5" />
                                              </button>
                                            </div>
                                            <p className="text-gray-800 text-xs font-semibold">Հայերեն՝ {alt.armenian}</p>
                                            
                                            {alt.explanation && (
                                              <p className="text-gray-400 text-[10px] italic border-t border-gray-100 pt-1 mt-1">{alt.explanation}</p>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {filteredList.length === 0 && (
                <div className="bg-white p-8 rounded-xl text-center border border-dashed border-gray-300 text-gray-400">
                  <p className="font-semibold">Տվյալներ չեն գտնվել</p>
                  <p className="text-xs text-gray-400 mt-1">Փորձեք փնտրել այլ բառեր կամ փոխեք բաժինը։</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          
          /* QUIZ LAB SECTION */
          <div className="flex-grow flex flex-col space-y-4 max-w-4xl mx-auto w-full">
            
            {/* Quiz Setup Header */}
            <div className="bg-white p-5 rounded-xl border border-gray-200">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 flex items-center space-x-2">
                    <Award className="w-5 h-5 text-indigo-600" />
                    <span>Ինտերակտիվ Լաբորատորիա</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">Ստուգեք ձեր թարգմանչական հմտությունները և ստացեք ակնթարթային գնահատական</p>
                </div>
                
                {/* Mode Selectors */}
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-full md:w-auto">
                  <button
                    onClick={() => startQuiz("choice")}
                    className={`flex-1 md:flex-none px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                      quizMode === "choice" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    Թեստ (A/B/C/D)
                  </button>
                  <button
                    onClick={() => startQuiz("card")}
                    className={`flex-1 md:flex-none px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                      quizMode === "card" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    Քարտեր (Flashcards)
                  </button>
                  <button
                    onClick={() => startQuiz("writing")}
                    className={`flex-1 md:flex-none px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                      quizMode === "writing" ? "bg-indigo-600 text-white shadow-xs" : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    Ազատ Գրավոր (Ինքնաստուգում)
                  </button>
                </div>
              </div>
            </div>

            {/* QUIZ INTERACTIVE VIEW */}
            {!quizCompleted && quizList.length > 0 ? (
              <div className="space-y-4">
                
                {/* Progress bar */}
                <div className="flex items-center justify-between text-xs font-semibold text-gray-500 px-1">
                  <span>Հարց {currentQuizIndex + 1}-ը {quizList.length}-ից</span>
                  <span className="text-indigo-600">Միավորներ՝ {quizScore}</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuizIndex + 1) / quizList.length) * 100}%` }}
                  />
                </div>

                {/* Main Challenge Card */}
                <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-200 shadow-xs flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px]">
                  
                  {/* Decorative stamp */}
                  <span className="absolute top-4 right-4 text-[9px] font-bold tracking-widest uppercase text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                    {quizMode === "choice" ? "Մեկնարկային թեստ" : quizMode === "card" ? "Մտապահում" : "Գրավոր Ստուգում"}
                  </span>

                  <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Հայերեն նախադասություն</span>
                  <h4 className="text-lg md:text-xl font-medium text-gray-800 max-w-2xl leading-relaxed mb-6">
                    {quizList[currentQuizIndex].armenian}
                  </h4>

                  {/* MODE 1: MULTIPLE CHOICE */}
                  {quizMode === "choice" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mt-4">
                      {choiceOptions.map((option, idx) => {
                        const isSelected = selectedChoice === option;
                        const isCorrect = option === quizList[currentQuizIndex].spanish;
                        
                        let btnStyle = "border-gray-200 bg-gray-50 hover:bg-indigo-50/10 hover:border-indigo-300 text-gray-700";
                        if (isChoiceSubmitted) {
                          if (isCorrect) {
                            btnStyle = "bg-emerald-600 border-emerald-600 text-white shadow-xs";
                          } else if (isSelected) {
                            btnStyle = "bg-rose-600 border-rose-600 text-white shadow-xs";
                          } else {
                            btnStyle = "opacity-40 border-gray-150 bg-gray-50 text-gray-400";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isChoiceSubmitted}
                            onClick={() => submitChoiceAnswer(option)}
                            className={`p-4 text-left font-medium rounded-xl border text-xs md:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{option}</span>
                            {isChoiceSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 flex-shrink-0 ml-2" />}
                            {isChoiceSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 flex-shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* MODE 2: FLASHCARD */}
                  {quizMode === "card" && (
                    <div className="w-full max-w-xl flex flex-col items-center">
                      <div 
                        onClick={() => setIsFlipped(!isFlipped)}
                        className="w-full h-44 cursor-pointer relative bg-indigo-50/5 border border-indigo-100 rounded-xl flex flex-col items-center justify-center p-4 shadow-inner hover:bg-indigo-50/10 transition-all duration-200 group"
                      >
                        {!isFlipped ? (
                          <div className="flex flex-col items-center space-y-2 text-gray-400">
                            <RotateCcw className="w-6 h-6 group-hover:rotate-45 transition duration-300 text-indigo-500" />
                            <p className="text-xs font-semibold">Սեղմեք քարտը՝ թարգմանությունը տեսնելու համար</p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <span className="text-[9px] font-bold tracking-widest uppercase text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">Իսպաներեն</span>
                            <p className="text-lg md:text-xl font-bold font-serif text-gray-900 mt-2 mb-4">
                              {quizList[currentQuizIndex].spanish}
                            </p>
                            <button
                              onClick={(e) => { e.stopPropagation(); speakSpanish(quizList[currentQuizIndex].spanish); }}
                              className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs rounded-lg font-semibold inline-flex items-center space-x-1 transition"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Լսել արտասանությունը</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {isFlipped && (
                        <div className="flex justify-center space-x-3 mt-6 w-full">
                          <button
                            onClick={() => { setQuizScore(prev => prev + 5); nextQuizItem(); }}
                            className="flex-1 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow transition"
                          >
                            Դժվար էր (5մ)
                          </button>
                          <button
                            onClick={() => { setQuizScore(prev => prev + 10); nextQuizItem(); }}
                            className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow transition"
                          >
                            Միջին (10մ)
                          </button>
                          <button
                            onClick={() => { setQuizScore(prev => prev + 15); nextQuizItem(); }}
                            className="flex-1 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow transition"
                          >
                            Հեշտ էր (15մ)
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* MODE 3: FREE WRITING & EVALUATION */}
                  {quizMode === "writing" && (
                    <div className="w-full max-w-xl flex flex-col space-y-4">
                      {!writingResult ? (
                        <div className="space-y-3">
                          <textarea
                            rows={3}
                            placeholder="Գրեք ձեր իսպաներեն թարգմանությունն այստեղ..."
                            value={writingInput}
                            onChange={(e) => setWritingInput(e.target.value)}
                            disabled={isWritingSubmitting}
                            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white text-sm font-sans transition"
                          />
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => setWritingInput(quizList[currentQuizIndex].spanish)}
                              className="px-3 py-1.5 border border-gray-200 hover:border-gray-300 rounded-lg text-gray-500 text-xs font-semibold hover:bg-gray-50 transition"
                            >
                              Ցույց տալ ակնարկը
                            </button>
                            <button
                              onClick={submitFreeWriting}
                              disabled={!writingInput.trim() || isWritingSubmitting}
                              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-xs shadow-xs transition disabled:opacity-50 flex items-center space-x-1"
                            >
                              {isWritingSubmitting ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  <span>Ստուգվում է...</span>
                                </>
                              ) : (
                                <>
                                  <Check className="w-4 h-4" />
                                  <span>Ստուգել պատասխանը</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 text-left p-4 rounded-xl bg-gray-50 border border-gray-200 animate-fade-in">
                          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                            <div className="flex items-center space-x-2">
                              {writingResult.score >= 80 ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                              ) : (
                                <XCircle className="w-5 h-5 text-indigo-600" />
                              )}
                              <div>
                                <h5 className="font-semibold text-gray-800 text-xs">Գնահատման արդյունք</h5>
                                <p className="text-[10px] text-gray-400">Ավտոմատ գնահատում</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-2xl font-bold text-indigo-600">{writingResult.score}</span>
                              <span className="text-xs text-gray-400">/100</span>
                            </div>
                          </div>

                          <div className="space-y-2.5 text-xs md:text-sm leading-relaxed">
                            <p className="text-gray-700">
                              <b className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block mb-0.5">Մեկնաբանություն և վերլուծություն՝</b>
                              {writingResult.feedback}
                            </p>
                            <p className="text-gray-700">
                              <b className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block mb-0.5">Իդեալական տարբերակ՝</b>
                              <span className="font-serif text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">{writingResult.alternative}</span>
                            </p>
                          </div>

                          <button
                            onClick={nextQuizItem}
                            className="w-full py-2 bg-gray-900 hover:bg-black text-white rounded-lg font-semibold text-xs text-center transition flex items-center justify-center space-x-1"
                          >
                            <span>Շարունակել</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Show simple feedback panel after choice selection */}
                  {quizMode === "choice" && isChoiceSubmitted && (
                    <div className="mt-6 p-4 bg-indigo-50/10 border border-indigo-100 rounded-xl text-left w-full max-w-2xl animate-fade-in">
                      <h5 className="font-bold text-indigo-700 text-[10px] uppercase tracking-wider mb-1">
                        Բացատրություն
                      </h5>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {quizList[currentQuizIndex].explanationArm}
                      </p>
                      <button
                        onClick={nextQuizItem}
                        className="mt-4 px-4 py-1.5 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-lg flex items-center space-x-1 transition shadow-xs ml-auto"
                      >
                        <span>Հաջորդը</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              
              /* QUIZ COMPLETED STATE */
              <div className="bg-white rounded-xl p-8 border border-gray-200 text-center shadow-xs max-w-lg mx-auto">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-5 border border-indigo-150">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-950">Շնորհավորո՛ւմ ենք</h3>
                <p className="text-gray-400 text-xs mt-1 mb-6">Դուք հաջողությամբ ավարտեցիք այս փուլի թեստային ստուգումը։</p>
                
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-150 mb-6 text-left">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-semibold uppercase">Ստացված միավորներ</span>
                    <span className="text-2xl font-extrabold text-indigo-600">{quizScore} միավոր</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-semibold uppercase">Ճշտություն</span>
                    <span className="text-2xl font-extrabold text-gray-800">
                      {quizMode === "choice" ? `${Math.round((quizScore / 100) * 100)}%` : "Անցած է"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => startQuiz(quizMode)}
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-xs shadow-xs transition"
                  >
                    Փորձել նորից
                  </button>
                  <button
                    onClick={() => { setActiveTab("sentences"); setSelectedItem(null); }}
                    className="flex-1 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold text-xs transition"
                  >
                    Վերադառնալ դասերին
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* RIGHT COLUMN: INTERACTIVE PRACTICE LAB & STATS QUICK WIDGET */}
        {activeTab !== "quiz" && (
          <aside className="md:w-2/5 lg:w-1/3 flex flex-col space-y-6">
            
            {/* Quick Grammar Overview Info card */}
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-900 text-xs flex items-center space-x-2 mb-3 uppercase tracking-wider">
                <Lightbulb className="w-4 h-4 text-indigo-600" />
                <span>Իսպաներենի քերականությունը</span>
              </h3>
              
              <ul className="text-xs text-gray-500 space-y-3 leading-relaxed">
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2">1.</span>
                  <span><b>Բայի անդեմ կիրառում.</b> Իսպաներենում դերանունները (yo, tú) հաճախ բաց են թողնվում, քանի որ բայի վերջավորությունն արդեն ցույց է տալիս դեմքը (օր. Hablo - խոսում եմ)։</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2">2.</span>
                  <span><b>Անդրադարձ բայեր.</b> Շատ գործողություններ, որոնք հայերենում պարզ են, իսպաներենում անդրադարձ են (despertarse, quedarse) և պահանջում են դերանուն (me despierto, me quedo)։</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2">3.</span>
                  <span><b>Ser vs Estar.</b> «Լինել» բայն ունի երկու ձև. <b>Ser</b>-ը մշտական հատկանիշների համար է (Soy de Armenia), իսկ <b>Estar</b>-ը՝ ժամանակավոր վիճակի կամ գտնվելու վայրի համար (Estoy cansada, La playa está cerca)։</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-600 font-bold mr-2">4.</span>
                  <span><b>Ածականների դիրքը.</b> Ի տարբերություն հայերենի, իսպաներենում ածականները գրեթե միշտ դրվում են գոյականից հետո (una ventana grande)։</span>
                </li>
              </ul>
            </div>

            {/* Language Assistant Promotional Banner */}
            <div className="bg-indigo-50/20 border border-indigo-100 p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl transform translate-x-5 -translate-y-5" />
              <MessageSquare className="w-6 h-6 text-indigo-600 mb-3" />
              <h4 className="font-semibold text-sm text-gray-900">Ունե՞ք հարցեր քերականության մասին։</h4>
              <p className="text-xs text-gray-500 mt-1 mb-4 leading-relaxed">
                Ընտրեք ցանկացած նախադասություն և բացեք <b>«Լեզվի Օգնականը»</b>՝ անմիջապես զրուցելու մեր խելացի օգնականի հետ, ով կպատասխանի ձեր ցանկացած հարցին հայերենով։
              </p>
              <button
                onClick={() => {
                  if (selectedItem) {
                    setIsAiDrawerOpen(true);
                  } else {
                    const firstItem = activeTab === "sentences" ? sentences20[0] : phrasesA1[0];
                    openAiTutor(firstItem);
                  }
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition-all shadow-xs inline-flex items-center space-x-1"
              >
                <span>Բացել Օգնականին</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>
        )}
      </main>

      {/* CHAT ASSISTANT DRAWER PANEL */}
      <AnimatePresence>
        {isAiDrawerOpen && selectedItem && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAiDrawerOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Chat Body Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col z-10 border-l border-gray-200"
            >
              {/* Drawer Header */}
              <div className="p-4 border-b border-gray-150 bg-gray-950 text-white flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-indigo-600 rounded-lg text-white">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xs uppercase tracking-wider">Լեզվի Օգնական</h3>
                    <p className="text-[10px] text-gray-400">Իսպաներենի անձնական ուղեցույց</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAiDrawerOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Selected Phrase Banner */}
              <div className="p-3 bg-indigo-50/40 border-b border-indigo-100 text-gray-800 text-xs flex flex-col space-y-1">
                <span className="font-bold tracking-wider text-[9px] text-indigo-700 uppercase">Քննարկվող նախադասությունը՝</span>
                <p className="font-medium leading-tight">«{selectedItem.armenian}»</p>
                <p className="font-serif text-indigo-800 font-semibold mt-0.5">{selectedItem.spanish}</p>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                {chatMessages.map((msg, idx) => {
                  const isAi = msg.role === "model";
                  return (
                    <div
                      key={idx}
                      className={`flex ${isAi ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl p-3 text-xs md:text-sm leading-relaxed shadow-xs ${
                          isAi 
                            ? "bg-white text-gray-800 rounded-tl-none border border-gray-200" 
                            : "bg-indigo-600 text-white rounded-tr-none font-medium"
                        }`}
                      >
                        {/* Render simple newlines nicely */}
                        {msg.text.split("\n").map((line, lIdx) => (
                          <p key={lIdx} className={line ? "mb-1" : "h-2"}>{line}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
                
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-500 rounded-xl rounded-tl-none p-3 text-xs border border-gray-200 shadow-xs flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                      <span>Օգնականը մտածում է...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Preset prompts */}
              <div className="p-2 border-t border-gray-150 bg-white grid grid-cols-2 gap-1.5 text-[10px] font-semibold text-gray-500">
                <button
                  onClick={() => handleQuickPrompt(`Կարո՞ղ ես մանրամասն բացատրել բառերի հերթականությունը այս նախադասության մեջ։`)}
                  className="p-1.5 bg-gray-50 hover:bg-gray-100 text-left rounded-lg transition text-gray-700 border border-gray-200 truncate"
                >
                  Բացատրել բառերի հաջորդականությունը
                </button>
                <button
                  onClick={() => handleQuickPrompt(`Ինչպե՞ս է խոնարհվում գլխավոր բայը ներկա ժամանակում։`)}
                  className="p-1.5 bg-gray-50 hover:bg-gray-100 text-left rounded-lg transition text-gray-700 border border-gray-200 truncate"
                >
                  Խոնարհել գլխավոր բայը
                </button>
                <button
                  onClick={() => handleQuickPrompt(`Կա՞ն արդյոք այլընտրանքային տարբերակներ այս միտքն արտահայտելու համար։`)}
                  className="p-1.5 bg-gray-50 hover:bg-gray-100 text-left rounded-lg transition text-gray-700 border border-gray-200 truncate"
                >
                  Այլընտրանքային թարգմանություններ
                </button>
                <button
                  onClick={() => handleQuickPrompt(`Տուր ինձ արտասանության մանրամասն ուղեցույց (տառադարձություն)։`)}
                  className="p-1.5 bg-gray-50 hover:bg-gray-100 text-left rounded-lg transition text-gray-700 border border-gray-200 truncate"
                >
                  Արտասանության ուղեցույց
                </button>
              </div>

              {/* Message Entry Input Form */}
              <form onSubmit={sendChatMessage} className="p-3 border-t border-gray-150 bg-white flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Գրեք ձեր հարցն այստեղ..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatLoading}
                  className="flex-grow px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs focus:bg-white transition"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isChatLoading}
                  className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg shadow-xs transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
