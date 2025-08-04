import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageCircle } from 'lucide-react';
import { useMood } from '../contexts/MoodContext';
import './MoodForm.css';

const MoodForm = ({ onMoodSubmitted }) => {
  const { addMoodEntry } = useMood();
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNoteInput, setShowNoteInput] = useState(false);

  const moods = [
    { id: 'happy', emoji: '😊', label: 'Happy', color: 'var(--plant-happy)' },
    { id: 'excited', emoji: '🤩', label: 'Excited', color: 'var(--plant-excited)' },
    { id: 'calm', emoji: '😌', label: 'Calm', color: 'var(--plant-calm)' },
    { id: 'neutral', emoji: '😐', label: 'Neutral', color: 'var(--plant-neutral)' },
    { id: 'confused', emoji: '😕', label: 'Confused', color: 'var(--plant-confused)' },
    { id: 'anxious', emoji: '😰', label: 'Anxious', color: 'var(--plant-anxious)' },
    { id: 'sad', emoji: '😢', label: 'Sad', color: 'var(--plant-sad)' },
    { id: 'angry', emoji: '😠', label: 'Angry', color: 'var(--plant-angry)' }
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    if (!showNoteInput) {
      setShowNoteInput(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMood) return;

    setIsSubmitting(true);
    
    try {
      await addMoodEntry(selectedMood.id, note);
      
      // Reset form
      setSelectedMood(null);
      setNote('');
      setShowNoteInput(false);
      
      // Callback for parent component
      if (onMoodSubmitted) {
        onMoodSubmitted(selectedMood);
      }
    } catch (error) {
      console.error('Error adding mood entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkipNote = () => {
    if (selectedMood) {
      handleSubmit({ preventDefault: () => {} });
    }
  };

  return (
    <motion.div
      className="mood-form-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mood-form-header">
        <h3>How are you feeling today?</h3>
        <p>Select your mood to grow a new plant in your garden</p>
      </div>

      <form onSubmit={handleSubmit} className="mood-form">
        <div className="mood-selector">
          {moods.map((mood) => (
            <motion.button
              key={mood.id}
              type="button"
              className={`mood-button ${selectedMood?.id === mood.id ? 'selected' : ''}`}
              onClick={() => handleMoodSelect(mood)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{
                '--mood-color': mood.color
              }}
            >
              <span className="mood-emoji">{mood.emoji}</span>
              <span className="mood-label">{mood.label}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {showNoteInput && (
            <motion.div
              className="note-section"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="form-group">
                <label className="form-label">
                  <MessageCircle size={16} />
                  Add a note (optional)
                </label>
                <textarea
                  className="form-input form-textarea"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="How was your day? What made you feel this way?"
                  rows={3}
                />
              </div>

              <div className="form-actions">
                <motion.button
                  type="button"
                  className="btn btn-warning"
                  onClick={handleSkipNote}
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Skip Note
                </motion.button>
                
                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <div className="loading" />
                  ) : (
                    <>
                      <Send size={16} />
                      Plant My Mood
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {selectedMood && (
        <motion.div
          className="selected-mood-preview"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="preview-plant">
            <div 
              className="preview-plant-icon"
              style={{ color: selectedMood.color }}
            >
              {getPlantEmoji(selectedMood.id)}
            </div>
            <p>You'll grow a {getPlantName(selectedMood.id)}!</p>
          </div>
        </motion.div>
      )}
    </motion.div>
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

export default MoodForm; 