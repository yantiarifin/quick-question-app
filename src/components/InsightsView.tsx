import { motion } from 'motion/react';
import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { mockInsights } from '../utils/mockData';

export function InsightsView() {
  const COLORS = ['#3b82f6', '#14b8a6', '#ec4899', '#f59e0b', '#10b981'];

  const categoryData = [
    { name: 'Design', value: 145 },
    { name: 'Development', value: 98 },
    { name: 'Product', value: 87 },
    { name: 'Research', value: 65 },
    { name: 'Marketing', value: 43 },
  ];

  const engagementData = [
    { day: 'Mon', questions: 24, answers: 67 },
    { day: 'Tue', questions: 31, answers: 82 },
    { day: 'Wed', questions: 28, answers: 75 },
    { day: 'Thu', questions: 35, answers: 91 },
    { day: 'Fri', questions: 29, answers: 78 },
    { day: 'Sat', questions: 18, answers: 45 },
    { day: 'Sun', questions: 15, answers: 38 },
  ];

  const topContributors = [
    { name: 'Sarah Chen', answers: 142, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { name: 'Mike Ross', answers: 128, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { name: 'Emma Davis', answers: 115, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  ];

  return (
    <div className="min-h-screen pb-20">
      <motion.div 
        className="bg-gradient-to-b from-orange-100 via-pink-50 to-transparent px-6 py-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-foreground text-center mb-2">Community Insights</h1>
        <p className="text-center text-muted-foreground">
          Discover trends and patterns from our community
        </p>
      </motion.div>

      <div className="px-6 space-y-6">
        {/* Navigation Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-blue-900 mb-4">Most Popular: Navigation Patterns</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockInsights}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="url(#blueGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Question Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="p-6 border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-teal-900 mb-4">Questions by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Weekly Engagement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="p-6 border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-green-900 mb-4">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <defs>
                  <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                  <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
                <Bar dataKey="questions" fill="url(#purpleGradient)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="answers" fill="url(#tealGradient)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Top Contributors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="p-6 border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-orange-900 mb-4">Top Contributors This Week</h3>
            <div className="space-y-4">
              {topContributors.map((contributor, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center gap-4 bg-white/70 p-3 rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                >
                  <motion.div 
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-md"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className="text-white">{index + 1}</span>
                  </motion.div>
                  <img
                    src={contributor.avatar}
                    alt={contributor.name}
                    className="w-10 h-10 rounded-full ring-2 ring-orange-200"
                  />
                  <div className="flex-1">
                    <p className="text-foreground">{contributor.name}</p>
                    <p className="text-orange-700">{contributor.answers} answers</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05, y: -4 }}
          >
            <Card className="p-4 text-center bg-gradient-to-br from-blue-100 to-cyan-100 border-2 border-blue-300 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-blue-700 mb-1">438</div>
              <p className="text-blue-600">Total Questions</p>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05, y: -4 }}
          >
            <Card className="p-4 text-center bg-gradient-to-br from-green-100 to-emerald-100 border-2 border-green-300 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-green-700 mb-1">1,247</div>
              <p className="text-green-600">Total Answers</p>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05, y: -4 }}
          >
            <Card className="p-4 text-center bg-gradient-to-br from-teal-100 to-cyan-100 border-2 border-teal-300 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-teal-700 mb-1">2.8</div>
              <p className="text-teal-600">Avg. Answers/Q</p>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05, y: -4 }}
          >
            <Card className="p-4 text-center bg-gradient-to-br from-orange-100 to-red-100 border-2 border-orange-300 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-orange-700 mb-1">89%</div>
              <p className="text-orange-600">Response Rate</p>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
