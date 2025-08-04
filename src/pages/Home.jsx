import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flower2, TrendingUp } from 'lucide-react';
import { useMood } from '../contexts/MoodContext';
import MoodForm from '../components/MoodForm';
import PlantCard from '../components/PlantCard';
import './Home.css';

const Home = () => {
  const { moodEntries, getMoodStats } = useMood();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [lastSubmittedMood, setLastSubmittedMood] = useState(null);

  const stats = getMoodStats();
  const recentEntries = moodEntries.slice(0, 5);

  const handleMoodSubmitted = (mood) => {
    setLastSubmittedMood(mood);
    setShowSuccessMessage(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
      setLastSubmittedMood(null);
    }, 3000);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getMotivationalMessage = () => {
    const messages = [
      "Every mood is a seed that grows into something beautiful.",
      "Your feelings matter and deserve to be nurtured.",
      "Today is a new day to grow and bloom.",
      "Your garden reflects the beautiful journey of your emotions.",
      "Every plant in your garden tells a story of growth."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  return (
    <div className="home-page">
      <motion.div
        className="welcome-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="welcome-header">
          <motion.div
            className="welcome-icon"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles size={32} />
          </motion.div>
          <h1>{getGreeting()}, Gardener!</h1>
          <p className="welcome-message">{getMotivationalMessage()}</p>
        </div>

        <div className="stats-overview">
          <div className="stat-card">
            <Flower2 size={24} />
            <div className="stat-content">
              <span className="stat-number">{stats.totalEntries}</span>
              <span className="stat-label">Plants Grown</span>
            </div>
          </div>
          
          <div className="stat-card">
            <TrendingUp size={24} />
            <div className="stat-content">
              <span className="stat-number">{stats.currentStreak}</span>
              <span className="stat-label">Day Streak</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="mood-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <MoodForm onMoodSubmitted={handleMoodSubmitted} />
      </motion.div>

      <AnimatePresence>
        {showSuccessMessage && lastSubmittedMood && (
          <motion.div
            className="success-message"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <div className="success-content">
              <div 
                className="success-plant"
                style={{ color: lastSubmittedMood.color }}
              >
                {getPlantEmoji(lastSubmittedMood.id)}
              </div>
              <div className="success-text">
                <h4>New Plant Planted!</h4>
                <p>Your {getPlantName(lastSubmittedMood.id)} has been added to your garden.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {recentEntries.length > 0 && (
        <motion.div
          className="recent-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="section-header">
            <h2>Recent Plants</h2>
            <p>Your latest mood entries</p>
          </div>
          
          <div className="recent-plants">
            {recentEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PlantCard 
                  entry={entry} 
                  isPreview={true}
                />
              </motion.div>
            ))}
          </div>
          
          {moodEntries.length > 5 && (
            <motion.div
              className="view-all-link"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="/garden" className="btn btn-primary">
                View All Plants
              </a>
            </motion.div>
          )}
        </motion.div>
      )}

      {moodEntries.length === 0 && (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="empty-content">
            <div className="empty-icon">🌱</div>
            <h3>Start Your Garden</h3>
            <p>Log your first mood to begin growing your beautiful garden!</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

const getPlantEmoji = (moodId) => {
  const plantMap = {
    happy: '🌻',
    excited: '🌹',
    calm: '💜',
    neutral: '🌿',
    confused: '🍄',
    anxious: '🌼',
    sad: '🔵',
    angry: '🌵'
  };
  return plantMap[moodId] || '🌱';
};

const getPlantName = (moodId) => {
  const plantMap = {
    happy: 'Sunflower',
    excited: 'Rose',
    calm: 'Lavender',
    neutral: 'Fern',
    confused: 'Mushroom',
    anxious: 'Dandelion',
    sad: 'Bluebell',
    angry: 'Cactus'
  };
  return plantMap[moodId] || 'Plant';
};

export default Home; 