import { Question } from '../types';

export function exportQuestionToCSV(question: Question) {
  // Prepare CSV data
  const rows: string[][] = [];
  
  // Add question header
  rows.push(['Question', question.question]);
  rows.push(['Question Type', question.type === 'multiple-choice' ? 'Multiple Choice' : 'Open Commentary']);
  rows.push(['Created', question.createdAt.toLocaleString()]);
  rows.push(['Total Responses', question.answers.length.toString()]);
  
  if (question.prototypeLink) {
    rows.push(['Prototype Link', question.prototypeLink]);
  }
  
  if (question.image) {
    rows.push(['Question Image', question.image]);
  }
  
  // Add options if multiple choice
  if (question.type === 'multiple-choice' && question.options) {
    rows.push([]);
    rows.push(['Options:']);
    question.options.forEach((option, index) => {
      rows.push([`Option ${index + 1}`, option]);
    });
  }
  
  // Add empty row before responses
  rows.push([]);
  rows.push([]);
  
  // Add responses header
  if (question.answers.length > 0) {
    rows.push(['Responses:']);
    rows.push([]);
    
    if (question.type === 'multiple-choice') {
      // Multiple choice response format
      rows.push(['#', 'Respondent', 'Selected Option', 'Response Time']);
      
      question.answers.forEach((answer, index) => {
        const selectedOptionText = answer.selectedOption !== undefined && question.options
          ? question.options[answer.selectedOption]
          : 'N/A';
        
        rows.push([
          (index + 1).toString(),
          answer.userName,
          selectedOptionText,
          answer.createdAt.toLocaleString()
        ]);
      });
      
      // Add summary
      rows.push([]);
      rows.push(['Summary:']);
      if (question.options) {
        const optionCounts = new Array(question.options.length).fill(0);
        question.answers.forEach(answer => {
          if (answer.selectedOption !== undefined) {
            optionCounts[answer.selectedOption]++;
          }
        });
        
        question.options.forEach((option, index) => {
          const count = optionCounts[index];
          const percentage = question.answers.length > 0 
            ? ((count / question.answers.length) * 100).toFixed(1)
            : '0';
          rows.push([option, `${count} responses`, `${percentage}%`]);
        });
      }
    } else {
      // Open commentary response format
      rows.push(['#', 'Respondent', 'Response', 'Response Time']);
      
      question.answers.forEach((answer, index) => {
        rows.push([
          (index + 1).toString(),
          answer.userName,
          answer.answer,
          answer.createdAt.toLocaleString()
        ]);
      });
    }
  } else {
    rows.push(['No responses yet']);
  }
  
  // Convert to CSV format
  const csvContent = rows.map(row => 
    row.map(cell => {
      // Escape quotes and wrap in quotes if contains comma, newline, or quote
      const cellStr = cell.toString();
      if (cellStr.includes(',') || cellStr.includes('\n') || cellStr.includes('"')) {
        return `"${cellStr.replace(/"/g, '""')}"`;
      }
      return cellStr;
    }).join(',')
  ).join('\n');
  
  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  // Generate filename from question (sanitize)
  const sanitizedQuestion = question.question
    .substring(0, 50)
    .replace(/[^a-z0-9]/gi, '_')
    .toLowerCase();
  const filename = `question_${sanitizedQuestion}_${Date.now()}.csv`;
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
