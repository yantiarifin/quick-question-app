import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { QuestionCard } from './components/QuestionCard';
import { CollapsedQuestionCard } from './components/CollapsedQuestionCard';
import { AskQuestionDialog } from './components/AskQuestionDialog';
import { HowItWorks } from './components/HowItWorks';
import { InsightsView } from './components/InsightsView';
import { Button } from './components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Toaster } from './components/ui/sonner';
import { mockUser, mockQuestions } from './utils/mockData';
import { Question, User } from './types';
import { Home, Plus, FileText, Heart, BarChart3, HelpCircle, ArrowUpDown, ChevronRight } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User>(mockUser);
  const [questions, setQuestions] = useState<Question[]>(mockQuestions);
  const [askDialogOpen, setAskDialogOpen] = useState(false);
  const [activeView, setActiveView] = useState('feed');
  const [menuOpen, setMenuOpen] = useState(false);
  const [myQuestionsSortBy, setMyQuestionsSortBy] = useState<'recent' | 'title'>('recent');

  const handleAnswer = (questionId: string, answer: string, selectedOption?: number, selectedOptions?: number[]) => {
    const newAnswer = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      questionId,
      answer,
      selectedOption,
      selectedOptions,
      createdAt: new Date(),
    };

    setQuestions(
      questions.map((q) =>
        q.id === questionId ? { ...q, answers: [...q.answers, newAnswer] } : q
      )
    );

    // Award 1 credit for answering
    setUser({ ...user, credits: user.credits + 1 });
  };

  const handleToggleFavorite = (questionId: string) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId ? { ...q, isFavorited: !q.isFavorited } : q
      )
    );
  };

  const handleReport = (questionId: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          const reportedBy = q.reportedBy || [];
          if (!reportedBy.includes(user.id)) {
            return { ...q, reportedBy: [...reportedBy, user.id] };
          }
        }
        return q;
      })
    );
  };

  const handleAskQuestion = (questionData: {
    type: 'multiple-choice' | 'open-commentary';
    question: string;
    options?: string[];
    optionImages?: string[];
    image?: string;
    prototypeLink?: string;
  }) => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      type: questionData.type,
      question: questionData.question,
      options: questionData.options,
      optionImages: questionData.optionImages,
      image: questionData.image,
      prototypeLink: questionData.prototypeLink,
      answers: [],
      createdAt: new Date(),
      isFavorited: false,
    };

    setQuestions([newQuestion, ...questions]);
    setUser({ ...user, credits: user.credits - 3 });
    setActiveView('my-questions');
  };

  const handleNavigate = (view: string) => {
    setActiveView(view);
    setMenuOpen(false);
  };

  const myQuestions = questions.filter((q) => q.userId === user.id);
  const favoriteQuestions = questions.filter((q) => q.isFavorited);

  // Sort my questions based on selected sort option
  const sortedMyQuestions = [...myQuestions].sort((a, b) => {
    if (myQuestionsSortBy === 'title') {
      return a.question.localeCompare(b.question);
    }
    // Default: most recent
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  const menuItems = [
    { id: 'feed', label: 'Feed', icon: Home, color: 'blue' },
    { id: 'my-questions', label: 'My Questions', icon: FileText, color: 'teal' },
    { id: 'favorites', label: 'Favorites', icon: Heart, color: 'pink' },
    { id: 'insights', label: 'Insights', icon: BarChart3, color: 'orange' },
    { id: 'how-it-works', label: 'How It Works', icon: HelpCircle, color: 'green' },
  ];

  const getViewTitle = () => {
    const item = menuItems.find(item => item.id === activeView);
    return item?.label || 'Feed';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 from-teal-100">
      <Header user={user} onMenuClick={() => setMenuOpen(true)} />

      {/* Navigation Sheet */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[280px] sm:w-[340px]">
          <SheetHeader>
            <SheetTitle className="text-left">Navigation</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r from-${item.color}-100 to-${item.color}-50 border-2 border-${item.color}-300`
                      : 'hover:bg-gray-50 border-2 border-transparent'
                  }`}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${item.color}-400 to-${item.color}-600 flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`${isActive ? `text-${item.color}-900` : 'text-foreground'}`}>
                      {item.label}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ChevronRight className={`w-5 h-5 text-${item.color}-600`} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>

      {/* Content Area */}
      <div className="pb-20 max-w-2xl mx-auto">
        {/* Page Title */}
        <div className="sticky top-[73px] bg-white/80 backdrop-blur-md border-b border-border z-10 shadow-sm px-4 py-3 mb-4">
          <h2 className="text-foreground">{getViewTitle()}</h2>
        </div>

        {/* Feed View */}
        {activeView === 'feed' && (
          <div className="max-width-content">
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {questions.map((question, index) => (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <QuestionCard
                    question={question}
                    currentUserId={user.id}
                    onAnswer={handleAnswer}
                    onToggleFavorite={handleToggleFavorite}
                    onReport={handleReport}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* My Questions View */}
        {activeView === 'my-questions' && (
          <div className="p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {myQuestions.length === 0 ? (
                <motion.div 
                  className="text-center py-12"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full mx-auto flex items-center justify-center mb-4">
                    <FileText className="w-8 h-8 text-teal-600" />
                  </div>
                  <h3 className="text-foreground mb-2">No questions yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start asking questions to get insights from the community
                  </p>
                  <Button 
                    onClick={() => setAskDialogOpen(true)}
                    className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 transition-all duration-300"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Ask Question
                  </Button>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <motion.div 
                    className="bg-gradient-to-r from-teal-100 to-teal-50 rounded-xl p-4 border border-teal-200"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="text-teal-900 mb-1">Your Questions</h3>
                        <p className="text-teal-700">
                          Track the status and responses to your questions
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowUpDown className="w-4 h-4 text-teal-600" />
                        <Select value={myQuestionsSortBy} onValueChange={(value: 'recent' | 'title') => setMyQuestionsSortBy(value)}>
                          <SelectTrigger className="w-[140px] bg-white border-teal-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="recent">Most Recent</SelectItem>
                            <SelectItem value="title">Title</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </motion.div>
                  {sortedMyQuestions.map((question, index) => (
                    <motion.div
                      key={question.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 + 0.1, duration: 0.3 }}
                    >
                      <CollapsedQuestionCard
                        question={question}
                        currentUserId={user.id}
                        onToggleFavorite={handleToggleFavorite}
                        isOwner={true}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}

        {/* Favorites View */}
        {activeView === 'favorites' && (
          <div className="p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {favoriteQuestions.length === 0 ? (
                <motion.div 
                  className="text-center py-12"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-200 rounded-full mx-auto flex items-center justify-center mb-4">
                    <Heart className="w-8 h-8 text-pink-600" />
                  </div>
                  <h3 className="text-foreground mb-2">No favorites yet</h3>
                  <p className="text-muted-foreground">
                    Tap the heart icon on questions to save them for later
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <motion.div 
                    className="bg-gradient-to-r from-pink-100 to-pink-50 rounded-xl p-4 border border-pink-200"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-pink-900 mb-1">Saved Questions</h3>
                    <p className="text-pink-700">
                      Questions you've marked to answer later
                    </p>
                  </motion.div>
                  {favoriteQuestions.map((question, index) => (
                    <motion.div
                      key={question.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 + 0.1, duration: 0.3 }}
                    >
                      <QuestionCard
                        question={question}
                        currentUserId={user.id}
                        onAnswer={handleAnswer}
                        onToggleFavorite={handleToggleFavorite}
                        onReport={handleReport}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}

        {/* Insights View */}
        {activeView === 'insights' && <InsightsView />}

        {/* How It Works View */}
        {activeView === 'how-it-works' && <HowItWorks />}
      </div>

      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-20"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <Button
          onClick={() => setAskDialogOpen(true)}
          className="w-14 h-14 rounded-full shadow-lg bg-gradient-to-r from-blue-500 to-teal-600 hover:from-blue-600 hover:to-teal-700 transition-all duration-300"
          size="icon"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </motion.div>

      <AskQuestionDialog
        open={askDialogOpen}
        onOpenChange={setAskDialogOpen}
        onSubmit={handleAskQuestion}
        userCredits={user.credits}
      />
      
      <Toaster richColors position="top-center" />
    </div>
  );
}
