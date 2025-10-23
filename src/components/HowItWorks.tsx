import { motion } from 'motion/react';
import { Card } from './ui/card';

export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Sign Up',
      description: 'Create an account using Google or Facebook to get started',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      ),
    },
    {
      number: '2',
      title: 'Earn Credits',
      description: 'Answer questions from other users to earn credits. Each answer = 1 credit',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      ),
    },
    {
      number: '3',
      title: 'Ask Questions',
      description: 'Use 3 credits to ask a question. Choose multiple choice or open commentary',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '4',
      title: 'Get Insights',
      description: 'Track your questions and explore insights about what people think',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
  ];

  const tips = [
    {
      title: 'Be Specific',
      description: 'Clear, focused questions get better answers',
    },
    {
      title: 'Add Context',
      description: 'Include images or prototype links when relevant',
    },
    {
      title: 'Engage Thoughtfully',
      description: 'Quality answers help build the community',
    },
    {
      title: 'Save Favorites',
      description: 'Bookmark interesting questions to answer later',
    },
  ];

  const stepColors = [
    { bg: 'from-blue-100 to-cyan-100', text: 'text-blue-700', border: 'border-blue-300', iconBg: 'bg-gradient-to-br from-blue-400 to-cyan-500' },
    { bg: 'from-yellow-100 to-orange-100', text: 'text-yellow-700', border: 'border-yellow-300', iconBg: 'bg-gradient-to-br from-yellow-400 to-orange-500' },
    { bg: 'from-teal-100 to-cyan-100', text: 'text-teal-700', border: 'border-teal-300', iconBg: 'bg-gradient-to-br from-teal-400 to-cyan-500' },
    { bg: 'from-green-100 to-emerald-100', text: 'text-green-700', border: 'border-green-300', iconBg: 'bg-gradient-to-br from-green-400 to-emerald-500' },
  ];

  return (
    <div className="min-h-screen pb-20">
      <motion.div 
        className="bg-gradient-to-b from-green-100 via-emerald-50 to-transparent px-6 py-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-foreground text-center mb-2">How It Works</h1>
        <p className="text-center text-muted-foreground">
          Get answers from real people in 4 simple steps
        </p>
      </motion.div>

      <div className="px-6 space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.02, x: 8 }}
          >
            <Card className={`p-6 border-2 ${stepColors[index].border} bg-gradient-to-r ${stepColors[index].bg} shadow-md hover:shadow-lg transition-shadow duration-300`}>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <motion.div 
                    className={`w-12 h-12 rounded-full ${stepColors[index].iconBg} text-white flex items-center justify-center shadow-md`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {step.icon}
                  </motion.div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={stepColors[index].text}>Step {step.number}</span>
                  </div>
                  <h3 className="text-foreground mb-1">{step.title}</h3>
                  <p className={stepColors[index].text}>{step.description}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="px-6 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="p-6 border-2 border-pink-200 bg-gradient-to-br from-pink-50 to-rose-50 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-pink-900 mb-4">Tips for Success</h2>
            <div className="space-y-3">
              {tips.map((tip, index) => (
                <motion.div 
                  key={index} 
                  className="flex gap-3 bg-white/70 backdrop-blur-sm p-3 rounded-lg border-2 border-pink-200 hover:border-pink-300 transition-colors duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <motion.div 
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white flex items-center justify-center shadow-sm"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.4 }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="text-foreground">{tip.title}</h4>
                    <p className="text-pink-700">{tip.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <div className="px-6 mt-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <Card className="p-6 bg-gradient-to-br from-blue-100 via-teal-100 to-cyan-100 border-2 border-teal-300 shadow-lg">
            <h3 className="text-foreground mb-2 text-center">Credit System</h3>
            <p className="text-center text-teal-700 mb-4">
              Balance giving and receiving knowledge
            </p>
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                className="text-center bg-white/80 rounded-lg p-4 border-2 border-green-300 shadow-sm"
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-green-600 mb-1">+1 Credit</div>
                <p className="text-green-700">Per answer given</p>
              </motion.div>
              <motion.div 
                className="text-center bg-white/80 rounded-lg p-4 border-2 border-orange-300 shadow-sm"
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-orange-600 mb-1">-3 Credits</div>
                <p className="text-orange-700">Per question asked</p>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
