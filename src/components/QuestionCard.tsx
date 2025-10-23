import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Heart, Link as LinkIcon, ExternalLink, CheckCircle2, Flag } from 'lucide-react';
import { toast } from 'sonner';

interface QuestionCardProps {
  question: Question;
  currentUserId?: string;
  onAnswer?: (questionId: string, answer: string, selectedOption?: number, selectedOptions?: number[]) => void;
  onToggleFavorite?: (questionId: string) => void;
  onReport?: (questionId: string) => void;
  isOwner?: boolean;
}

export function QuestionCard({ question, currentUserId, onAnswer, onToggleFavorite, onReport, isOwner = false }: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string>(''); // For single selection (both image and text)
  const [openAnswer, setOpenAnswer] = useState('');
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  // Check if current user has answered this question
  const userAnswer = question.answers.find(a => a.userId === currentUserId);
  const hasAnswered = !!userAnswer;

  // Check if current user has already reported this question
  const hasReported = currentUserId && question.reportedBy?.includes(currentUserId);

  const handleReport = () => {
    if (!currentUserId) return;
    onReport?.(question.id);
    setReportDialogOpen(false);
    toast.success('Question reported', {
      description: 'Thank you for helping keep our community safe. Our moderation team will review this question.',
    });
  };

  const handleSubmitAnswer = () => {
    if (question.type === 'multiple-choice' && selectedOption) {
      onAnswer?.(question.id, question.options![parseInt(selectedOption)], parseInt(selectedOption));
      setSelectedOption('');
    } else if (question.type === 'open-commentary' && openAnswer.trim()) {
      onAnswer?.(question.id, openAnswer);
      setOpenAnswer('');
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

  // Calculate multiple choice results
  const getMultipleChoiceResults = () => {
    if (question.type !== 'multiple-choice' || !question.options) return [];

    const counts = question.options.map(() => 0);
    question.answers.forEach(answer => {
      // Handle single selection
      if (answer.selectedOption !== undefined) {
        counts[answer.selectedOption]++;
      }
    });

    const total = question.answers.length;
    return question.options.map((option, index) => ({
      option,
      count: counts[index],
      percentage: total > 0 ? (counts[index] / total) * 100 : 0,
    }));
  };

  const results = question.type === 'multiple-choice' ? getMultipleChoiceResults() : [];

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white/90 backdrop-blur-sm">
      <div className="p-4 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Avatar className="w-10 h-10 ring-2 ring-teal-100">
              <AvatarImage src={question.userAvatar} alt={question.userName} />
              <AvatarFallback className="bg-gradient-to-br from-blue-400 to-teal-500 text-white">
                {question.userName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-foreground">{question.userName}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">{formatDate(question.createdAt)}</span>
              </div>
              <Badge 
                variant="outline" 
                className={`mt-1 border-2 ${
                  question.type === 'multiple-choice' 
                    ? 'border-blue-300 text-blue-700 bg-blue-50' 
                    : 'border-teal-300 text-teal-700 bg-teal-50'
                }`}
              >
                {question.type === 'multiple-choice' ? 'Multiple Choice' : 'Open Commentary'}
              </Badge>
            </div>
          </div>
          <motion.button
            onClick={() => onToggleFavorite?.(question.id)}
            className="text-muted-foreground hover:text-pink-500 transition-colors"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            animate={question.isFavorited ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <Heart className={`w-5 h-5 ${question.isFavorited ? 'fill-pink-500 text-pink-500' : ''}`} />
          </motion.button>
        </div>

        <div className="space-y-3">
          <p className="text-foreground">{question.question}</p>

          {question.image && (
            <img
              src={question.image}
              alt="Question attachment"
              className="w-full rounded-lg object-cover max-h-64"
            />
          )}

          {question.prototypeLink && (
            <motion.a
              href={question.prototypeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 bg-gradient-to-r from-blue-50 to-cyan-50 px-3 py-2 rounded-lg transition-all duration-300 border-2 border-blue-200 hover:border-blue-300"
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <LinkIcon className="w-4 h-4" />
              <span>View Prototype</span>
              <ExternalLink className="w-3 h-3 ml-auto" />
            </motion.a>
          )}
        </div>

        {/* Multiple Choice - Always show options */}
        {question.type === 'multiple-choice' && !hasAnswered && onAnswer && (
          <div className="space-y-3 pt-2 border-t border-border">
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
              {question.optionImages && question.optionImages.some(img => img) ? (
                // Grid layout for image-based options
                <div className={`grid gap-3 ${question.options && question.options.length === 2 ? 'grid-cols-2' : question.options && question.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  {question.options?.map((option, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03, y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      className="relative"
                    >
                      <input
                        type="radio"
                        id={`option-${question.id}-${index}`}
                        value={index.toString()}
                        checked={selectedOption === index.toString()}
                        onChange={() => setSelectedOption(index.toString())}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`option-${question.id}-${index}`}
                        className="flex flex-col cursor-pointer rounded-lg border-2 border-border bg-white p-3 hover:border-blue-400 peer-checked:border-blue-500 peer-checked:ring-2 peer-checked:ring-blue-200 transition-all duration-300 h-full"
                      >
                        {question.optionImages?.[index] && (
                          <div className="relative mb-2 rounded-md overflow-hidden bg-gray-100">
                            <img
                              src={question.optionImages[index]}
                              alt={option}
                              className="w-full h-32 object-cover"
                            />
                          </div>
                        )}
                        <span className="text-center">{option}</span>
                        {selectedOption === index.toString() && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white"
                          >
                            ✓
                          </motion.div>
                        )}
                      </Label>
                    </motion.div>
                  ))}
                </div>
              ) : (
                // Radio button list for text-only options (single selection)
                <div className="space-y-2">
                  {question.options?.map((option, index) => (
                    <motion.div 
                      key={index} 
                      whileHover={{ x: 4 }}
                      className="relative"
                    >
                      <input
                        type="radio"
                        id={`option-${question.id}-${index}`}
                        value={index.toString()}
                        checked={selectedOption === index.toString()}
                        onChange={() => setSelectedOption(index.toString())}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`option-${question.id}-${index}`}
                        className="flex items-center space-x-3 p-3 rounded-lg border-2 border-border hover:border-blue-400 hover:bg-blue-50/50 peer-checked:border-blue-500 peer-checked:ring-2 peer-checked:ring-blue-200 transition-all duration-300 cursor-pointer"
                      >
                        <div className="relative flex items-center justify-center w-5 h-5 rounded-full border-2 transition-all" style={{
                          borderColor: selectedOption === index.toString() ? '#3b82f6' : 'var(--border)',
                          backgroundColor: selectedOption === index.toString() ? '#3b82f6' : 'transparent'
                        }}>
                          {selectedOption === index.toString() && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-2 h-2 rounded-full bg-white"
                            />
                          )}
                        </div>
                        <span className="flex-1">{option}</span>
                      </Label>
                    </motion.div>
                  ))}
                </div>
              )}
            </RadioGroup>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleSubmitAnswer}
                disabled={!selectedOption}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300"
              >
                Submit Answer
              </Button>
            </motion.div>
          </div>
        )}

        {/* Multiple Choice - Show results after answering */}
        {question.type === 'multiple-choice' && hasAnswered && (
          <motion.div 
            className="space-y-3 pt-2 border-t border-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-muted-foreground">Results</h4>
              <span className="text-muted-foreground">{question.answers.length} responses</span>
            </div>
            {question.optionImages && question.optionImages.some(img => img) ? (
              // Grid layout for image-based results
              <div className={`grid gap-3 ${question.options && question.options.length === 2 ? 'grid-cols-2' : question.options && question.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                {results.map((result, index) => {
                  const isUserChoice = userAnswer?.selectedOption === index;
                  const colors = ['from-blue-500 to-cyan-500', 'from-teal-500 to-emerald-500', 'from-orange-500 to-red-500', 'from-green-500 to-lime-500'];
                  return (
                    <motion.div
                      key={index}
                      className={`relative rounded-lg border-2 ${isUserChoice ? 'border-blue-500 ring-2 ring-blue-200' : 'border-border'} bg-white p-3 overflow-hidden`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      {question.optionImages?.[index] && (
                        <div className="relative mb-2 rounded-md overflow-hidden bg-gray-100">
                          <img
                            src={question.optionImages[index]}
                            alt={result.option}
                            className="w-full h-32 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute bottom-2 left-2 right-2">
                            <div className="w-full bg-white/90 rounded-full h-2 overflow-hidden">
                              <motion.div
                                className={`h-full bg-gradient-to-r ${colors[index % colors.length]}`}
                                initial={{ width: 0 }}
                                animate={{ width: `${result.percentage}%` }}
                                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="space-y-1">
                        <span className={`block ${isUserChoice ? 'text-blue-600' : 'text-foreground'}`}>
                          {result.option}
                          {isUserChoice && ' ✓'}
                        </span>
                        <span className="text-muted-foreground block">
                          {result.count} ({result.percentage.toFixed(0)}%)
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              // Bar chart layout for text-only results
              <div className="space-y-3">
                {results.map((result, index) => {
                  // Check if user selected this option
                  const isUserChoice = userAnswer?.selectedOption === index;
                  const colors = ['from-blue-500 to-cyan-500', 'from-teal-500 to-emerald-500', 'from-orange-500 to-red-500', 'from-green-500 to-lime-500'];
                  return (
                    <motion.div 
                      key={index} 
                      className="space-y-1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`flex items-center gap-2 ${isUserChoice ? 'text-blue-600' : 'text-foreground'}`}>
                          {isUserChoice && <CheckCircle2 className="w-4 h-4" />}
                          {result.option}
                        </span>
                        <span className="text-muted-foreground">
                          {result.count} ({result.percentage.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${colors[index % colors.length]} shadow-sm`}
                          initial={{ width: 0 }}
                          animate={{ width: `${result.percentage}%` }}
                          transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* Open Commentary - Show input field */}
        {question.type === 'open-commentary' && !hasAnswered && onAnswer && (
          <div className="space-y-3 pt-2 border-t border-border">
            <Textarea
              value={openAnswer}
              onChange={(e) => setOpenAnswer(e.target.value)}
              placeholder="Share your thoughts..."
              rows={3}
            />
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleSubmitAnswer}
                disabled={!openAnswer.trim()}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 transition-all duration-300"
              >
                Submit Answer
              </Button>
            </motion.div>
          </div>
        )}

        {/* Open Commentary - Show confirmation after submitting */}
        {question.type === 'open-commentary' && hasAnswered && (
          <motion.div 
            className="pt-2 border-t border-border"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, type: "spring" }}
          >
            <div className="flex items-center gap-2 text-green-700 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border-2 border-green-200">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              </motion.div>
              <span>Your answer has been submitted</span>
            </div>
          </motion.div>
        )}

        {/* Answer count footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-muted-foreground">
            {question.answers.length} {question.answers.length === 1 ? 'response' : 'responses'}
          </span>
          <div className="flex items-center gap-2">
            {isOwner && question.answers.length > 0 && (
              <Badge 
                variant="secondary"
                className="bg-gradient-to-r from-teal-100 to-teal-200 text-teal-700 border-teal-300"
              >
                Your question
              </Badge>
            )}
            
            {/* Report button - only show if not the owner and hasn't reported yet */}
            {!isOwner && currentUserId && !hasReported && onReport && (
              <AlertDialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
                <AlertDialogTrigger asChild>
                  <motion.button
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title="Report question"
                  >
                    <Flag className="w-4 h-4" />
                  </motion.button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Report this question?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to report this question as inappropriate? Our moderation team will review it and take appropriate action if necessary.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleReport}
                      className="bg-red-500 hover:bg-red-600"
                    >
                      Report Question
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
            
            {/* Show indicator if already reported */}
            {hasReported && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                title="You've reported this question"
              >
                <Flag className="w-4 h-4 text-red-500 fill-red-500" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
