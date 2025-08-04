import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Plus, 
  Calendar, 
  MessageCircle, 
  Trash2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useMood } from '../contexts/MoodContext';
import './Journal.css';

const Journal = () => {
  const { journalEntries, addJournalEntry, deleteJournalEntry } = useMood();
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedEntries, setExpandedEntries] = useState(new Set());
  const [formData, setFormData] = useState({
    mood: '',
    note: ''
  });

  const moods = [
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'excited', emoji: '🤩', label: 'Excited' },
    { id: 'calm', emoji: '😌', label: 'Calm' },
    { id: 'neutral', emoji: '😐', label: 'Neutral' },
    { id: 'confused', emoji: '😕', label: 'Confused' },
    { id: 'anxious', emoji: '😰', label: 'Anxious' },
    { id: 'sad', emoji: '😢', label: 'Sad' },
    { id: 'angry', emoji: '😠', label: 'Angry' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.mood || !formData.note.trim()) return;

    addJournalEntry(formData.mood, formData.note);
    setFormData({ mood: '', note: '' });
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this journal entry?')) {
      deleteJournalEntry(id);
    }
  };

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedEntries);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedEntries(newExpanded);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMoodEmoji = (mood) => {
    const moodObj = moods.find(m => m.id === mood);
    return moodObj ? moodObj.emoji : '😐';
  };

  const getMoodLabel = (mood) => {
    const moodObj = moods.find(m => m.id === mood);
    return moodObj ? moodObj.label : mood;
  };

  return (
    <div className="journal-page">
      <motion.div
        className="journal-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-content">
          <div className="header-icon">
            <BookOpen size={32} />
          </div>
          <div className="header-text">
            <h1>Your Journal</h1>
            <p>Reflect on your thoughts and feelings</p>
          </div>
        </div>
        
        <motion.button
          className="add-entry-btn"
          onClick={() => setShowAddForm(!showAddForm)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={20} />
          {showAddForm ? 'Cancel' : 'Add Entry'}
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            className="add-entry-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">How are you feeling?</label>
                <div className="mood-selector">
                  {moods.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      className={`mood-option ${formData.mood === mood.id ? 'selected' : ''}`}
                      onClick={() => setFormData(prev => ({ ...prev, mood: mood.id }))}
                    >
                      <span className="mood-emoji">{mood.emoji}</span>
                      <span className="mood-label">{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <MessageCircle size={16} />
                  What's on your mind?
                </label>
                <textarea
                  className="form-input form-textarea"
                  value={formData.note}
                  onChange={(e) => setFormData(prev => ({ ...prev, note: e.target.value }))}
                  placeholder="Write about your day, thoughts, feelings, or anything you'd like to remember..."
                  rows={5}
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!formData.mood || !formData.note.trim()}
                >
                  Save Entry
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="journal-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {journalEntries.length > 0 ? (
          <div className="entries-list">
            {journalEntries.map((entry, index) => (
              <motion.div
                key={entry.id}
                className="journal-entry"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="entry-header">
                  <div className="entry-mood">
                    <span className="mood-emoji">{getMoodEmoji(entry.mood)}</span>
                    <span className="mood-label">{getMoodLabel(entry.mood)}</span>
                  </div>
                  
                  <div className="entry-actions">
                    <button
                      className="expand-btn"
                      onClick={() => toggleExpanded(entry.id)}
                      title={expandedEntries.has(entry.id) ? 'Collapse' : 'Expand'}
                    >
                      {expandedEntries.has(entry.id) ? (
                        <ChevronUp size={16} />
                      ) : (
                        <ChevronDown size={16} />
                      )}
                    </button>
                    
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(entry.id)}
                      title="Delete entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="entry-date">
                  <Calendar size={14} />
                  <span>{formatDate(entry.date)}</span>
                </div>

                <div className="entry-content">
                  <p className={`entry-note ${expandedEntries.has(entry.id) ? 'expanded' : ''}`}>
                    {entry.note}
                  </p>
                  
                  {!expandedEntries.has(entry.id) && entry.note.length > 200 && (
                    <div className="expand-hint">
                      Click to read more...
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            className="empty-journal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="empty-content">
              <div className="empty-icon">📝</div>
              <h3>Start Your Journal</h3>
              <p>Write your first journal entry to begin your reflection journey!</p>
              <button
                className="btn btn-primary"
                onClick={() => setShowAddForm(true)}
              >
                Write First Entry
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Journal; 