import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ChevronDown, MessageSquare, Download } from 'lucide-react';
import { QuestionCard } from './QuestionCard';
import { exportQuestionToCSV } from '../utils/csvExport';
import { toast } from 'sonner';

interface CollapsedQuestionCardProps {
  question: Question;
  currentUserId?: string;
  onToggleFavorite?: (questionId: string) => void;
  isOwner?: boolean;
}

export function CollapsedQuestionCard({ 
  question, 
  currentUserId, 
  onToggleFavorite, 
  isOwner = false 
}: CollapsedQuestionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleExport = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card expansion when clicking export
    try {
      exportQuestionToCSV(question);
      toast.success('CSV exported successfully!', {
        description: `Downloaded responses for: ${question.question.substring(0, 50)}...`,
      });
    } catch (error) {
      toast.error('Failed to export CSV', {
        description: 'Please try again.',
      });
    }
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const truncateText = (text: string, maxLength: number = 80) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card 
              className="overflow-hidden hover:shadow-md transition-all duration-300 bg-white/90 backdrop-blur-sm cursor-pointer border-l-4 border-l-teal-400"
              onClick={() => setIsExpanded(true)}
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge 
                        variant="outline" 
                        className={`border-2 ${
                          question.type === 'multiple-choice' 
                            ? 'border-blue-300 text-blue-700 bg-blue-50' 
                            : 'border-teal-300 text-teal-700 bg-teal-50'
                        }`}
                      >
                        {question.type === 'multiple-choice' ? 'Multiple Choice' : 'Open Commentary'}
                      </Badge>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground">{formatDate(question.createdAt)}</span>
                    </div>
                    
                    <p className="text-foreground">
                      {truncateText(question.question)}
                    </p>
                    
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>
                          {question.answers.length} {question.answers.length === 1 ? 'response' : 'responses'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={handleExport}
                        className="h-9 w-9 border-teal-200 hover:bg-teal-50 hover:border-teal-300 transition-all duration-300"
                        title="Export to CSV"
                      >
                        <Download className="w-4 h-4 text-teal-600" />
                      </Button>
                    </motion.div>
                    <motion.div
                      className="text-muted-foreground"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              <motion.button
                onClick={() => setIsExpanded(false)}
                className="absolute -top-3 right-3 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow border border-border"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  animate={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-teal-600" />
                </motion.div>
              </motion.button>
              
              <QuestionCard
                question={question}
                currentUserId={currentUserId}
                onToggleFavorite={onToggleFavorite}
                isOwner={isOwner}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
