import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { X, Plus, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { QuestionType } from '../types';

interface AskQuestionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (question: {
    type: QuestionType;
    question: string;
    options?: string[];
    optionImages?: string[];
    image?: string;
    prototypeLink?: string;
  }) => void;
  userCredits: number;
}

export function AskQuestionDialog({ open, onOpenChange, onSubmit, userCredits }: AskQuestionDialogProps) {
  const [questionType, setQuestionType] = useState<QuestionType>('open-commentary');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [optionImages, setOptionImages] = useState<string[]>(['', '']);
  const [imageUrl, setImageUrl] = useState('');
  const [prototypeLink, setPrototypeLink] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const [showLinkInput, setShowLinkInput] = useState(false);

  const handleAddOption = () => {
    setOptions([...options, '']);
    setOptionImages([...optionImages, '']);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
      setOptionImages(optionImages.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleOptionImageChange = (index: number, value: string) => {
    const newImages = [...optionImages];
    newImages[index] = value;
    setOptionImages(newImages);
  };

  const handleSubmit = () => {
    if (!questionText.trim()) return;

    const validOptions = questionType === 'multiple-choice' 
      ? options.filter(opt => opt.trim() !== '')
      : undefined;

    if (questionType === 'multiple-choice' && (!validOptions || validOptions.length < 2)) {
      return;
    }

    // Filter option images to match valid options
    const validOptionImages = questionType === 'multiple-choice'
      ? options
          .map((opt, idx) => opt.trim() !== '' ? optionImages[idx] : null)
          .filter((img): img is string => img !== null)
          .map(img => img || undefined)
          .filter((img): img is string => img !== undefined)
      : undefined;

    onSubmit({
      type: questionType,
      question: questionText,
      options: validOptions,
      optionImages: validOptionImages && validOptionImages.length > 0 ? validOptionImages : undefined,
      image: imageUrl || undefined,
      prototypeLink: prototypeLink || undefined,
    });

    // Reset form
    setQuestionText('');
    setOptions(['', '']);
    setOptionImages(['', '']);
    setImageUrl('');
    setPrototypeLink('');
    setShowImageInput(false);
    setShowLinkInput(false);
    onOpenChange(false);
  };

  const canAskQuestion = userCredits >= 3;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Ask a Question</DialogTitle>
          <DialogDescription>
            {canAskQuestion 
              ? 'Share your question with the community'
              : `You need 3 credits to ask a question. Answer ${3 - userCredits} more questions to unlock.`
            }
          </DialogDescription>
        </DialogHeader>

        {!canAskQuestion ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-full mx-auto flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
            <p className="text-muted-foreground mb-4">
              Keep answering questions to earn credits!
            </p>
            <Button onClick={() => onOpenChange(false)}>Got it</Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Question Type</Label>
              <RadioGroup value={questionType} onValueChange={(value) => setQuestionType(value as QuestionType)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="open-commentary" id="open" />
                  <Label htmlFor="open" className="cursor-pointer">Open Commentary</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="multiple-choice" id="multiple" />
                  <Label htmlFor="multiple" className="cursor-pointer">Multiple Choice</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="question">Your Question</Label>
              <Textarea
                id="question"
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="What would you like to ask?"
                rows={3}
              />
            </div>

            {questionType === 'multiple-choice' && (
              <div className="space-y-2">
                <Label>Answer Options</Label>
                <p className="text-muted-foreground">Add text and optionally an image for each option</p>
                <div className="space-y-3">
                  {options.map((option, index) => (
                    <div key={index} className="space-y-2 p-3 border-2 border-border rounded-lg bg-gradient-to-br from-blue-50/50 to-cyan-50/50">
                      <div className="flex gap-2">
                        <Input
                          value={option}
                          onChange={(e) => handleOptionChange(index, e.target.value)}
                          placeholder={`Option ${index + 1} text`}
                        />
                        {options.length > 2 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveOption(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      <Input
                        value={optionImages[index]}
                        onChange={(e) => handleOptionImageChange(index, e.target.value)}
                        placeholder={`Image URL for option ${index + 1} (optional)`}
                        className="bg-white/80"
                      />
                      {optionImages[index] && (
                        <img 
                          src={optionImages[index]} 
                          alt={`Preview ${index + 1}`} 
                          className="w-full h-24 object-cover rounded border-2 border-blue-200"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  onClick={handleAddOption}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Option
                </Button>
              </div>
            )}

            <div className="space-y-2">
              <Label>Additional Context (Optional)</Label>
              <p className="text-muted-foreground">Add an image or link to provide more context for your question</p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowImageInput(!showImageInput)}
                  className="flex-1"
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  {showImageInput ? 'Hide Image' : 'Add Image'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowLinkInput(!showLinkInput)}
                  className="flex-1"
                >
                  <LinkIcon className="w-4 h-4 mr-2" />
                  {showLinkInput ? 'Hide Link' : 'Add Prototype Link'}
                </Button>
              </div>

              {showImageInput && (
                <div className="space-y-2">
                  <Input
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Paste image URL for question context"
                  />
                  {imageUrl && (
                    <img 
                      src={imageUrl} 
                      alt="Question context preview" 
                      className="w-full h-32 object-cover rounded border-2 border-border"
                    />
                  )}
                </div>
              )}

              {showLinkInput && (
                <Input
                  value={prototypeLink}
                  onChange={(e) => setPrototypeLink(e.target.value)}
                  placeholder="Paste prototype link (e.g., Figma URL)"
                />
              )}
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleSubmit} className="flex-1">
                Post Question (-3 credits)
              </Button>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
