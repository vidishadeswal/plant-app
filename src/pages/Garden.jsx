import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, Grid, List, Flower2 } from 'lucide-react';
import { useMood } from '../contexts/MoodContext';
import PlantCard from '../components/PlantCard';
import './Garden.css';

const Garden = () => {
  const { moodEntries, deleteMoodEntry } = useMood();
  const [selectedMood, setSelectedMood] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('date');

  const moods = [
    { id: 'all', label: 'All Plants', emoji: '🌱' },
    { id: 'happy', label: 'Happy', emoji: '😊' },
    { id: 'excited', label: 'Excited', emoji: '🤩' },
    { id: 'calm', label: 'Calm', emoji: '😌' },
    { id: 'neutral', label: 'Neutral', emoji: '😐' },
    { id: 'confused', label: 'Confused', emoji: '😕' },
    { id: 'anxious', label: 'Anxious', emoji: '😰' },
    { id: 'sad', label: 'Sad', emoji: '😢' },
    { id: 'angry', label: 'Angry', emoji: '😠' }
  ];

  const filteredAndSortedEntries = useMemo(() => {
    let filtered = moodEntries;

    // Filter by mood
    if (selectedMood !== 'all') {
      filtered = filtered.filter(entry => entry.mood === selectedMood);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(entry => 
        entry.note?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.mood.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort entries
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'mood':
          return a.mood.localeCompare(b.mood);
        case 'note':
          return (a.note || '').localeCompare(b.note || '');
        default:
          return 0;
      }
    });

    return filtered;
  }, [moodEntries, selectedMood, searchTerm, sortBy]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this plant?')) {
      deleteMoodEntry(id);
    }
  };

  const getMoodCount = (moodId) => {
    if (moodId === 'all') return moodEntries.length;
    return moodEntries.filter(entry => entry.mood === moodId).length;
  };

  return (
    <div className="garden-page">
      <motion.div
        className="garden-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-content">
          <div className="header-icon">
            <Flower2 size={32} />
          </div>
          <div className="header-text">
            <h1>Your Mood Garden</h1>
            <p>Every plant tells a story of your emotional journey</p>
          </div>
        </div>
        
        <div className="garden-stats">
          <div className="stat-item">
            <span className="stat-number">{moodEntries.length}</span>
            <span className="stat-label">Total Plants</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{new Set(moodEntries.map(e => e.mood)).size}</span>
            <span className="stat-label">Mood Types</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="garden-controls"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="controls-left">
          <div className="search-container">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search plants or notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="controls-right">
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <Grid size={20} />
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              <List size={20} />
            </button>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="date">Sort by Date</option>
            <option value="mood">Sort by Mood</option>
            <option value="note">Sort by Note</option>
          </select>
        </div>
      </motion.div>

      <motion.div
        className="mood-filters"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="filters-header">
          <Filter size={20} />
          <span>Filter by Mood</span>
        </div>
        
        <div className="filter-buttons">
          {moods.map((mood) => (
            <motion.button
              key={mood.id}
              className={`filter-btn ${selectedMood === mood.id ? 'active' : ''}`}
              onClick={() => setSelectedMood(mood.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="filter-emoji">{mood.emoji}</span>
              <span className="filter-label">{mood.label}</span>
              <span className="filter-count">({getMoodCount(mood.id)})</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="garden-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {filteredAndSortedEntries.length > 0 ? (
          <div className={`plants-container ${viewMode}`}>
            <AnimatePresence mode="popLayout">
              {filteredAndSortedEntries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ 
                    duration: 0.3,
                    delay: index * 0.05
                  }}
                >
                  <PlantCard 
                    entry={entry} 
                    onDelete={handleDelete}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            className="empty-garden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="empty-content">
              <div className="empty-icon">🌱</div>
              <h3>No Plants Found</h3>
              <p>
                {moodEntries.length === 0 
                  ? "Start your garden by logging your first mood!"
                  : "Try adjusting your filters or search terms."
                }
              </p>
              {moodEntries.length === 0 && (
                <a href="/" className="btn btn-primary">
                  Log Your First Mood
                </a>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Garden; 