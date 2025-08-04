import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  Award, 
  BarChart3,
  Target,
  Heart
} from 'lucide-react';
import { useMood } from '../contexts/MoodContext';
import './Stats.css';

const Stats = () => {
  const { moodEntries, getMoodStats } = useMood();
  const stats = getMoodStats();

  const moodColors = {
    happy: '#fdcb6e',
    excited: '#fd79a8',
    calm: '#6c5ce7',
    neutral: '#00b894',
    confused: '#a29bfe',
    anxious: '#ffeaa7',
    sad: '#74b9ff',
    angry: '#e17055'
  };

  const moodLabels = {
    happy: 'Happy',
    excited: 'Excited',
    calm: 'Calm',
    neutral: 'Neutral',
    confused: 'Confused',
    anxious: 'Anxious',
    sad: 'Sad',
    angry: 'Angry'
  };

  // Prepare data for pie chart
  const pieData = useMemo(() => {
    const moodCounts = {};
    moodEntries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    return Object.entries(moodCounts).map(([mood, count]) => ({
      name: moodLabels[mood] || mood,
      value: count,
      color: moodColors[mood] || '#00b894'
    }));
  }, [moodEntries]);

  // Prepare data for line chart (last 7 days)
  const lineData = useMemo(() => {
    const last7Days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayEntries = moodEntries.filter(entry => 
        entry.date.startsWith(dateStr)
      );
      
      const avgMood = dayEntries.length > 0 
        ? dayEntries.reduce((sum, entry) => {
            const moodValues = { happy: 8, excited: 9, calm: 7, neutral: 5, confused: 4, anxious: 3, sad: 2, angry: 1 };
            return sum + (moodValues[entry.mood] || 5);
          }, 0) / dayEntries.length
        : null;
      
      last7Days.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        mood: avgMood,
        entries: dayEntries.length
      });
    }
    
    return last7Days;
  }, [moodEntries]);

  // Prepare data for bar chart (mood frequency)
  const barData = useMemo(() => {
    const moodCounts = {};
    moodEntries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    return Object.entries(moodCounts).map(([mood, count]) => ({
      mood: moodLabels[mood] || mood,
      count,
      color: moodColors[mood] || '#00b894'
    }));
  }, [moodEntries]);

  const getMostFrequentMood = () => {
    if (pieData.length === 0) return null;
    return pieData.reduce((max, item) => item.value > max.value ? item : max);
  };

  const getAverageMood = () => {
    if (moodEntries.length === 0) return null;
    const moodValues = { happy: 8, excited: 9, calm: 7, neutral: 5, confused: 4, anxious: 3, sad: 2, angry: 1 };
    const total = moodEntries.reduce((sum, entry) => sum + (moodValues[entry.mood] || 5), 0);
    return (total / moodEntries.length).toFixed(1);
  };

  const mostFrequentMood = getMostFrequentMood();
  const averageMood = getAverageMood();

  return (
    <div className="stats-page">
      <motion.div
        className="stats-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-content">
          <div className="header-icon">
            <BarChart3 size={32} />
          </div>
          <div className="header-text">
            <h1>Your Mood Analytics</h1>
            <p>Insights into your emotional journey</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="stats-overview"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="overview-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <Calendar size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.totalEntries}</span>
              <span className="stat-label">Total Entries</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <TrendingUp size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.currentStreak}</span>
              <span className="stat-label">Day Streak</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Heart size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-number">{averageMood || 'N/A'}</span>
              <span className="stat-label">Avg Mood</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Award size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-number">
                {mostFrequentMood ? mostFrequentMood.name : 'N/A'}
              </span>
              <span className="stat-label">Most Common</span>
            </div>
          </div>
        </div>
      </motion.div>

      {moodEntries.length > 0 ? (
        <div className="charts-section">
          <motion.div
            className="chart-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="chart-header">
              <h3>Mood Distribution</h3>
              <p>Breakdown of your mood types</p>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            className="chart-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="chart-header">
              <h3>Mood Frequency</h3>
              <p>How often you experience each mood</p>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mood" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8">
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            className="chart-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="chart-header">
              <h3>Mood Trend (Last 7 Days)</h3>
              <p>Your mood patterns over time</p>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="mood" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      ) : (
        <motion.div
          className="empty-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="empty-content">
            <div className="empty-icon">📊</div>
            <h3>No Data Yet</h3>
            <p>Start logging your moods to see beautiful analytics!</p>
            <a href="/" className="btn btn-primary">
              Log Your First Mood
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Stats; 